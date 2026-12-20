# Thavaram — Ubuntu Server Setup

Copy this entire folder to the Ubuntu server and run the commands below in order.
Everything is included — no extra files needed.

---

## What's in this folder

```
ubuntu-server-package/
├── .env                      ← all credentials (pre-filled)
├── docker-compose.yml        ← runs postgres + app + cloudflare tunnel + watchtower
├── health-check.sh           ← checks /api/health every 60s, restarts if down
├── watchtower.sh             ← loop that calls health-check.sh
├── thavaram.service          ← systemd: auto-start stack on boot
├── thavaram-watchdog.service ← systemd: auto-start watchdog on boot
├── uploads/                  ← product images (persisted across updates)
└── logs/                     ← app logs (persisted across updates)
```

---

## Step 1 — Copy folder to server

From your Windows machine (run in PowerShell):

```powershell
scp -r "d:\Projects\Thavaram-APP\ubuntu-server-package" ubuntu@SERVER_IP:/tmp/thavaram-setup
```

Then SSH in:

```bash
ssh ubuntu@SERVER_IP
```

---

## Step 2 — Install Docker

```bash
curl -fsSL https://get.docker.com | bash
sudo usermod -aG docker ubuntu
newgrp docker           # apply group without re-login
docker ps               # should show empty table, no error
```

---

## Step 3 — Install Tailscale

```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up
# It prints a URL — open it in browser and authenticate
tailscale ip -4         # note this IP e.g. 100.x.x.x
```

Tailscale gives you a permanent IP that works from anywhere — even if the server's router IP changes. You can reach the app at `http://100.x.x.x:5174` from any device on your Tailscale account.

---

## Step 4 — Place the files

```bash
sudo mkdir -p /opt/thavaram/uploads /opt/thavaram/logs
sudo cp -r /tmp/thavaram-setup/. /opt/thavaram/
sudo chown -R ubuntu:ubuntu /opt/thavaram
chmod 600 /opt/thavaram/.env
chmod +x /opt/thavaram/health-check.sh /opt/thavaram/watchtower.sh
```

---

## Step 5 — Fill in the two missing values in .env

Open the env file:

```bash
nano /opt/thavaram/.env
```

Two things need to be filled in:

**CLOUDFLARE_TUNNEL_TOKEN** — already has a token from the old Windows setup. If the tunnel still works for `thavaram.in`, leave it. If you need a new one:
- Go to [dash.cloudflare.com](https://dash.cloudflare.com) → Zero Trust → Networks → Tunnels
- Find `thavaram-prod` → Configure → copy the token
- Set the tunnel ingress: `thavaram.in` → `http://thavaram:5174`

**GHCR_PAT** — GitHub Personal Access Token so Watchtower can auto-pull new images:
- Go to github.com → Settings → Developer Settings → Personal access tokens (classic)
- New token → tick `read:packages` → Generate
- Paste it in `.env` as `GHCR_PAT=ghp_xxxxx`

Save and close (`Ctrl+O`, `Ctrl+X`).

---

## Step 6 — Login to GitHub Container Registry

This lets Docker (and Watchtower) pull the private image:

```bash
# Read the PAT you just set in .env
source /opt/thavaram/.env
echo "$GHCR_PAT" | docker login ghcr.io -u "$GHCR_USER" --password-stdin
# Should print: Login Succeeded
```

---

## Step 7 — Pull and start

```bash
cd /opt/thavaram
docker compose pull
docker compose up -d
```

Wait about 60 seconds for the first boot, then check:

```bash
docker compose ps
# All 4 containers should show "healthy" or "running"

curl http://127.0.0.1:5174/api/health
# Should return: {"status":"ok"} or similar 200 response
```

---

## Step 8 — Initialise the database (first time only)

Only needed on a brand new server. Skip if the DB already has data.

```bash
docker compose exec thavaram node -e "
const { Pool } = require('pg');
const fs = require('fs');
const pool = new Pool({ connectionString: process.env.LOCAL_PG_URL });
const sql = fs.readFileSync('/app/schema.sql', 'utf8');
pool.query(sql)
  .then(() => { console.log('Schema created!'); return pool.end(); })
  .catch(e => { console.error(e.message); process.exit(1); });
"
```

Then run migrations:

```bash
docker compose exec thavaram node -e "
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const pool = new Pool({ connectionString: process.env.LOCAL_PG_URL });
(async () => {
  const files = fs.readdirSync('/app/migrations').filter(f => f.endsWith('.sql')).sort();
  for (const f of files) {
    try {
      await pool.query(fs.readFileSync(path.join('/app/migrations', f), 'utf8'));
      console.log('applied:', f);
    } catch(e) {
      if (!['42P07','42701','42710'].includes(e.code)) throw e;
      console.log('skipped (already exists):', f);
    }
  }
  await pool.end();
  console.log('Done.');
})();
"
```

---

## Step 9 — Enable auto-start on boot

```bash
sudo cp /opt/thavaram/thavaram.service          /etc/systemd/system/
sudo cp /opt/thavaram/thavaram-watchdog.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable thavaram thavaram-watchdog
sudo systemctl start  thavaram-watchdog

# Verify
sudo systemctl status thavaram
sudo systemctl status thavaram-watchdog
```

From now on — the server reboots, power cuts, app crash — everything restarts automatically.

---

## Verify everything is working

```bash
# All 4 containers running
docker compose ps

# App responds
curl http://127.0.0.1:5174/api/health

# Public site works (Cloudflare tunnel is up)
curl -I https://thavaram.in

# Tailscale access works (from your laptop)
curl http://100.x.x.x:5174/api/health    # replace with your tailscale IP

# Watchdog is running
sudo systemctl status thavaram-watchdog
tail -f /opt/thavaram/logs/watchdog.log
```

---

## Useful commands

```bash
# Live app logs
docker compose logs -f thavaram

# All container status
docker compose ps

# Force update to latest image right now
docker compose pull thavaram && docker compose up -d thavaram

# Restart just the app
docker compose restart thavaram

# Restart everything
sudo systemctl restart thavaram

# Shell inside the app container
docker compose exec thavaram sh

# Watchdog log
tail -f /opt/thavaram/logs/watchdog.log

# Check Cloudflare tunnel
docker compose logs -f cloudflared
```

---

## How updates work (automatic)

When you push new code to GitHub:
1. GitHub Actions builds a new Docker image and pushes to `ghcr.io/shibu-tec/thavaram-app:latest`
2. Watchtower on this server checks GHCR every 5 minutes
3. Detects the new image → pulls it → recreates the thavaram container
4. Zero downtime (old container stays up until new one is healthy)

You don't need to SSH in to update. It happens automatically.

---

## Architecture

```
Internet
   │  HTTPS
   ▼
Cloudflare (thavaram.in)
   │  Tunnel (outbound only — no open inbound ports)
   ▼
Ubuntu Server  (static LAN IP)
   │
   ├── thavaram        port 5174  (app — React frontend + Express backend)
   ├── thavaram-db     internal   (Postgres 16 — data persists in Docker volume)
   ├── thavaram-tunnel internal   (cloudflared — outbound to Cloudflare)
   └── thavaram-updater internal  (Watchtower — polls GHCR every 5 min)
   │
   └── Tailscale 100.x.x.x       (remote access from anywhere for admin/debug)
```

No ports open to the internet. Cloudflare Tunnel handles all public traffic outbound.
Tailscale handles all your admin access.

---

## Support

- Call/WhatsApp: +91 7598289652
- Email: buildinblocz@gmail.com

# Thavaram — Ubuntu Server Setup Guide

One-time setup for putting Thavaram on a static Ubuntu server accessible via Tailscale and public via Cloudflare Tunnel.

---

## What you need

- Ubuntu Server 22.04 or 24.04 (fresh install)
- Static local IP set on the machine (router DHCP reservation or `/etc/netplan`)
- Tailscale account (free)
- Cloudflare Tunnel token for `thavaram.in` (from Cloudflare Zero Trust dashboard)
- GitHub PAT with `read:packages` scope (to pull the Docker image)

---

## Step 1 — Install Docker

```bash
curl -fsSL https://get.docker.com | bash
sudo usermod -aG docker ubuntu
# Re-login so group takes effect
exit && ssh ubuntu@SERVER_IP
docker ps   # should work without sudo
```

---

## Step 2 — Install Tailscale

```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up
# Opens a URL — authenticate with your Tailscale account
tailscale ip -4   # note this IP — use it to reach the server from anywhere
```

Tailscale gives the server a persistent IP (e.g. `100.x.x.x`) that works even when the local IP changes. You can SSH, browse `http://100.x.x.x:5174`, or use the Tailscale MagicDNS hostname.

---

## Step 3 — Copy the deployment files

From your Windows machine:

```bash
# Create the deploy directory on the server
ssh ubuntu@SERVER_IP "mkdir -p /opt/thavaram/deploy /opt/thavaram/uploads /opt/thavaram/logs"

# Copy everything
scp Dockerfile docker-compose.yml ubuntu@SERVER_IP:/opt/thavaram/
scp deploy/.env deploy/deploy.sh deploy/health-check.sh \
    deploy/watchtower.sh deploy/thavaram.service \
    deploy/thavaram-watchdog.service ubuntu@SERVER_IP:/opt/thavaram/deploy/
```

---

## Step 4 — Fill in the .env

```bash
ssh ubuntu@SERVER_IP
nano /opt/thavaram/deploy/.env
```

Two values **must** be replaced before you run anything:

| Variable | Where to get it |
|---|---|
| `CLOUDFLARE_TUNNEL_TOKEN` | Cloudflare dashboard → Zero Trust → Networks → Tunnels → your tunnel → Configure → token |
| `GHCR_PAT` | github.com → Settings → Developer Settings → Personal access tokens → New token → tick `read:packages` |

Everything else (Twilio, Cloudinary, JWT secrets, etc.) is already filled in with the real production values.

After editing:
```bash
cp /opt/thavaram/deploy/.env /opt/thavaram/.env
chmod 600 /opt/thavaram/.env
```

---

## Step 5 — Configure Cloudflare Tunnel

In the Cloudflare Zero Trust dashboard, for the tunnel `thavaram-prod`:

- Public hostname: `thavaram.in`
- Service: `http://thavaram:5174`

The `cloudflared` container connects to Cloudflare using the token — no open inbound ports needed.

---

## Step 6 — Login to GHCR (so Watchtower can pull)

```bash
# On the server
echo "YOUR_GITHUB_PAT" | docker login ghcr.io -u Shibu-TEC --password-stdin
# Creates /root/.docker/config.json — Watchtower mounts this
```

---

## Step 7 — Deploy

```bash
cd /opt/thavaram
chmod +x deploy/deploy.sh deploy/health-check.sh deploy/watchtower.sh
./deploy/deploy.sh
```

First run takes ~2 minutes. It will:
- Pull the image from GHCR
- Start Postgres
- Create the database schema and run all migrations
- Start the app, Cloudflare tunnel, and Watchtower
- Confirm `http://127.0.0.1:5174/api/health` returns 200

---

## Step 8 — Auto-start on boot (systemd)

```bash
sudo cp /opt/thavaram/deploy/thavaram.service /etc/systemd/system/
sudo cp /opt/thavaram/deploy/thavaram-watchdog.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable thavaram thavaram-watchdog
sudo systemctl start  thavaram thavaram-watchdog

# Confirm
sudo systemctl status thavaram
sudo systemctl status thavaram-watchdog
```

Now the server auto-recovers after power cuts, reboots, or crashes — no manual intervention needed.

---

## Ongoing management

```bash
# Live app logs
docker compose logs -f thavaram

# Status of all containers
docker compose ps

# Force update to latest image right now (Watchtower does this automatically every 5 min)
docker compose pull thavaram && docker compose up -d thavaram

# Watchdog logs
tail -f /var/log/thavaram/watchtower.log

# Restart everything
sudo systemctl restart thavaram
```

---

## Tailscale access

Once Tailscale is running, anyone on your Tailscale network can reach:

- `http://<tailscale-ip>:5174` — the live app (for admin / debugging)
- `ssh ubuntu@<tailscale-ip>` — remote shell from anywhere, even off the local network

The static local IP + Tailscale means even if the server's ISP changes the WAN IP, the Cloudflare Tunnel keeps `thavaram.in` working (tunnel is outbound from server, not inbound), and Tailscale keeps your remote SSH access working.

---

## Architecture

```
Internet
   │  HTTPS
   ▼
Cloudflare (thavaram.in)
   │  Tunnel (outbound from server — no open inbound ports)
   ▼
Ubuntu Server  ──  Tailscale (100.x.x.x) ── Your laptop / admin
   │
   ├── thavaram        (app + frontend, port 5174)
   ├── thavaram-db     (Postgres 16, internal only)
   ├── thavaram-tunnel (cloudflared, outbound only)
   └── thavaram-updater (Watchtower, polls GHCR every 5 min)
```

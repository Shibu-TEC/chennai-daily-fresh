#!/usr/bin/env bash
# ============================================================================
# THAVARAM — ONE-COMMAND INSTALLER FOR UBUNTU
#
# This script does EVERYTHING:
#   1. Installs Docker + Docker Compose
#   2. Installs Tailscale (optional — press Enter to skip)
#   3. Logs into GHCR for image pulls
#   4. Places all files in /opt/thavaram
#   5. Initializes database schema + migrations
#   6. Starts all containers (postgres + app + cloudflare tunnel + watchtower)
#   7. Sets up systemd for auto-start on boot
#   8. Sets up health watchdog
#
# USAGE:
#   chmod +x INSTALL.sh
#   sudo ./INSTALL.sh
#
# REQUIREMENTS:
#   - Ubuntu 22.04 or 24.04
#   - Internet connection
#   - .env file filled in (CLOUDFLARE_TUNNEL_TOKEN + GHCR_PAT)
# ============================================================================
set -euo pipefail

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

log()  { echo -e "${CYAN}▶ $*${NC}"; }
ok()   { echo -e "${GREEN}✓ $*${NC}"; }
warn() { echo -e "${YELLOW}⚠ $*${NC}"; }
die()  { echo -e "${RED}✗ $*${NC}"; exit 1; }

[[ $EUID -eq 0 ]] || die "Run with sudo: sudo ./INSTALL.sh"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
DEPLOY_DIR="/opt/thavaram"

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║         THAVARAM — ONE-COMMAND UBUNTU INSTALLER            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# ── 1. Install Docker ─────────────────────────────────────────────────────────
if ! command -v docker >/dev/null 2>&1; then
  log "Installing Docker..."
  curl -fsSL https://get.docker.com | bash
  ok "Docker installed"
else
  ok "Docker already installed"
fi

# Add current user to docker group
if id "$SUDO_USER" >/dev/null 2>&1; then
  usermod -aG docker "$SUDO_USER"
  ok "Added $SUDO_USER to docker group"
fi

# ── 2. Install Tailscale (optional) ───────────────────────────────────────────
if ! command -v tailscale >/dev/null 2>&1; then
  warn "Tailscale not installed. Install now for remote access? (y/N)"
  read -r -p "> " INSTALL_TS
  if [[ "$INSTALL_TS" =~ ^[Yy]$ ]]; then
    log "Installing Tailscale..."
    curl -fsSL https://tailscale.com/install.sh | sh
    log "Run 'sudo tailscale up' after this script completes"
  fi
fi

# ── 3. Place files ────────────────────────────────────────────────────────────
log "Copying files to $DEPLOY_DIR..."
mkdir -p "$DEPLOY_DIR/uploads" "$DEPLOY_DIR/logs"
cp -r "$SCRIPT_DIR"/* "$DEPLOY_DIR/"
chown -R "$SUDO_USER":"$SUDO_USER" "$DEPLOY_DIR"
chmod 600 "$DEPLOY_DIR/.env"
chmod +x "$DEPLOY_DIR"/*.sh 2>/dev/null || true
ok "Files placed in $DEPLOY_DIR"

# ── 4. Check .env ─────────────────────────────────────────────────────────────
if [[ ! -f "$DEPLOY_DIR/.env" ]]; then
  die ".env file not found! Copy .env to this folder before running INSTALL.sh"
fi

# shellcheck disable=SC1091
source "$DEPLOY_DIR/.env"

if [[ -z "${CLOUDFLARE_TUNNEL_TOKEN:-}" ]] || [[ "$CLOUDFLARE_TUNNEL_TOKEN" == "REPLACE"* ]]; then
  die "Fill in CLOUDFLARE_TUNNEL_TOKEN in .env before running this script"
fi

if [[ -z "${GHCR_PAT:-}" ]] || [[ "$GHCR_PAT" == "REPLACE"* ]]; then
  die "Fill in GHCR_PAT in .env before running this script"
fi

# ── 5. Login to GHCR ──────────────────────────────────────────────────────────
log "Logging into GitHub Container Registry..."
echo "$GHCR_PAT" | docker login ghcr.io -u "$GHCR_USER" --password-stdin
ok "GHCR login successful"

# ── 6. Pull images ────────────────────────────────────────────────────────────
log "Pulling Docker images..."
cd "$DEPLOY_DIR"
docker compose pull
ok "Images downloaded"

# ── 7. Start postgres first ───────────────────────────────────────────────────
log "Starting database..."
docker compose up -d db

echo -n "  Waiting for Postgres to be healthy"
for i in {1..12}; do
  STATUS=$(docker inspect --format='{{.State.Health.Status}}' thavaram-db 2>/dev/null || echo "missing")
  [[ "$STATUS" == "healthy" ]] && { echo " ✓"; break; }
  echo -n "."
  sleep 5
done
[[ "$STATUS" == "healthy" ]] || die "Postgres failed to start — check: docker logs thavaram-db"

# ── 8. Initialize database schema ─────────────────────────────────────────────
if [[ ! -f "$DEPLOY_DIR/.db-initialized" ]]; then
  log "Initializing database schema..."
  
  # Start a temporary thavaram container just for schema setup
  docker compose run --rm --no-deps thavaram node -e "
const { Pool } = require('pg');
const fs = require('fs');
const pool = new Pool({ connectionString: 'postgresql://postgres:${DB_PASSWORD}@db:5432/thavaram' });
const sql = fs.readFileSync('/app/schema.sql', 'utf8');
pool.query(sql)
  .then(() => { console.log('✓ schema.sql applied'); return pool.end(); })
  .catch(e => { console.error(e.message); process.exit(1); });
" || die "Schema initialization failed"

  log "Running migrations..."
  docker compose run --rm --no-deps thavaram node -e "
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const pool = new Pool({ connectionString: 'postgresql://postgres:${DB_PASSWORD}@db:5432/thavaram' });
(async () => {
  const files = fs.readdirSync('/app/migrations').filter(f => f.endsWith('.sql')).sort();
  for (const f of files) {
    try {
      await pool.query(fs.readFileSync(path.join('/app/migrations', f), 'utf8'));
      console.log('✓ applied:', f);
    } catch (e) {
      if (!['42P07','42701','42710'].includes(e.code)) throw e;
      console.log('  skipped (exists):', f);
    }
  }
  await pool.end();
  console.log('✓ All migrations done');
})();
" || die "Migration failed"

  touch "$DEPLOY_DIR/.db-initialized"
  ok "Database initialized"
else
  ok "Database already initialized"
fi

# ── 9. Start full stack ───────────────────────────────────────────────────────
log "Starting all containers..."
docker compose up -d --remove-orphans
ok "Stack started"

# ── 10. Wait for app to be healthy ────────────────────────────────────────────
log "Waiting for app to be healthy..."
for i in {1..12}; do
  HTTP=$(curl -sf -o /dev/null -w "%{http_code}" http://127.0.0.1:5174/api/health 2>/dev/null || echo "000")
  if [[ "$HTTP" == "200" ]]; then
    ok "App is healthy"
    break
  fi
  echo "  Attempt $i/12 — HTTP $HTTP — waiting 10s..."
  sleep 10
done
[[ "$HTTP" != "200" ]] && warn "App health check timed out — check: docker compose logs thavaram"

# ── 11. Setup systemd auto-start ──────────────────────────────────────────────
log "Setting up systemd auto-start..."
cp "$DEPLOY_DIR/thavaram.service" /etc/systemd/system/
cp "$DEPLOY_DIR/thavaram-watchdog.service" /etc/systemd/system/
systemctl daemon-reload
systemctl enable thavaram thavaram-watchdog
systemctl start thavaram-watchdog
ok "Auto-start enabled"

# ── Done ──────────────────────────────────────────────────────────────────────
echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║              ✅  THAVARAM INSTALLED SUCCESSFULLY            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "Local:      http://localhost:5174"
echo "Public:     https://thavaram.in  (via Cloudflare Tunnel)"
if command -v tailscale >/dev/null 2>&1; then
  TS_IP=$(tailscale ip -4 2>/dev/null || echo "not connected")
  echo "Tailscale:  http://$TS_IP:5174  (after running: sudo tailscale up)"
fi
echo ""
echo "Commands:"
echo "  docker compose ps                    — container status"
echo "  docker compose logs -f thavaram      — live logs"
echo "  docker compose restart thavaram      — restart app"
echo "  systemctl status thavaram            — check auto-start"
echo "  tail -f /opt/thavaram/logs/watchdog.log — health watchdog log"
echo ""
echo "Auto-updates: Watchtower checks GHCR every 5 minutes"
echo "Auto-restart: Systemd + watchdog keep everything running"
echo ""

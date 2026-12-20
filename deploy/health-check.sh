#!/usr/bin/env bash
# =============================================================================
# health-check.sh — Thavaram service watchdog (one-shot)
#
# Called by watchtower.sh every 60 seconds.
# Checks /api/health on port 5174. If it fails, restarts the thavaram container.
# Also checks that db and cloudflared containers are running.
# =============================================================================
set -euo pipefail

PORT=5174
LOG_FILE="/var/log/thavaram/health-check.log"
DEPLOY_DIR="/opt/thavaram"
ENV_FILE="$DEPLOY_DIR/.env"
COMPOSE_FILE="$DEPLOY_DIR/docker-compose.yml"

mkdir -p "$(dirname "$LOG_FILE")"
ts() { date '+%Y-%m-%d %H:%M:%S'; }
log() { echo "[$(ts)] $*" | tee -a "$LOG_FILE"; }

log "--- health check ---"

# ─── App ──────────────────────────────────────────────────────────────────────
HTTP=$(curl -sf -o /dev/null -w "%{http_code}" \
  "http://127.0.0.1:${PORT}/api/health" 2>/dev/null || echo "000")

if [[ "$HTTP" == "200" ]]; then
  log "thavaram OK (HTTP 200)"
else
  log "thavaram DOWN (HTTP $HTTP) — restarting container..."
  docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" restart thavaram \
    2>>"$LOG_FILE" && log "thavaram restarted"

  # Re-check after 20 s
  sleep 20
  RECHECK=$(curl -sf -o /dev/null -w "%{http_code}" \
    "http://127.0.0.1:${PORT}/api/health" 2>/dev/null || echo "000")
  if [[ "$RECHECK" == "200" ]]; then
    log "thavaram recovered (HTTP 200) ✓"
  else
    log "WARNING: thavaram still not healthy after restart (HTTP $RECHECK)"
  fi
fi

# ─── Postgres ─────────────────────────────────────────────────────────────────
DB_STATE=$(docker inspect --format='{{.State.Running}}' thavaram-db 2>/dev/null || echo "false")
if [[ "$DB_STATE" != "true" ]]; then
  log "thavaram-db is NOT running — starting..."
  docker start thavaram-db 2>>"$LOG_FILE" && log "thavaram-db started"
else
  log "thavaram-db OK"
fi

# ─── Cloudflare Tunnel ────────────────────────────────────────────────────────
TUNNEL_STATE=$(docker inspect --format='{{.State.Running}}' thavaram-tunnel 2>/dev/null || echo "false")
if [[ "$TUNNEL_STATE" != "true" ]]; then
  log "thavaram-tunnel is NOT running — starting..."
  docker start thavaram-tunnel 2>>"$LOG_FILE" && log "thavaram-tunnel started"
else
  log "thavaram-tunnel OK"
fi

log "--- done ---"

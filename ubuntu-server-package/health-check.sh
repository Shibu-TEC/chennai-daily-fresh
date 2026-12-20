#!/usr/bin/env bash
# One-shot health check — called by watchtower.sh every 60 seconds
set -euo pipefail

LOG=/opt/thavaram/logs/watchdog.log
mkdir -p "$(dirname "$LOG")"
ts() { date '+%Y-%m-%d %H:%M:%S'; }
log() { echo "[$(ts)] $*" | tee -a "$LOG"; }

log "--- health check ---"

# App
HTTP=$(curl -sf -o /dev/null -w "%{http_code}" http://127.0.0.1:5174/api/health 2>/dev/null || echo "000")
if [[ "$HTTP" == "200" ]]; then
  log "thavaram OK"
else
  log "thavaram DOWN (HTTP $HTTP) — restarting..."
  cd /opt/thavaram
  docker compose restart thavaram 2>>"$LOG" && log "thavaram restarted"
  sleep 20
  RECHECK=$(curl -sf -o /dev/null -w "%{http_code}" http://127.0.0.1:5174/api/health 2>/dev/null || echo "000")
  [[ "$RECHECK" == "200" ]] && log "thavaram recovered ✓" || log "WARNING: still not healthy ($RECHECK)"
fi

# Postgres
DB=$(docker inspect --format='{{.State.Running}}' thavaram-db 2>/dev/null || echo "false")
[[ "$DB" == "true" ]] && log "thavaram-db OK" || { log "thavaram-db down — starting..."; docker start thavaram-db 2>>"$LOG"; }

# Tunnel
TUN=$(docker inspect --format='{{.State.Running}}' thavaram-tunnel 2>/dev/null || echo "false")
[[ "$TUN" == "true" ]] && log "thavaram-tunnel OK" || { log "thavaram-tunnel down — starting..."; docker start thavaram-tunnel 2>>"$LOG"; }

log "--- done ---"

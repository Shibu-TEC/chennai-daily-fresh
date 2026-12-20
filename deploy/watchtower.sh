#!/usr/bin/env bash
# =============================================================================
# watchtower.sh — Continuous health-check loop for Thavaram
#
# Runs health-check.sh every 60 seconds.
# Designed to run as a systemd service (thavaram-watchdog.service) so it
# auto-starts on boot and restarts automatically if it ever crashes.
#
# Usage (manual):
#   bash deploy/watchtower.sh
#
# Recommended: let systemd run it — see deploy/thavaram.service
# =============================================================================
set -euo pipefail

INTERVAL=60
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
HEALTH_SCRIPT="$SCRIPT_DIR/health-check.sh"
LOG_FILE="/var/log/thavaram/watchtower.log"

mkdir -p "$(dirname "$LOG_FILE")"
ts() { date '+%Y-%m-%d %H:%M:%S'; }

echo "[$(ts)] Watchtower starting — interval=${INTERVAL}s" | tee -a "$LOG_FILE"

# Clean shutdown on SIGTERM / SIGINT (systemd sends SIGTERM on stop)
cleanup() {
  echo "[$(ts)] Watchtower stopped." | tee -a "$LOG_FILE"
  exit 0
}
trap cleanup SIGTERM SIGINT

while true; do
  bash "$HEALTH_SCRIPT" 2>>"$LOG_FILE" || true   # never let a check error kill the loop
  sleep "$INTERVAL"
done

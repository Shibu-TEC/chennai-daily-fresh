#!/usr/bin/env bash
# Continuous watchdog loop — run by systemd (thavaram-watchdog.service)
set -euo pipefail

LOG=/opt/thavaram/logs/watchdog.log
mkdir -p "$(dirname "$LOG")"
ts() { date '+%Y-%m-%d %H:%M:%S'; }

echo "[$(ts)] Watchdog started (60s interval)" | tee -a "$LOG"
trap 'echo "[$(ts)] Watchdog stopped." | tee -a "$LOG"; exit 0' SIGTERM SIGINT

while true; do
  bash /opt/thavaram/health-check.sh 2>>"$LOG" || true
  sleep 60
done

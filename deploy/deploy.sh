#!/usr/bin/env bash
# =============================================================================
# deploy.sh — First-run (and re-run) deploy script for Thavaram Ubuntu server
#
# What it does:
#   1. Logs into GHCR so Docker can pull the private image
#   2. Pulls all images
#   3. Starts postgres first, waits for it to be healthy
#   4. On first run: initialises the DB schema + all migrations
#   5. Starts the full stack (thavaram + cloudflared + watchtower)
#   6. Waits for the app health check to pass
#
# Usage (run from /opt/thavaram/):
#   chmod +x deploy/deploy.sh
#   ./deploy/deploy.sh
#
# Re-run to update to latest image:
#   ./deploy/deploy.sh
# =============================================================================
set -euo pipefail

DEPLOY_DIR="$(cd "$(dirname "$0")/.." && pwd)"   # /opt/thavaram
ENV_FILE="$DEPLOY_DIR/.env"
COMPOSE_FILE="$DEPLOY_DIR/docker-compose.yml"
SCHEMA_SENTINEL="$DEPLOY_DIR/.db-initialised"

cd "$DEPLOY_DIR"

log()  { echo -e "\n\033[1;36m▶ $*\033[0m"; }
ok()   { echo -e "\033[1;32m  ✓ $*\033[0m"; }
warn() { echo -e "\033[1;33m  ⚠ $*\033[0m"; }
die()  { echo -e "\033[1;31m  ✗ $*\033[0m"; exit 1; }

[[ -f "$ENV_FILE" ]] || die ".env not found at $ENV_FILE — copy deploy/.env there first"
chmod 600 "$ENV_FILE"

# Load env so we can use GHCR_PAT / GHCR_USER in this script
set -o allexport
# shellcheck disable=SC1090
source "$ENV_FILE"
set +o allexport

# ─── 1. GHCR login (needed for private image pull and Watchtower) ─────────────
log "Logging into GHCR..."
if [[ -n "${GHCR_PAT:-}" && -n "${GHCR_USER:-}" ]]; then
  echo "$GHCR_PAT" | docker login ghcr.io -u "$GHCR_USER" --password-stdin \
    && ok "GHCR login successful"
else
  warn "GHCR_PAT or GHCR_USER not set — skipping login (image must already be cached)"
fi

# ─── 2. Pull images ───────────────────────────────────────────────────────────
log "Pulling Docker images..."
docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" pull
ok "Images up to date"

# ─── 3. Start Postgres only first ─────────────────────────────────────────────
log "Starting database..."
docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" up -d db

# Wait for Postgres to be healthy (max 60 s)
echo -n "  Waiting for Postgres"
for i in {1..12}; do
  STATUS=$(docker inspect --format='{{.State.Health.Status}}' thavaram-db 2>/dev/null || echo "missing")
  [[ "$STATUS" == "healthy" ]] && { echo " ✓"; break; }
  echo -n "."
  sleep 5
done
[[ "$STATUS" == "healthy" ]] || die "Postgres did not become healthy after 60 s — check: docker logs thavaram-db"

# ─── 4. Initialise DB schema (first run only) ─────────────────────────────────
if [[ ! -f "$SCHEMA_SENTINEL" ]]; then
  log "First run — initialising database schema..."

  # Run schema.sql
  docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" \
    run --rm --no-deps thavaram \
    sh -c 'node -e "
const { Pool } = require(\"pg\");
const fs = require(\"fs\");
const pool = new Pool({ connectionString: process.env.LOCAL_PG_URL });
const sql = fs.readFileSync(\"/app/schema.sql\", \"utf8\");
pool.query(sql)
  .then(() => { console.log(\"schema.sql applied\"); return pool.end(); })
  .catch(e => { console.error(e.message); process.exit(1); });
"'
  ok "schema.sql applied"

  # Run all numbered migrations in order
  log "Running migrations..."
  for f in $(ls /dev/null "$DEPLOY_DIR"/uploads 2>/dev/null; \
             docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" \
               exec -T db psql -U postgres -d thavaram -lqt 2>/dev/null | head -1; \
             find "$DEPLOY_DIR" -name "docker-compose.yml" -maxdepth 1 | head -1); do
    true  # placeholder — actual migration loop below
  done

  # Stream migrations into psql inside the db container
  for MIGRATION in $(ls "$DEPLOY_DIR"/server/migrations/*.sql 2>/dev/null | sort); do
    true  # we use the app container approach below
  done

  docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" \
    run --rm --no-deps thavaram \
    sh -c '
set -e
node -e "
const { Pool } = require(\"pg\");
const fs = require(\"fs\");
const path = require(\"path\");
const pool = new Pool({ connectionString: process.env.LOCAL_PG_URL });

(async () => {
  const dir = \"/app/migrations\";
  const files = fs.readdirSync(dir).filter(f => f.endsWith(\".sql\")).sort();
  for (const file of files) {
    const sql = fs.readFileSync(path.join(dir, file), \"utf8\");
    try {
      await pool.query(sql);
      console.log(\"  applied:\", file);
    } catch (e) {
      // Ignore \"already exists\" errors from idempotent migrations
      if (e.code !== \"42P07\" && e.code !== \"42701\" && e.code !== \"42710\") {
        console.error(\"  ERROR in\", file, \":\", e.message);
        process.exit(1);
      }
      console.log(\"  skipped (already applied):\", file);
    }
  }
  await pool.end();
  console.log(\"All migrations done.\");
})();
"
'
  ok "All migrations applied"

  # Mark DB as initialised so we skip this block on future deploys
  touch "$SCHEMA_SENTINEL"
  ok "DB initialisation complete"
else
  ok "DB already initialised — skipping schema/migrations"
fi

# ─── 5. Start the full stack ───────────────────────────────────────────────────
log "Starting full stack..."
docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" up -d --remove-orphans
ok "Stack started"

# ─── 6. Health check ──────────────────────────────────────────────────────────
log "Waiting for app to be healthy..."
for i in {1..12}; do
  HTTP=$(curl -sf -o /dev/null -w "%{http_code}" \
    "http://127.0.0.1:5174/api/health" 2>/dev/null || echo "000")
  if [[ "$HTTP" == "200" ]]; then
    ok "App is healthy (HTTP 200)"
    break
  fi
  echo "  Attempt $i/12 — HTTP $HTTP — waiting 10 s..."
  sleep 10
done

if [[ "$HTTP" != "200" ]]; then
  warn "App did not return 200 after 2 minutes"
  warn "Check logs: docker compose logs thavaram"
fi

# ─── Done ─────────────────────────────────────────────────────────────────────
echo ""
echo "╔══════════════════════════════════════════════════════════╗"
echo "║  ✅  Thavaram deployed                                   ║"
echo "╠══════════════════════════════════════════════════════════╣"
echo "║  Local:      http://localhost:5174                       ║"
echo "║  Tailscale:  http://<tailscale-ip>:5174                  ║"
echo "║  Public:     https://thavaram.in  (via Cloudflare Tunnel)║"
echo "╠══════════════════════════════════════════════════════════╣"
echo "║  docker compose logs -f thavaram   — live logs           ║"
echo "║  docker compose ps                 — container status    ║"
echo "║  ./deploy/deploy.sh                — update to latest    ║"
echo "╚══════════════════════════════════════════════════════════╝"

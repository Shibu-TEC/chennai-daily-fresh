# Thavaram App - Client Installation Guide

## Prerequisites

Install on the client's computer:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows/Mac/Linux)

## Setup Steps

### 1. Create a folder and add these files

Create a folder `Thavaram` and put these files inside:
- `docker-compose.yml`
- `.env`

### 2. Create the `.env` file

```env
DB_PASSWORD=thavaram2026
JWT_SECRET=your-random-secret-here
CLOUDFLARE_TUNNEL_TOKEN=eyJhIjoiNjJlYTU2YTljNzFlMjEzYzg3YTgxMzhmYmM2MWE0N2YiLCJ0IjoiZjlkNWI5ZTktZjE3Zi00ZWMzLTk5YzctMzFiYmQwMzA0NTUwIiwicyI6IlIvQTBpVlM4cm5DcFV1d3UwWjZ2RXUvR29ObnRoQ3ZVUDVBS0RPQ3gxeEk9In0=
NEON_PG_URL=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_WHATSAPP_NUMBER=+918825503279
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### 3. Login to GitHub Container Registry

```bash
echo YOUR_GITHUB_PAT | docker login ghcr.io -u Shibu-TEC --password-stdin
```

(You need a GitHub Personal Access Token with `read:packages` permission)

### 4. Start everything

```bash
docker compose up -d
```

This starts:
- PostgreSQL database
- Thavaram app (frontend + backend on port 5174)
- Cloudflare tunnel (exposes to internet)
- Watchtower (auto-updates when you push new code)

### 5. Initialize database (first time only)

```bash
docker compose exec thavaram node -e "
const fs = require('fs');
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.LOCAL_PG_URL });
const sql = fs.readFileSync('/app/schema.sql', 'utf8');
pool.query(sql).then(() => { console.log('Schema created!'); process.exit(0); }).catch(e => { console.error(e); process.exit(1); });
"
```

### 6. Access

- **Live site**: Via your Cloudflare domain
- **Local**: http://localhost:5174

## Auto-Updates

Watchtower checks every 5 minutes for new Docker images. When you push code to `master`:
1. GitHub Action builds a new Docker image
2. Pushes it to `ghcr.io/shibu-tec/thavaram-app:latest`
3. Watchtower on client's machine detects the new image
4. Automatically pulls and restarts the app (zero downtime)

## Common Commands

```bash
# Start
docker compose up -d

# Stop
docker compose down

# View logs
docker compose logs -f thavaram

# Force update now (don't wait for Watchtower)
docker compose pull thavaram
docker compose up -d thavaram

# Reset database (WARNING: deletes all data)
docker compose down -v
docker compose up -d
```

## Architecture

```
Client's Computer
├── Docker
│   ├── thavaram-db        (PostgreSQL - stores all data)
│   ├── thavaram           (App - frontend + backend)
│   ├── thavaram-tunnel    (Cloudflare - exposes to internet)
│   └── thavaram-updater   (Watchtower - auto-updates)
└── Volumes
    ├── pgdata             (database files)
    ├── uploads/           (product images)
    └── logs/              (server logs)
```

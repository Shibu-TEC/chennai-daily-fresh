# ─────────────────────────────────────────────────────────────────────────────
# Thavaram App — Production Docker Image
#
# Stage 1 (frontend-build)  — Vite build → /app/dist
# Stage 2 (backend-build)   — tsc compile → /app/server/dist
# Stage 3 (runner)          — lean Alpine runtime, Express serves frontend dist
#
# Build:
#   docker build -t ghcr.io/shibu-tec/thavaram-app:latest .
# ─────────────────────────────────────────────────────────────────────────────

# ─── Stage 1: Build React frontend ────────────────────────────────────────────
FROM node:20-alpine AS frontend-build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY index.html tsconfig.json vite.config.ts postcss.config.js tailwind.config.js ./
COPY public/ ./public/
COPY src/ ./src/
# Firebase Web Push VAPID public key (Chennai Fresh project). Public value, baked into the bundle.
ARG VITE_FIREBASE_VAPID_KEY=BIToedp2-TEpK9Z_ixYyXN0mJ4KgjtlWb9hE79Ly71P6LOyDg1KqqvPfReeBhXeXU22BPxZB8nbY9b6k1Ow3Aus
ENV VITE_FIREBASE_VAPID_KEY=$VITE_FIREBASE_VAPID_KEY
RUN npm run build
# Output: /app/dist/

# ─── Stage 2: Compile TypeScript backend ──────────────────────────────────────
FROM node:20-alpine AS backend-build
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci
COPY server/tsconfig.json ./
COPY server/src/ ./src/
RUN npx tsc
# Output: /app/server/dist/

# ─── Stage 3: Production runtime ─────────────────────────────────────────────
FROM node:20-alpine AS runner
# curl  — healthcheck inside container
# bash  — entrypoint script
RUN apk add --no-cache curl bash

WORKDIR /app

# Install ONLY production dependencies
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev

# Compiled backend
COPY --from=backend-build /app/server/dist ./dist

# Built React frontend (Express serves these as static files)
COPY --from=frontend-build /app/dist ./frontend-dist

# DB init files — schema + all migrations (run once by deploy.sh, not at startup)
COPY server/schema.sql      ./schema.sql
COPY server/migrations/     ./migrations/
COPY server/seed-data.sql   ./seed-data.sql

# Persistent storage dirs — world-writable so host-mounted volumes work
# regardless of the UID the host directory was created with
RUN mkdir -p \
    uploads/products uploads/categories uploads/banners \
    uploads/logos uploads/offer_strip_banners uploads/packages \
    uploads/chat uploads/payment_proofs uploads/subscription_proofs \
    logs \
  && chmod -R 777 uploads logs

ENV NODE_ENV=production
EXPOSE 5174

CMD ["node", "dist/index.js"]

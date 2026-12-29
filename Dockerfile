# ==============================================================================
# Stage 1: Build (Bun + Vite + Nitro node-server preset)
# ==============================================================================
FROM oven/bun:1-alpine AS builder

WORKDIR /app

# Variables públicas que Vite incrusta en el bundle del cliente en build-time.
# En Dokploy, pásalas como Build Args / Environment Variables.
ARG VITE_WEB3FORMS_ACCESS_KEY=""
ARG VITE_SUPABASE_URL=""
ARG VITE_SUPABASE_PUBLISHABLE_KEY=""

ENV VITE_WEB3FORMS_ACCESS_KEY=$VITE_WEB3FORMS_ACCESS_KEY \
    VITE_SUPABASE_URL=$VITE_SUPABASE_URL \
    VITE_SUPABASE_PUBLISHABLE_KEY=$VITE_SUPABASE_PUBLISHABLE_KEY \
    NITRO_PRESET=node-server \
    NODE_ENV=production

# Instalar dependencias primero para aprovechar caché de capas de Docker
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Copiar código fuente y construir cliente + SSR + servidor Nitro
COPY . .
RUN bun run build

# ==============================================================================
# Stage 2: Runtime ligero (solo Node 22 + .output autocontenido)
# ==============================================================================
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    NITRO_HOST=0.0.0.0 \
    NITRO_PORT=3000

# Copiar únicamente el artefacto compilado (Nitro ya empaqueta sus dependencias)
COPY --from=builder --chown=node:node /app/.output ./.output

USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/ >/dev/null 2>&1 || exit 1

CMD ["node", ".output/server/index.mjs"]

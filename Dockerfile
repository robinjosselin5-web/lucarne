# syntax=docker/dockerfile:1

# ============================================================
# Étape 1 : construire le client (React → fichiers statiques)
# ============================================================
FROM node:24-slim AS build

WORKDIR /app

# D'abord les manifestes seuls : la couche npm ci reste en cache
# tant que les dépendances ne changent pas.
COPY package.json package-lock.json ./
COPY client/package.json client/
COPY server/package.json server/

RUN npm ci

# Puis le code du client, et le build.
COPY client client
RUN npm run build --workspace=client

# ============================================================
# Étape 2 : l'image d'exécution (la seule déployée)
# ============================================================
FROM node:24-slim AS runtime

ENV NODE_ENV=production
# Pas de vérification de nouvelle version de npm au démarrage (bruit dans les journaux, requête inutile).
ENV NPM_CONFIG_UPDATE_NOTIFIER=false

# Relie l'image au dépôt GitHub : le paquet ghcr.io apparaît sur la page du dépôt
# et hérite de sa visibilité et de ses droits.
LABEL org.opencontainers.image.source="https://github.com/robinjosselin5-web/lucarne"
LABEL org.opencontainers.image.description="Lucarne : application web (API Express + client React)"

WORKDIR /app

COPY package.json package-lock.json ./
COPY client/package.json client/
COPY server/package.json server/

# Uniquement les dépendances de production du serveur.
RUN npm ci --omit=dev --workspace=server && npm cache clean --force

COPY server server
COPY --from=build /app/client/dist client/dist

# Ne pas tourner en root.
USER node

EXPOSE 3310

# Docker interroge /api/health toutes les 30 s.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://localhost:' + process.env.APP_PORT + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

# Au démarrage : migration (idempotente, leçon 4.5), puis le serveur.
CMD ["sh", "-c", "npm run db:migrate --workspace=server && npm start --workspace=server"]
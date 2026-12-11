# MapManager : service de la carte (joignable uniquement via le portail).
FROM node:24-alpine
RUN apk add --no-cache su-exec
WORKDIR /app
COPY . .
ENV NODE_ENV=production PORT=4000 DB_FILE=/data/mapmanager.db
VOLUME ["/data"]
EXPOSE 4000
HEALTHCHECK CMD wget -qO- http://127.0.0.1:4000/healthz || exit 1
# /data (volume Coolify) appartient à root au montage : on le donne à node puis on lâche root.
CMD ["sh", "-c", "mkdir -p /data && chown -R node:node /data && exec su-exec node node server/server.mjs"]

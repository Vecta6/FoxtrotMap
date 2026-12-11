# MapManager : service de la carte (joignable uniquement via le portail).
FROM node:24-alpine
WORKDIR /app
COPY . .
ENV NODE_ENV=production PORT=4000 DB_FILE=/data/mapmanager.db
RUN mkdir -p /data && chown node:node /data
VOLUME ["/data"]
EXPOSE 4000
USER node
HEALTHCHECK CMD wget -qO- http://127.0.0.1:4000/healthz || exit 1
CMD ["node", "server/server.mjs"]

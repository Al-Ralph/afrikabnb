# Debian (glibc) plutôt qu'Alpine : le moteur de migrations Prisma plantait sous musl sur Render
# (« Could not parse schema engine response »).
FROM node:20-slim
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*
ENV NODE_ENV=production
WORKDIR /app
RUN chown node:node /app
USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --chown=node:node prisma ./prisma/
RUN npx prisma generate
COPY --chown=node:node src ./src/
RUN mkdir -p uploads
EXPOSE 4000
CMD ["sh", "-c", "npx prisma migrate deploy && exec node src/index.js"]

# ---------- builder ----------
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json ./
RUN npm install --no-audit --no-fund

# copy the whole app; .dockerignore will keep out the unwanted env files
COPY . .

ENV NODE_ENV=production
RUN npm run build

# ---------- runtime ----------
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund

COPY --from=builder /app/.next   /app/.next
COPY --from=builder /app/public  /app/public

EXPOSE 3000
CMD ["node", "node_modules/next/dist/bin/next", "start", "-p", "3000"]
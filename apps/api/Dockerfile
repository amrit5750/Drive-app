# --- Builder ---
FROM node:20-alpine AS builder
WORKDIR /app
RUN apk add --no-cache libc6-compat

# Copy only what's needed to install & build
COPY package.json ./
RUN node -e "console.log('builder package.json type =', (require('./package.json').type || 'none'))"
RUN npm install --no-audit --no-fund

COPY tsconfig.json ./
COPY prisma ./prisma
COPY src ./src

RUN npx prisma generate
RUN npm run build

# Rename the entry to .cjs to force CommonJS loader at runtime
RUN node -e "const fs=require('fs'); if(fs.existsSync('dist/server.js')) fs.renameSync('dist/server.js','dist/server.cjs')"

# --- Runtime ---
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

# Bring only what runtime needs
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/package.json /app/package.json
RUN node -e "console.log('runtime package.json type =', (require('./package.json').type || 'none'))"

COPY --from=builder /app/prisma /app/prisma
COPY --from=builder /app/dist /app/dist

# storage path
RUN mkdir -p /data/uploads
EXPOSE 4000

# IMPORTANT: run the .cjs file
CMD ["node", "dist/server.cjs"]
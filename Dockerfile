FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app

# Copy dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Set build-time env (optional, not used at runtime)
ENV NEXT_TELEMETRY_DISABLED=1

# Build Next.js
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy standalone output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Copy package.json for next-runtime-env
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./package.json

# Create env injection script for next-runtime-env
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/next-runtime-env ./node_modules/next-runtime-env

USER nextjs
EXPOSE 3000

# Use node directly - env vars will be available via next-runtime-env
CMD ["node", "server.js"]

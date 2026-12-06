# syntax=docker/dockerfile:1
ARG NODE_IMAGE=docker.io/library/node:26.14.0-alpine3.24
FROM --platform=linux/amd64 ${NODE_IMAGE} AS deps
WORKDIR /app
RUN npm install --global --allow-scripts=pnpm pnpm@12.26.0

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --registry=https://registry.npmjs.org/

FROM deps AS builder
COPY . .
# Reuse the frozen install and fail if it is stale instead of reinstalling.
# The build cache is only useful to later builds, so keep it out of the image.
RUN pnpm_config_verify_deps_before_run=error pnpm build && rm -rf .next/cache

FROM deps AS runtime-deps
# Runtime packages ship prebuilt binaries, so this offline install needs no hooks.
RUN rm -rf node_modules && \
  pnpm install --prod --offline --frozen-lockfile --ignore-scripts

FROM --platform=linux/amd64 ${NODE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=builder --chown=node:node /app/package.json /app/next.config.mjs ./
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=runtime-deps --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["./node_modules/.bin/next", "start", "-p", "3000"]

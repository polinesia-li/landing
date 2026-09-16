# Сборка выполняется внутри linux-образа намеренно: @nuxt/image вкомпилирует
# в .output нативные бинари sharp под ту архитектуру, на которой шёл build.
# Собранный на Windows .output на linux-сервере не запустится.

FROM node:22-bookworm-slim AS builder
WORKDIR /app

# "/" помечен prerender: true — его HTML запекается прямо здесь, на этапе
# сборки. Если NUXT_PUBLIC_SITE_URL не передать сюда build-arg'ом, og:image,
# og:url и canonical улетят в статический файл пустыми, и -e при `docker run`
# это уже не исправит.
ARG NUXT_PUBLIC_SITE_URL
ENV NUXT_PUBLIC_SITE_URL=$NUXT_PUBLIC_SITE_URL

# --ignore-scripts отключает postinstall (nuxt prepare) — на этом шаге
# исходников ещё нет, а `nuxt build` всё равно делает prepare сам.
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY . .
RUN npm run build


FROM node:22-bookworm-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

# .output самодостаточен: зависимости и бинари sharp уже внутри,
# node_modules в рантайме не нужен.
COPY --from=builder --chown=node:node /app/.output ./.output

USER node
EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]

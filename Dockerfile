# Dockerfile para o serviço de mascaramento de vídeos

FROM node:20-alpine AS base

# Instalar dependências do sistema
RUN apk add --no-cache libc6-compat postgresql-client wget

# Instalar dependências apenas quando necessário
FROM base AS deps
WORKDIR /app

# Copiar arquivos de dependências
COPY package.json package-lock.json* ./
RUN npm ci

# Construir a aplicação
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Gerar Drizzle migrations e construir
ENV NEXT_TELEMETRY_DISABLED 1
# Fornecer DATABASE_URL dummy durante o build (não será usado)
ENV DATABASE_URL=postgresql://dummy:dummy@dummy:5432/dummy
RUN npm run db:generate
RUN npm run build

# Imagem de produção
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copiar arquivos necessários
# O Next.js standalone cria uma estrutura específica em .next/standalone
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Arquivos adicionais necessários para migrations e db
COPY --from=builder /app/drizzle ./drizzle
COPY --from=builder /app/db ./db
COPY --from=builder /app/drizzle.config.ts ./
COPY --from=builder /app/package.json ./

# Garantir que node_modules existe
RUN mkdir -p ./node_modules/.bin

# Copiar node_modules necessários para migrations
# O standalone já inclui muitas dependências, mas garantimos drizzle-kit, drizzle-orm, pg, nanoid e tsx
COPY --from=builder /app/node_modules/drizzle-kit ./node_modules/drizzle-kit
COPY --from=builder /app/node_modules/drizzle-orm ./node_modules/drizzle-orm
COPY --from=builder /app/node_modules/tsx ./node_modules/tsx
COPY --from=builder /app/node_modules/dotenv ./node_modules/dotenv
COPY --from=builder /app/node_modules/pg ./node_modules/pg
COPY --from=builder /app/node_modules/nanoid ./node_modules/nanoid

# Script de inicialização
COPY --from=builder /app/scripts/docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x ./docker-entrypoint.sh

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Executar script de inicialização
ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["node", "server.js"]

#!/bin/sh
set -e

echo "🚀 Iniciando serviço de mascaramento de vídeos..."

# Extrair informações do DATABASE_URL
DB_HOST=$(echo $DATABASE_URL | sed -n 's/.*@\([^:]*\):.*/\1/p')
DB_PORT=$(echo $DATABASE_URL | sed -n 's/.*:\([0-9]*\)\/.*/\1/p')
DB_USER=$(echo $DATABASE_URL | sed -n 's/.*:\/\/\([^:]*\):.*/\1/p')

# Aguardar banco de dados estar pronto
echo "⏳ Aguardando banco de dados em ${DB_HOST:-postgres}:${DB_PORT:-5432}..."
until pg_isready -h "${DB_HOST:-postgres}" -p "${DB_PORT:-5432}" -U "${DB_USER:-postgres}" > /dev/null 2>&1; do
  echo "   Banco de dados não está pronto ainda. Aguardando..."
  sleep 2
done

echo "✅ Banco de dados está pronto!"

# Executar migrations do Drizzle
echo "📦 Executando migrations do Drizzle..."
if [ -f "./node_modules/drizzle-kit/package.json" ] && [ -f "./node_modules/drizzle-orm/package.json" ] && [ -f "./node_modules/nanoid/package.json" ]; then
  # drizzle-kit, drizzle-orm e nanoid estão disponíveis localmente
  node ./node_modules/drizzle-kit/bin.cjs push || {
    echo "⚠️  Aviso: Erro ao executar migrations. Continuando..."
  }
else
  # Instalar drizzle-kit, drizzle-orm e nanoid temporariamente se não estiverem disponíveis
  echo "⚠️  drizzle-kit, drizzle-orm ou nanoid não encontrados. Instalando temporariamente..."
  npm install drizzle-kit drizzle-orm nanoid --no-save --no-audit --no-fund && \
  npx drizzle-kit push || {
    echo "⚠️  Aviso: Erro ao executar migrations. Continuando..."
  }
fi

# Executar seed (opcional, apenas se variável estiver definida)
if [ "$RUN_SEED" = "true" ]; then
  echo "🌱 Executando seed do banco de dados..."
  npm run db:seed || {
    echo "⚠️  Aviso: Erro ao executar seed. Continuando..."
  }
fi

echo "✅ Inicialização concluída!"
echo "🎬 Iniciando servidor Next.js..."

# Executar comando passado como argumento
exec "$@"

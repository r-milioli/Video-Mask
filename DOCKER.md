# 🐳 Guia Docker

Este guia explica como executar o serviço de mascaramento de vídeos usando Docker.

## 📋 Pré-requisitos

- Docker 20.10+
- Docker Compose 2.0+

## 🚀 Início Rápido

### 1. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Database (será usado pelo docker-compose)
DATABASE_URL=postgresql://postgres:postgres123@postgres:5432/video_mask_db?schema=public

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=seu-secret-aqui-gerar-com-openssl-rand-base64-32

# Opcional: Executar seed na inicialização
RUN_SEED=false
```

**Importante:** Para gerar o `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

### 2. Construir e iniciar os containers

```bash
docker-compose up -d
```

Isso irá:
- ✅ Construir a imagem Docker da aplicação
- ✅ Iniciar o PostgreSQL
- ✅ Aguardar o banco estar pronto
- ✅ Executar migrations automaticamente
- ✅ Iniciar o servidor Next.js

### 3. Acessar a aplicação

Abra seu navegador em: http://localhost:3000

## 📝 Comandos Úteis

### Ver logs
```bash
docker-compose logs -f app
```

### Parar os containers
```bash
docker-compose down
```

### Parar e remover volumes (limpar banco de dados)
```bash
docker-compose down -v
```

### Reconstruir a imagem
```bash
docker-compose build --no-cache
```

### Executar seed manualmente
```bash
docker-compose exec app npm run db:seed
```

### Acessar o banco de dados
```bash
docker-compose exec postgres psql -U postgres -d video_mask_db
```

### Executar Drizzle Studio
```bash
docker-compose exec app npm run db:studio
```

## 🔧 Configuração Avançada

### Executar seed na inicialização

No arquivo `.env`, defina:

```env
RUN_SEED=true
```

### Alterar porta da aplicação

No `docker-compose.yml`, altere:

```yaml
ports:
  - "3001:3000"  # Porta externa:porta interna
```

### Alterar credenciais do banco

No `docker-compose.yml`, altere as variáveis do serviço `postgres`:

```yaml
environment:
  POSTGRES_USER: seu_usuario
  POSTGRES_PASSWORD: sua_senha
  POSTGRES_DB: seu_banco
```

E atualize o `DATABASE_URL` no `.env` correspondente.

## 🏗️ Estrutura do Docker

### Dockerfile

O Dockerfile usa multi-stage build:
1. **deps**: Instala dependências
2. **builder**: Gera migrations e constrói a aplicação
3. **runner**: Imagem final otimizada para produção

### docker-compose.yml

Define dois serviços:
- **postgres**: Banco de dados PostgreSQL
- **app**: Aplicação Next.js

### Script de Inicialização

O `scripts/docker-entrypoint.sh`:
1. Aguarda o banco estar pronto
2. Executa migrations do Drizzle
3. Opcionalmente executa seed
4. Inicia o servidor Next.js

## 🐛 Troubleshooting

### Erro: "Cannot connect to database"

Verifique se o PostgreSQL está rodando:
```bash
docker-compose ps
```

### Erro: "Migration failed"

Verifique os logs:
```bash
docker-compose logs app
```

### Limpar tudo e começar do zero

```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```

## 📦 Produção

Para produção, considere:

1. **Usar secrets do Docker** para variáveis sensíveis
2. **Configurar HTTPS** com reverse proxy (nginx/traefik)
3. **Usar volumes nomeados** para persistência
4. **Configurar backups** do banco de dados
5. **Usar imagem otimizada** (multi-stage build já implementado)

## 🔐 Segurança

- ✅ Nunca commite o arquivo `.env`
- ✅ Use secrets fortes para `NEXTAUTH_SECRET`
- ✅ Em produção, use variáveis de ambiente do Docker
- ✅ Configure firewall adequadamente
- ✅ Use HTTPS em produção

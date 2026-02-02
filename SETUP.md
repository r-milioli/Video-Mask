# 🚀 Guia Rápido de Setup

## 1. Criar Banco de Dados PostgreSQL

### Opção A: Usando pgAdmin (Recomendado para Windows)

1. Abra o pgAdmin
2. Conecte-se ao servidor PostgreSQL
3. Clique com botão direito em "Databases" → "Create" → "Database"
4. Nome: `video_mask_db`
5. Clique em "Save"

### Opção B: Usando PowerShell/CMD

```powershell
# Conectar ao PostgreSQL (senha: 123456)
psql -U postgres -h localhost -p 5432

# Quando pedir a senha, digite: 123456
# Dentro do psql, execute:
CREATE DATABASE video_mask_db;

# Sair do psql
\q
```

### Opção C: Usando pgAdmin

1. Abra o pgAdmin
2. Conecte-se ao servidor (senha: 123456)
3. Clique com botão direito em "Databases" → "Create" → "Database"
4. Nome: `video_mask_db`
5. Clique em "Save"

### Opção D: Executar Script SQL

Execute o arquivo `create-database.sql` no pgAdmin ou psql.

## 2. Configurar Variáveis de Ambiente

### Opção A: Script Automático (Recomendado)

Execute o script PowerShell:

```powershell
.\setup-env.ps1
```

Isso vai criar o arquivo `.env` automaticamente com as credenciais corretas.

### Opção B: Manual

Crie um arquivo `.env` na raiz do projeto com:

```env
# Database - PostgreSQL Local
DATABASE_URL="postgresql://postgres:123456@localhost:5432/video_mask_db?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="seu-secret-aqui"
```

**Nota:** As credenciais configuradas são:
- Usuário: `postgres`
- Senha: `123456`
- Porta: `5432`
- Banco: `video_mask_db` (você precisa criar este banco primeiro)

**Para gerar o NEXTAUTH_SECRET:**
```powershell
# No PowerShell
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Guid]::NewGuid().ToString() + [System.Guid]::NewGuid().ToString()))
```

Ou use um gerador online: https://generate-secret.vercel.app/32

## 3. Executar Migrations

```powershell
npx prisma migrate dev --name init
```

Isso vai:
- Criar as tabelas no banco de dados
- Gerar o Prisma Client

## 4. (Opcional) Executar Seed

```powershell
npm run db:seed
```

Isso cria um usuário admin:
- Email: `admin@example.com`
- Senha: `admin123`

## 5. Iniciar o Servidor

```powershell
npm run dev
```

Acesse: http://localhost:3000

## ✅ Verificar se está funcionando

1. Acesse http://localhost:3000
2. Clique em "Criar Conta" ou use o admin criado pelo seed
3. Faça login
4. Vá para "Novo Vídeo" e adicione uma URL de vídeo

## 🐛 Problemas Comuns

### Erro: "DATABASE_URL não está definida"
- Verifique se o arquivo `.env` existe na raiz do projeto
- Verifique se a URL está correta (usuário, senha, nome do banco)

### Erro: "relation does not exist"
- Execute: `npx prisma migrate dev`

### Erro: "password authentication failed"
- Verifique a senha do PostgreSQL no `.env`
- Teste a conexão manualmente com pgAdmin

### Erro: "database does not exist"
- Crie o banco de dados primeiro (passo 1)

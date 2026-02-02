# 🔄 Guia de Migração: Prisma → Drizzle ORM

## ✅ Migração Concluída

O projeto foi migrado do Prisma para o Drizzle ORM com sucesso!

## 📋 O que foi feito

1. ✅ Instalado Drizzle ORM e dependências
2. ✅ Criado schema do Drizzle (`db/schema.ts`)
3. ✅ Configurado cliente Drizzle (`db/index.ts`)
4. ✅ Substituído Prisma em todas as API routes
5. ✅ Substituído Prisma nas páginas
6. ✅ Criado seed do Drizzle
7. ✅ Removido Prisma e arquivos relacionados

## 🗄️ Estrutura do Banco

As tabelas mantêm os mesmos nomes do Prisma:
- `User` - Usuários
- `Video` - Vídeos
- `VideoStats` - Estatísticas de vídeo

## 🚀 Comandos do Drizzle

```bash
# Gerar migrations
npm run db:generate

# Aplicar migrations (push direto)
npm run db:push

# Executar seed
npm run db:seed

# Abrir Drizzle Studio (interface visual)
npm run db:studio
```

## ⚠️ Importante

As tabelas já existem no banco (criadas pelo Prisma). O Drizzle vai detectar isso e não vai recriar.

Se quiser recriar do zero:
1. Drop das tabelas no PostgreSQL
2. Execute `npm run db:push`

## 📝 Diferenças Principais

### Prisma (antigo)
```typescript
const user = await prisma.user.findUnique({
  where: { email: 'test@example.com' }
});
```

### Drizzle (novo)
```typescript
const [user] = await db
  .select()
  .from(users)
  .where(eq(users.email, 'test@example.com'))
  .limit(1);
```

## ✨ Vantagens do Drizzle

- ✅ Mais leve e rápido
- ✅ Type-safe
- ✅ SQL mais próximo (mais controle)
- ✅ Melhor performance
- ✅ Sem problemas de geração de cliente

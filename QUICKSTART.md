# 🚀 Início Rápido

## ✅ Configuração concluída

- ✅ Projeto Next.js criado
- ✅ Dependências instaladas  
- ✅ Banco de dados `video_mask_db` criado
- ✅ Migrations executadas (tabelas criadas)
- ✅ Prisma Client gerado
- ✅ Arquivo `.env` configurado

## 🎯 Próximo passo: Iniciar a aplicação

```powershell
npm run dev
```

## 📱 Usando a aplicação

1. **Acesse**: http://localhost:3000

2. **Criar conta**:
   - Clique em "Criar Conta"
   - Preencha: email, senha (mín. 6 caracteres), nome (opcional)
   - Clique em "Criar Conta"

3. **Fazer login**:
   - Use o email e senha que você criou
   - Clique em "Entrar"

4. **Adicionar vídeo**:
   - No dashboard, clique em "Novo Vídeo"
   - Cole a URL do vídeo (YouTube, Vimeo ou link direto)
   - Opcional: adicione um título
   - Clique em "Criar Link Mascarado"

5. **Usar o link**:
   - Copie o link gerado (formato: `/v/abc123`)
   - Use em outras plataformas
   - Ou copie o código de embed

## 🎬 Exemplos de URLs suportadas

**YouTube:**
- `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- `https://youtu.be/dQw4w9WgXcQ`

**Vimeo:**
- `https://vimeo.com/76979871`
- `https://player.vimeo.com/video/76979871`

**Link direto:**
- `https://example.com/video.mp4`
- Qualquer URL .mp4, .webm, etc.

## 🛠️ Comandos úteis

```powershell
# Iniciar servidor
npm run dev

# Ver banco de dados visual
npx prisma studio

# Parar servidor
Ctrl + C
```

## ✨ Pronto para usar!

A aplicação está 100% funcional. Não se preocupe com o seed - você pode criar quantas contas quiser manualmente.

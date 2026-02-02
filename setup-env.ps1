# Script de Setup do .env
# Execute: .\setup-env.ps1

$envFile = ".env"

# Gerar NEXTAUTH_SECRET
$secret = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Guid]::NewGuid().ToString() + [System.Guid]::NewGuid().ToString()))

# Conteúdo do .env
$envContent = @"
# Database - PostgreSQL Local
DATABASE_URL="postgresql://postgres:123456@localhost:5432/video_mask_db?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="$secret"
"@

# Verificar se .env já existe
if (Test-Path $envFile) {
    $response = Read-Host "Arquivo .env já existe. Deseja sobrescrever? (S/N)"
    if ($response -ne "S" -and $response -ne "s") {
        Write-Host "Operação cancelada."
        exit
    }
}

# Criar/Atualizar .env
$envContent | Out-File -FilePath $envFile -Encoding utf8

Write-Host "✅ Arquivo .env criado/atualizado com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "Credenciais configuradas:"
Write-Host "  - Usuário: postgres"
Write-Host "  - Senha: 123456"
Write-Host "  - Porta: 5432"
Write-Host "  - Banco: video_mask_db"
Write-Host ""
Write-Host "⚠️  IMPORTANTE: Certifique-se de que o banco 'video_mask_db' foi criado no PostgreSQL!" -ForegroundColor Yellow
Write-Host ""
Write-Host "Próximos passos:"
Write-Host "  1. Criar o banco de dados: CREATE DATABASE video_mask_db;"
Write-Host "  2. Executar migrations: npx prisma migrate dev --name init"
Write-Host "  3. (Opcional) Executar seed: npm run db:seed"

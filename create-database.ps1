# Script para criar o banco de dados via PowerShell
# Tenta encontrar o psql no caminho padrão do PostgreSQL

$pgPaths = @(
    "C:\Program Files\PostgreSQL\16\bin\psql.exe",
    "C:\Program Files\PostgreSQL\15\bin\psql.exe",
    "C:\Program Files\PostgreSQL\14\bin\psql.exe",
    "C:\Program Files\PostgreSQL\13\bin\psql.exe",
    "C:\Program Files (x86)\PostgreSQL\16\bin\psql.exe",
    "C:\Program Files (x86)\PostgreSQL\15\bin\psql.exe",
    "C:\Program Files (x86)\PostgreSQL\14\bin\psql.exe",
    "C:\Program Files (x86)\PostgreSQL\13\bin\psql.exe"
)

$psqlPath = $null
foreach ($path in $pgPaths) {
    if (Test-Path $path) {
        $psqlPath = $path
        break
    }
}

if ($null -eq $psqlPath) {
    Write-Host "❌ psql não encontrado nos caminhos padrão." -ForegroundColor Red
    Write-Host ""
    Write-Host "Por favor, use uma das opções abaixo:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "OPÇÃO 1 - pgAdmin (Recomendado):" -ForegroundColor Cyan
    Write-Host "  1. Abra o pgAdmin"
    Write-Host "  2. Conecte-se ao servidor (senha: 123456)"
    Write-Host "  3. Clique com botão direito em 'Databases' → 'Create' → 'Database'"
    Write-Host "  4. Nome: video_mask_db"
    Write-Host "  5. Clique em 'Save'"
    Write-Host ""
    Write-Host "OPÇÃO 2 - SQL direto no pgAdmin:" -ForegroundColor Cyan
    Write-Host "  1. Abra o pgAdmin"
    Write-Host "  2. Clique em 'Tools' → 'Query Tool'"
    Write-Host "  3. Cole o conteúdo do arquivo create-database.sql"
    Write-Host "  4. Execute (F5)"
    Write-Host ""
    Write-Host "OPÇÃO 3 - Encontre o psql manualmente:" -ForegroundColor Cyan
    Write-Host "  Procure em: C:\Program Files\PostgreSQL\[versão]\bin\psql.exe"
    Write-Host "  Depois execute: & 'C:\caminho\completo\psql.exe' -U postgres -h localhost -p 5432"
    exit 1
}

Write-Host "✅ psql encontrado em: $psqlPath" -ForegroundColor Green
Write-Host ""
Write-Host "Criando banco de dados 'video_mask_db'..." -ForegroundColor Yellow
Write-Host "Senha do PostgreSQL: 123456" -ForegroundColor Cyan
Write-Host ""

# Definir variável de ambiente para a senha
$env:PGPASSWORD = "123456"

# Criar o banco
& $psqlPath -U postgres -h localhost -p 5432 -c "CREATE DATABASE video_mask_db;"

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Banco de dados 'video_mask_db' criado com sucesso!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Próximos passos:" -ForegroundColor Cyan
    Write-Host "  1. npx prisma migrate dev --name init"
    Write-Host "  2. npm run db:seed (opcional)"
    Write-Host "  3. npm run dev"
} else {
    Write-Host ""
    Write-Host "❌ Erro ao criar banco de dados." -ForegroundColor Red
    Write-Host "Verifique se o PostgreSQL está rodando e se a senha está correta." -ForegroundColor Yellow
}

# Limpar a senha da memória
$env:PGPASSWORD = $null

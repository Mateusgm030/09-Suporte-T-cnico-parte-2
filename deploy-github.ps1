# ==============================================================================
# Script de Publicação Automática para o GitHub (PowerShell)
# Repositório: https://github.com/Mateusgm030/09-Suporte-T-cnico.git
# ==============================================================================

Write-Host "Iniciando processo de publicação no GitHub..." -ForegroundColor Cyan

# 1. Configurar remote se ainda não existir
$remoteUrl = "https://github.com/Mateusgm030/09-Suporte-T-cnico.git"
$existingRemote = git remote get-url origin 2>$null

if (-not $existingRemote) {
    Write-Host "Adicionando remote 'origin': $remoteUrl" -ForegroundColor Yellow
    git remote add origin $remoteUrl
} else {
    Write-Host "Atualizando remote 'origin': $remoteUrl" -ForegroundColor Yellow
    git remote set-url origin $remoteUrl
}

# 2. Renomear branch para main
Write-Host "Definindo branch principal como 'main'..." -ForegroundColor Yellow
git branch -M main

# 3. Adicionar arquivos modificados
Write-Host "Staging dos arquivos..." -ForegroundColor Yellow
git add .

# 4. Criar commit se houver alterações
$status = git status --porcelain
if ($status) {
    Write-Host "Criando commit..." -ForegroundColor Yellow
    git commit -m "feat: configuracao completa do projeto Suporte Tecnico Nexus, tela de login, rbac, documentacao e deploy"
} else {
    Write-Host "Nenhuma alteração pendente para commit." -ForegroundColor Green
}

# 5. Push para o GitHub
Write-Host "Realizando push para o repositório remoto..." -ForegroundColor Cyan
git push -u origin main

Write-Host "`nProjeto publicado com sucesso no GitHub!" -ForegroundColor Green
Write-Host "Acesse: https://github.com/Mateusgm030/09-Suporte-T-cnico" -ForegroundColor Cyan

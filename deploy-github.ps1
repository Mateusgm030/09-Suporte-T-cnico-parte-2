# ==============================================================================
# deploy-github.ps1 — Script de Deploy para GitHub
# Repositório: https://github.com/Mateusgm030/09-Suporte-T-cnico-parte-2
# ==============================================================================

$REMOTE_URL = "https://github.com/Mateusgm030/09-Suporte-T-cnico-parte-2.git"
$BRANCH     = "main"

Write-Host ""
Write-Host "=================================================" -ForegroundColor Cyan
Write-Host "   Deploy — Suporte Técnico Nexus · Parte 2     " -ForegroundColor Cyan
Write-Host "=================================================" -ForegroundColor Cyan
Write-Host ""

# Verifica se é um repositório git
if (-not (Test-Path ".git")) {
    Write-Host "[INIT] Inicializando repositório Git..." -ForegroundColor Yellow
    git init
    git branch -M main
}

# Configura ou atualiza o remote
$existingRemote = git remote 2>$null
if ($existingRemote -contains "origin") {
    Write-Host "[REMOTE] Atualizando URL do origin..." -ForegroundColor Yellow
    git remote set-url origin $REMOTE_URL
} else {
    Write-Host "[REMOTE] Conectando ao repositório remoto..." -ForegroundColor Yellow
    git remote add origin $REMOTE_URL
}

# Solicita mensagem do commit
Write-Host ""
$commitMsg = Read-Host "Digite a mensagem do commit (Enter para usar padrao)"
if ([string]::IsNullOrWhiteSpace($commitMsg)) {
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm"
    $commitMsg = "chore: deploy automatizado em $timestamp"
}

# Stage, commit e push
Write-Host ""
Write-Host "[GIT] Adicionando arquivos..." -ForegroundColor Green
git add .

Write-Host "[GIT] Criando commit: $commitMsg" -ForegroundColor Green
git commit -m $commitMsg

Write-Host "[GIT] Enviando para o GitHub..." -ForegroundColor Green
git push -u origin $BRANCH

Write-Host ""
Write-Host "=================================================" -ForegroundColor Green
Write-Host " SUCESSO! Codigo enviado para o GitHub!          " -ForegroundColor Green
Write-Host " https://github.com/Mateusgm030/09-Suporte-T-cnico-parte-2" -ForegroundColor Green
Write-Host "=================================================" -ForegroundColor Green
Write-Host ""

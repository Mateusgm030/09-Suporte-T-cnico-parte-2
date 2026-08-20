#!/usr/bin/env bash
# ==============================================================================
# Script de Publicação Automática para o GitHub (Bash)
# Repositório: https://github.com/Mateusgm030/09-Suporte-T-cnico.git
# ==============================================================================

set -e

echo -e "\033[0;36mIniciando processo de publicação no GitHub...\033[0m"

REMOTE_URL="https://github.com/Mateusgm030/09-Suporte-T-cnico.git"

if ! git remote get-url origin > /dev/null 2>&1; then
    echo -e "\033[0;33mAdicionando remote 'origin': $REMOTE_URL\033[0m"
    git remote add origin "$REMOTE_URL"
else
    echo -e "\033[0;33mAtualizando remote 'origin': $REMOTE_URL\033[0m"
    git remote set-url origin "$REMOTE_URL"
fi

echo -e "\033[0;33mDefinindo branch principal como 'main'...\033[0m"
git branch -M main

echo -e "\033[0;33mStaging dos arquivos...\033[0m"
git add .

if [ -n "$(git status --porcelain)" ]; then
    echo -e "\033[0;33mCriando commit...\033[0m"
    git commit -m "feat: configuracao completa do projeto Suporte Tecnico Nexus, tela de login, rbac, documentacao e deploy"
else
    echo -e "\033[0;32mNenhuma alteração pendente para commit.\033[0m"
fi

echo -e "\033[0;36mRealizando push para o repositório remoto...\033[0m"
git push -u origin main

echo -e "\n\033[0;32mProjeto publicado com sucesso no GitHub!\033[0m"
echo -e "\033[0;36mAcesse: https://github.com/Mateusgm030/09-Suporte-T-cnico\033[0m"

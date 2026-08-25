# 🎧 Suporte Integrado - Nexus Operacional

[![Licença: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Status: Ativo](https://img.shields.io/badge/Status-Ativo-success.svg)]()
[![Deploy: Vercel](https://img.shields.io/badge/Deploy-Vercel-black.svg?logo=vercel)](https://vercel.com)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20JS%20%7C%20Node.js-orange.svg)]()
[![Database](https://img.shields.io/badge/Database-Supabase-3ECF8E.svg?logo=supabase)](https://supabase.com)
[![GitHub](https://img.shields.io/badge/GitHub-Mateusgm030-181717.svg?logo=github)](https://github.com/Mateusgm030)

> Sistema corporativo moderno e responsivo para gestão centralizada de suporte técnico, triagem de incidentes, controle de SLA, autenticação RBAC (*Role-Based Access Control*), sistema de notificações em tempo real e integração resiliente com **Supabase**.

---

## 📌 Visão Geral

O **Suporte Integrado - Nexus Operacional** é uma solução completa para operações de suporte técnico em múltiplos segmentos: **Informática/TI**, **Elétrica**, **Predial/Civil**, **Segurança** e **Telecomunicação**. 

Projetado com arquitetura modular, conta com controle de permissões baseado em funções (RBAC), painel de métricas em tempo real, sininho de notificações com badge dinâmico, popover de ajuda rápida configurável pelo administrador e persistência via API REST do Supabase com fallback de contingência.

---

## 🚀 Principais Recursos

### 1. 🔐 Autenticação e Níveis de Acesso (RBAC)
- **Administrador Master**: Acesso total a todas as áreas, gestão de usuários, cadastro de categorias/status, personalização da identidade visual e exclusão em massa com confirmação de segurança.
- **Técnico Operacional**: Acesso à fila geral de chamados, alteração de status, preenchimento de notas de resolução e acompanhamento do atendimento.
- **Cliente**: Abertura simplificada de tickets e acompanhamento exclusivo dos seus próprios chamados.

### 2. 🔔 Sistema de Notificações em Tempo Real (Sininho)
- Ícone no cabeçalho superior com **badge dinâmico** de contagem de notificações não lidas.
- Disparo automático de alertas em eventos como:
  - Abertura de novos chamados com prioridade;
  - Alterações de status e atribuição a técnicos;
  - Atualizações de configurações e avisos do sistema.
- Painel flutuante com ações para marcar todas como lidas, limpar histórico e abrir chamados diretamente.

### 3. ❓ Central de Ajuda Rápida & Suporte Integrado
- Botão de ajuda `(?)` no topo direito que abre um card estilizado com os dados de contato do suporte.
- Painel em **Configurações ➔ Informações de Ajuda** para o Administrador cadastrar:
  - Texto resumido de suporte (máx. 20 caracteres);
  - E-mail de suporte (opcional);
  - Link de site/portal (opcional);
  - Telefone de atendimento (opcional).

### 4. 📊 Dashboard Analítico & Métricas Operacionais
- Contadores de cartões dinâmicos: *Abertos*, *Em Atendimento*, *Pendente* e *Concluídos*.
- Indicadores visuais de SLA e nível de urgência com tags coloridas.
- Gráficos de barras com a distribuição percentual de chamados por categoria.

### 5. 🔍 Busca Inteligente e Filtros
- Campo de pesquisa em tempo real por título, código do chamado (`#TK-XXXX`) ou solicitante.
- Filtros rápidos por categoria e status com paginação dinâmica.

### 6. 📱 Design Moderno & Mobile-First
- Interface com tema *Dark Sidebar*, efeitos de glassmorphism e sombras suaves.
- Layout 100% responsivo com menu lateral *drawer* retrátil para dispositivos móveis.

---

## 🏗️ Estrutura do Projeto

```text
├── assets/                  # Imagens estáticas e avatares do sistema
│   └── avatar-suporte.png   # Avatar padrão do suporte técnico
├── css/
│   └── styles.css           # Folhas de estilo completas, variáveis de design e responsividade
├── js/
│   ├── app.js               # Lógica de aplicação, controllers, RBAC, notificações e eventos
│   └── supabase-config.js   # Cliente e camada de integração com API REST do Supabase
├── index.html               # Estrutura HTML semântica da aplicação
├── server.js                # Servidor local HTTP em Node.js nativo (porta dinâmica)
├── package.json             # Metadados do projeto e scripts npm
├── vercel.json              # Configuração para deploy contínuo na Vercel
├── deploy-github.ps1        # Script de automação de push/deploy para PowerShell
├── deploy-github.sh         # Script de automação de push/deploy para Linux/macOS
├── .env.example             # Modelo de variáveis de ambiente
└── .gitignore               # Configurações de exclusão e segurança do Git
```

---

## 🔑 Credenciais de Teste Pré-Configuradas

| Perfil | Usuário | Senha | Nível de Permissão |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin` | `admin` | Acesso total (Usuários, Chamados, Categorias, Configurações e Ajuda) |
| **Técnico** | `tec_carlos` | `123` | Fila geral, atendimento e edição de status/resolução |
| **Cliente** | `cliente_ana` | `123` | Abertura e consulta dos seus próprios chamados |

---

## 💻 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 16 ou superior).

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Mateusgm030/09-Suporte-T-cnico2.git
   cd 09-Suporte-T-cnico2
   ```

2. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm start
   ```
   *(Ou execute diretamente: `node server.js`)*

3. **Acesse no navegador:**
   Abra [http://localhost:3000](http://localhost:3000)

---

## 🌐 Publicação no GitHub & Vercel

### 1. Enviar para o GitHub via Script Automatizado

**No Windows (PowerShell):**
```powershell
.\deploy-github.ps1
```

**No Linux / macOS / Git Bash:**
```bash
chmod +x deploy-github.sh
./deploy-github.sh
```

### 2. Deploy na Vercel ([https://vercel.com](https://vercel.com))
O projeto já conta com o arquivo [vercel.json](vercel.json) configurado:

1. Acesse o dashboard da [Vercel](https://vercel.com/).
2. Clique em **Add New... ➔ Project** e importe o repositório `Mateusgm030/09-Suporte-T-cnico2`.
3. Mantenha as configurações padrão (Root Directory `./`) e clique em **Deploy**.
4. Sua aplicação estará no ar em poucos segundos com HTTPS e CDN global!

---

## 🔒 Relatório de Segurança DevOps

- **Chave Pública Anon (`SUPABASE_ANON_KEY`)**: O cliente web utiliza a chave anônima pública do Supabase, que possui permissões seguras regidas por Row Level Security (RLS).
- **Proteção contra Vazamento**: Nunca adicione a `service_role key` ao repositório ou no código client-side.
- **Configuração Dinâmica**: Suporte a injeção em runtime via `window.__ENV__` ou `localStorage` para substituição de credenciais sem necessidade de alterar o código-fonte.
- **Arquivo `.gitignore` Robusto**: Previne o envio acidental de arquivos `.env`, logs de execução, chaves privadas e pastas temporárias.

---

## 👤 Autor

Desenvolvido por **[Mateusgm030](https://github.com/Mateusgm030)**  
Repositório: [https://github.com/Mateusgm030/09-Suporte-T-cnico2](https://github.com/Mateusgm030/09-Suporte-T-cnico2)

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

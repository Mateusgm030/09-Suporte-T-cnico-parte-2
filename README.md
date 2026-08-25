# 🎧 Suporte Técnico — Nexus Operacional · Parte 2

[![Licença: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Status: Ativo](https://img.shields.io/badge/Status-Ativo-brightgreen.svg)]()
[![Deploy: Vercel](https://img.shields.io/badge/Deploy-Vercel-black.svg?logo=vercel)](https://vercel.com)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20JS%20%7C%20Node.js-orange.svg)]()
[![Database](https://img.shields.io/badge/Database-Supabase-3ECF8E.svg?logo=supabase)](https://supabase.com)
[![GitHub](https://img.shields.io/badge/GitHub-Mateusgm030-181717.svg?logo=github)](https://github.com/Mateusgm030)

> Sistema corporativo moderno e responsivo para gestão centralizada de suporte técnico, triagem de incidentes, controle de SLA, autenticação RBAC (*Role-Based Access Control*), notificações em tempo real e integração resiliente com **Supabase**.

---

## 📌 Visão Geral

O **Suporte Técnico — Nexus Operacional** é uma solução completa para operações de suporte em múltiplos segmentos: **Informática/TI**, **Elétrica**, **Predial/Civil**, **Segurança** e **Telecomunicação**.

Projetado com arquitetura modular e zero dependências externas de framework, conta com:
- Controle de permissões baseado em funções (RBAC)
- Painel de métricas em tempo real
- Sistema de notificações com badge dinâmico
- Popover de ajuda rápida configurável pelo administrador
- Persistência via API REST do Supabase com **fallback de contingência**

---

## 🚀 Principais Recursos

### 🔐 Autenticação e Controle de Acesso (RBAC)
| Perfil | Usuário | Senha | Permissões |
|:---|:---|:---|:---|
| **Administrador** | `admin` | `admin` | Acesso total: usuários, chamados, categorias, configurações |
| **Técnico** | `tec_carlos` | `123` | Fila de chamados, atualização de status e notas de resolução |
| **Cliente** | `cliente_ana` | `123` | Abertura e consulta dos próprios chamados |

### 🔔 Notificações em Tempo Real
- Badge dinâmico com contagem de não lidas
- Alertas automáticos em abertura, mudança de status e configurações
- Painel flutuante com ações de marcar como lida e limpar histórico

### 📊 Dashboard Analítico
- Contadores dinâmicos: Abertos, Em Atendimento, Pendente e Concluídos
- Indicadores visuais de SLA e urgência com tags coloridas
- Gráficos de distribuição por categoria

### 🔍 Busca Inteligente e Filtros
- Pesquisa em tempo real por título, código (`#TK-XXXX`) ou solicitante
- Filtros rápidos por categoria e status com paginação dinâmica

### 📱 Design Responsivo e Moderno
- Tema Dark Sidebar com glassmorphism e sombras suaves
- Layout mobile-first com menu drawer retrátil
- Micro-animações e feedback visual interativo

---

## 🏗️ Estrutura do Projeto

```
09-Suporte-T-cnico-parte-2/
├── assets/
│   └── avatar-suporte.png      # Avatar padrão do sistema
├── css/
│   └── styles.css              # Design system, variáveis e responsividade
├── js/
│   ├── app.js                  # Lógica principal, RBAC, notificações e eventos
│   └── supabase-config.js      # Integração com API REST do Supabase
├── index.html                  # Estrutura HTML semântica da aplicação
├── server.js                   # Servidor HTTP Node.js nativo (porta dinâmica)
├── package.json                # Metadados e scripts npm
├── vercel.json                 # Configuração para deploy na Vercel
├── deploy-github.ps1           # Script de push automatizado (Windows)
├── deploy-github.sh            # Script de push automatizado (Linux/macOS)
├── .env.example                # Modelo de variáveis de ambiente
└── .gitignore                  # Exclusões de segurança do Git
```

---

## 💻 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) v16 ou superior

### Passo a Passo

```bash
# 1. Clone o repositório
git clone https://github.com/Mateusgm030/09-Suporte-T-cnico-parte-2.git
cd 09-Suporte-T-cnico-parte-2

# 2. (Opcional) Configure variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais do Supabase

# 3. Inicie o servidor
node server.js
```

Acesse em: **[http://localhost:3000](http://localhost:3000)**

---

## 🌐 Deploy na Vercel

O projeto já inclui o arquivo [`vercel.json`](vercel.json) configurado para deploy estático com SPA routing.

### Deploy em 3 passos:

1. Acesse o dashboard da **[Vercel](https://vercel.com/)**
2. Clique em **Add New → Project** e importe `Mateusgm030/09-Suporte-T-cnico-parte-2`
3. Mantenha as configurações padrão (Root Directory `./`) e clique em **Deploy** ✅

### Variáveis de Ambiente na Vercel (Opcional)
Se quiser usar sua própria instância do Supabase, configure no painel da Vercel:
```
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=sua-chave-anon-publica
```

---

## 📤 Publicar no GitHub

### Windows (PowerShell)
```powershell
.\deploy-github.ps1
```

### Linux / macOS / Git Bash
```bash
chmod +x deploy-github.sh
./deploy-github.sh
```

### Manualmente
```bash
git add .
git commit -m "feat: descrição do que foi feito"
git push origin main
```

---

## 🔒 Relatório de Segurança

| Item | Status | Observação |
|:---|:---:|:---|
| `.env` no `.gitignore` | ✅ | Nunca exposto no repositório |
| `SUPABASE_ANON_KEY` | ⚠️ | Chave pública anon — segura para client-side com RLS ativo |
| `service_role key` | ✅ | **Jamais** incluir no código client-side |
| Injeção via `window.__ENV__` | ✅ | Suporte a runtime config sem alterar código-fonte |
| Directory Traversal | ✅ | Bloqueado no `server.js` |
| Logs e temporários | ✅ | Excluídos via `.gitignore` |

> **Recomendação:** Ative o **Row Level Security (RLS)** nas tabelas do Supabase para garantir que cada usuário acesse apenas seus próprios dados.

---

## 🔧 Configuração do Supabase

O projeto usa a API REST do Supabase. Tabelas necessárias:

| Tabela | Descrição |
|:---|:---|
| `users_app` | Usuários do sistema (RBAC) |
| `tickets` | Chamados de suporte |
| `categories` | Categorias de chamados |
| `statuses` | Status disponíveis |
| `system_settings` | Configurações globais (key/value) |

---

## 👤 Autor

Desenvolvido por **[Mateusgm030](https://github.com/Mateusgm030)**

- 🔗 Repositório: [github.com/Mateusgm030/09-Suporte-T-cnico-parte-2](https://github.com/Mateusgm030/09-Suporte-T-cnico-parte-2)
- 🚀 Deploy: [vercel.com](https://vercel.com)

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE) — sinta-se livre para usar, modificar e distribuir.

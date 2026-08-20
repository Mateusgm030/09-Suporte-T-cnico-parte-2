# 🎧 Suporte Integrado - Nexus Operacional

[![Licença](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![Deploy](https://img.shields.io/badge/deploy-Vercel-black.svg)](https://vercel.com)
[![Stack](https://img.shields.io/badge/stack-HTML5%20%7C%20CSS3%20%7C%20JS%20%7C%20Node.js-orange.svg)]()
[![Database](https://img.shields.io/badge/database-Supabase-3ECF8E.svg)](https://supabase.com)

> Sistema corporativo moderno e responsivo para gestão centralizada de suporte técnico, triagem de incidentes, controle de SLA, autenticação RBAC (*Role-Based Access Control*) e integração em tempo real com **Supabase**.

---

## 📌 Visão Geral

O **Suporte Integrado - Nexus Operacional** foi desenvolvido para atender operações de suporte técnico em múltiplos segmentos (Informática/TI, Elétrica, Predial/Civil, Segurança e Telecomunicação). O sistema oferece controle de permissões por perfil de usuário, relatórios analíticos, filtros avançados, tela de autenticação e suporte completo a dispositivos móveis.

---

## 🚀 Principais Recursos

- 🔐 **Autenticação & Controle de Acesso (RBAC)**:
  - **Administrador**: Gestão total de chamados, categorias, status, parâmetros visuais e cadastro de usuários.
  - **Técnico**: Visualização da fila geral, atendimento, alteração de status e timeline de incidentes.
  - **Cliente**: Abertura de chamados e acompanhamento exclusivo dos seus próprios tickets.
- 📊 **Painel Geral & Métricas em Tempo Real**:
  - Contadores dinâmicos de chamados: *Abertos*, *Em Atendimento*, *Pendente* e *Concluídos*.
  - Indicadores visuais de SLA e nível de urgência/prioridade.
- 📑 **Fila de Chamados & Filtros**:
  - Filtro instantâneo por texto, categorias e status.
  - Paginação configurável e modal dinâmico de abertura/edição.
  - Página dedicada com detalhes do chamado e histórico de timeline.
- 📈 **Relatórios & Gráficos**:
  - Distribuição percentual por categoria.
  - Métricas de desempenho da equipe técnica e tempo médio de resolução.
- ⚙️ **Configurações & Customização**:
  - Edição de perfil do usuário (nome, e-mail, telefone, foto de avatar).
  - Customização de título do sistema, subtítulo, logomarca e canais de ajuda.
- 📱 **Interface Responsiva (Mobile-First)**:
  - Menu lateral estilo *drawer*, cards adaptados para touch e navegação otimizada para smartphones e tablets.
- ☁️ **Persistência com Supabase & Modo Fallback**:
  - Integração via API REST com banco de dados Supabase e sistema automático de fallback resiliente.

---

## 🏗️ Estrutura do Projeto

```text
├── assets/                  # Imagens estáticas e avatares do sistema
│   └── avatar-suporte.png   # Avatar padrão do suporte técnico
├── css/
│   └── styles.css           # Folhas de estilo completas, variáveis de design e responsividade
├── js/
│   ├── app.js               # Lógica de aplicação, controllers, RBAC, views e eventos
│   └── supabase-config.js   # Cliente e camada de integração com API REST do Supabase
├── index.html               # Estrutura HTML semântica da aplicação
├── server.js                # Servidor local HTTP em Node.js nativo (porta dinâmica)
├── package.json             # Metadados do projeto e scripts npm
├── vercel.json              # Configuração para deploy contínuo na Vercel
├── .env.example             # Exemplo de variáveis de ambiente
└── .gitignore               # Configurações de exclusão e segurança do Git
```

---

## 🔑 Credenciais Padrão de Teste

Para testar os diferentes níveis de acesso (RBAC), utilize os seguintes logins pré-configurados:

| Perfil | Usuário | Senha | Nível de Permissão |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin` | `admin` | Acesso total a todas as áreas e configurações |
| **Técnico** | `tec_carlos` | `123` | Fila geral, atendimento e edição de tickets |
| **Cliente** | `cliente_ana` | `123` | Abertura e consulta de seus próprios tickets |

---

## 💻 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 16 ou superior).

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Mateusgm030/09-Suporte-T-cnico.git
   cd 09-Suporte-T-cnico
   ```

2. **Inicie o servidor local:**
   ```bash
   npm start
   ```
   *(Ou execute diretamente: `node server.js`)*

3. **Acesse no navegador:**
   Abra [http://localhost:3000](http://localhost:3000) (ou a porta indicada no terminal, caso a 3000 esteja em uso).

---

## 🌐 Deploy em Produção

### Deploy na Vercel
O projeto já está configurado com `vercel.json` para deploy direto:

1. Instale o CLI da Vercel (se necessário):
   ```bash
   npm i -g vercel
   ```
2. Execute o deploy:
   ```bash
   vercel
   ```

---

## 🔒 Segurança e Melhores Práticas

- **Row Level Security (RLS)**: Recomenda-se habilitar as políticas de RLS no painel do Supabase para proteção das tabelas `tickets`, `users_app`, `categories` e `system_settings`.
- **Chave Pública (`anon key`)**: A chave configurada no frontend possui privilégios limitados de cliente anônimo. Nunca utilize a `service_role key` no código do cliente.
- **Variáveis de Ambiente**: Utilize o arquivo `.env.example` como referência para customizar URLs e chaves em ambientes de staging/produção.

---

## 👤 Autor

Desenvolvido por **[Mateusgm030](https://github.com/Mateusgm030)**.

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

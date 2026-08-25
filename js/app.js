/**
 * Nexus Operacional - Módulo Principal do Aplicativo
 */

(function () {
// SupabaseDB disponível globalmente via js/supabase-config.js

// Estado Global da Aplicação
const state = {
  currentUser: null,
  tickets: [],
  categories: [],
  statuses: [],
  users: [],
  systemSettings: {
    system_info: { title: "Suporte Integrado", subtitle: "Operações Técnicas", logoUrl: "" },
    help_info: { text: "Atendimento Técnico", email: "suporte@nexus.com", site: "https://nexus.com", phone: "(11) 4004-9000" }
  },
  notifications: [],
  currentView: 'visao-geral',
  searchQuery: '',
  categoryFilter: 'Todos',
  statusFilter: 'Todos',
  currentPage: 1,
  pageSize: 5
};

// Dados Padrão de Fallback (Caso Supabase esteja inicializando)
const FALLBACK_USERS = [
  { id: 'usr-admin', username: 'admin', password: 'admin', name: 'Administrador Master', role: 'Administrador', email: 'admin@nexus.com', phone: '(11) 99999-0001', avatar_url: 'assets/avatar-suporte.png' },
  { id: 'usr-tec1', username: 'tec_carlos', password: '123', name: 'Carlos Eduardo', role: 'Técnico', email: 'carlos@nexus.com', phone: '(11) 99999-0002', avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
  { id: 'usr-cli1', username: 'cliente_ana', password: '123', name: 'Ana Paula (Gerência)', role: 'Cliente', email: 'ana@nexus.com', phone: '(11) 99999-0004', avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' }
];

const FALLBACK_CATEGORIES = [
  { id: 1, name: 'Informática/TI', code: 'TI', class_name: 'cat-ti' },
  { id: 2, name: 'Elétrica', code: 'Elétrica', class_name: 'cat-eletrica' },
  { id: 3, name: 'Predial/Civil', code: 'Civil', class_name: 'cat-civil' },
  { id: 4, name: 'Segurança', code: 'Segurança', class_name: 'cat-seguranca' },
  { id: 5, name: 'Telecom', code: 'Telecom', class_name: 'cat-telecom' }
];

const FALLBACK_STATUSES = [
  { id: 1, name: 'Em Progresso', class_name: 'status-progresso' },
  { id: 2, name: 'Pendente', class_name: 'status-pendente' },
  { id: 3, name: 'Validando', class_name: 'status-validando' },
  { id: 4, name: 'Concluído', class_name: 'status-concluido' }
];

// Inicialização Principal
document.addEventListener('DOMContentLoaded', async () => {
  await loadInitialData();
  checkSession();
  setupEventListeners();
});

/**
 * Carrega dados do Supabase ou aplica fallbacks
 */
async function loadInitialData() {
  const [dbSettings, dbUsers, dbCategories, dbStatuses, dbTickets] = await Promise.all([
    SupabaseDB.getSystemSettings(),
    SupabaseDB.getUsers(),
    SupabaseDB.getCategories(),
    SupabaseDB.getStatuses(),
    SupabaseDB.getTickets()
  ]);

  if (dbSettings) {
    if (dbSettings.system_info) state.systemSettings.system_info = dbSettings.system_info;
    if (dbSettings.help_info) state.systemSettings.help_info = dbSettings.help_info;
  }

  state.users = (dbUsers && dbUsers.length > 0) ? dbUsers : FALLBACK_USERS;
  state.categories = (dbCategories && dbCategories.length > 0) ? dbCategories : FALLBACK_CATEGORIES;
  state.statuses = (dbStatuses && dbStatuses.length > 0) ? dbStatuses : FALLBACK_STATUSES;
  state.tickets = dbTickets || [];

  loadStoredNotifications();
}

/**
 * Verifica sessão do usuário logado
 */
function checkSession() {
  const savedUser = localStorage.getItem('nexus_session_user');
  if (savedUser) {
    try {
      const parsed = JSON.parse(savedUser);
      const matched = state.users.find(u => u.username === parsed.username);
      if (matched) {
        state.currentUser = matched;
        showAppScreen();
        return;
      }
    } catch (e) {
      console.error('Erro ao ler sessão salva', e);
    }
  }

  showLoginScreen();
}

/**
 * Realiza autenticação do usuário
 */
async function handleLogin(username, password) {
  const errorBox = document.getElementById('login-error');
  const errorMsg = document.getElementById('login-error-msg');
  if (errorBox) errorBox.classList.add('hidden');

  const foundUser = state.users.find(
    u => u.username.toLowerCase() === username.toLowerCase() && u.password === password
  );

  if (!foundUser) {
    if (errorBox && errorMsg) {
      errorMsg.textContent = 'Usuário ou senha incorretos.';
      errorBox.classList.remove('hidden');
    }
    return;
  }

  state.currentUser = foundUser;
  localStorage.setItem('nexus_session_user', JSON.stringify(foundUser));
  showAppScreen();
}

/**
 * Encerra a sessão do usuário (Logout)
 */
function handleLogout() {
  state.currentUser = null;
  localStorage.removeItem('nexus_session_user');
  
  const userInput = document.getElementById('login-username');
  const passInput = document.getElementById('login-password');
  const errorBox = document.getElementById('login-error');
  if (userInput) userInput.value = '';
  if (passInput) passInput.value = '';
  if (errorBox) errorBox.classList.add('hidden');

  showLoginScreen();
}

/**
 * Exibe Tela de Login
 */
function showLoginScreen() {
  document.getElementById('login-screen').classList.remove('hidden');
  document.getElementById('app-container').classList.add('hidden');
  renderSystemIdentity();
}

/**
 * Exibe Aplicação Principal
 */
function showAppScreen() {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-container').classList.remove('hidden');

  renderSystemIdentity();
  renderHelpInfo();
  renderUserProfile();
  applyRBACPermissions();
  renderCategoryFilterPills();
  renderStatusComboOptions();
  renderView(state.currentView);
}

/**
 * Configura ouvintes de eventos DOM
 */
function setupEventListeners() {
  // Form de Login
  const formLogin = document.getElementById('form-login');
  if (formLogin) {
    formLogin.addEventListener('submit', (e) => {
      e.preventDefault();
      const userVal = document.getElementById('login-username').value.trim();
      const passVal = document.getElementById('login-password').value.trim();
      handleLogin(userVal, passVal);
    });
  }

  // Navegação da Sidebar
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = item.getAttribute('data-view');
      if (targetView) {
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        switchView(targetView);
      }
    });
  });

  // Mobile Drawer Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (mobileBtn && sidebar && overlay) {
    const toggle = () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('active');
    };
    mobileBtn.addEventListener('click', toggle);
    overlay.addEventListener('click', toggle);
  }

  // Dropdown de Perfil (Topo Direito)
  const profileTrigger = document.getElementById('user-profile-trigger');
  const profileMenu = document.getElementById('user-dropdown-menu');
  const notifDropdown = document.getElementById('notifications-dropdown');
  const helpCard = document.getElementById('help-tooltip-card');

  if (profileTrigger && profileMenu) {
    profileTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      profileMenu.classList.toggle('active');
      if (helpCard) helpCard.classList.remove('active');
      if (notifDropdown) notifDropdown.classList.remove('active');
    });
  }

  // Botão "Perfil do Usuário" no Dropdown
  const btnDropdownProfile = document.getElementById('btn-dropdown-profile');
  if (btnDropdownProfile) {
    btnDropdownProfile.addEventListener('click', () => {
      if (profileMenu) profileMenu.classList.remove('active');
      switchView('configuracoes');
      activateSettingsTab('tab-perfil', 'panel-perfil');
    });
  }

  // Botão "Sair" no Dropdown
  const btnDropdownLogout = document.getElementById('btn-dropdown-logout');
  if (btnDropdownLogout) {
    btnDropdownLogout.addEventListener('click', () => {
      handleLogout();
    });
  }

  // Sininho de Notificações
  const notifBtn = document.getElementById('btn-notifications-toggle');
  if (notifBtn && notifDropdown) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDropdown.classList.toggle('active');
      if (profileMenu) profileMenu.classList.remove('active');
      if (helpCard) helpCard.classList.remove('active');
    });
  }

  const btnMarkAllRead = document.getElementById('btn-mark-all-read');
  if (btnMarkAllRead) {
    btnMarkAllRead.addEventListener('click', (e) => {
      e.stopPropagation();
      markAllNotificationsAsRead();
    });
  }

  const btnClearNotifs = document.getElementById('btn-clear-notifications');
  if (btnClearNotifs) {
    btnClearNotifs.addEventListener('click', (e) => {
      e.stopPropagation();
      clearAllNotifications();
    });
  }

  // Tooltip de Ajuda (?)
  const helpBtn = document.getElementById('btn-help-toggle');
  if (helpBtn && helpCard) {
    helpBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      helpCard.classList.toggle('active');
      if (profileMenu) profileMenu.classList.remove('active');
      if (notifDropdown) notifDropdown.classList.remove('active');
    });
  }

  // Fechar dropdowns ao clicar fora
  document.addEventListener('click', () => {
    if (profileMenu) profileMenu.classList.remove('active');
    if (helpCard) helpCard.classList.remove('active');
    if (notifDropdown) notifDropdown.classList.remove('active');
  });

  // Busca em Tempo Real (Visão Geral e Meus Chamados)
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  if (searchInput) {
    const triggerSearch = () => {
      state.searchQuery = searchInput.value.toLowerCase().trim();
      state.currentPage = 1;
      renderTicketsView();
    };
    searchInput.addEventListener('input', triggerSearch);
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') triggerSearch(); });
    if (searchBtn) searchBtn.addEventListener('click', triggerSearch);
  }

  // Combo Status Filter
  const selectStatusFilter = document.getElementById('select-status-filter');
  if (selectStatusFilter) {
    selectStatusFilter.addEventListener('change', (e) => {
      state.statusFilter = e.target.value;
      state.currentPage = 1;
      renderTicketsView();
    });
  }

  // Botão Voltar para Fila na página do ticket
  const btnBackToQueue = document.getElementById('btn-back-to-queue');
  if (btnBackToQueue) {
    btnBackToQueue.addEventListener('click', () => {
      switchView(state.currentUser && state.currentUser.role === 'Cliente' ? 'meus-chamados' : 'visao-geral');
    });
  }

  // Modais de Abrir Novo Chamado
  const btnsNovo = document.querySelectorAll('.btn-novo-chamado');
  btnsNovo.forEach(btn => {
    btn.addEventListener('click', () => {
      openModal('modal-novo-chamado');
      const reqInput = document.getElementById('modal-new-requester');
      if (reqInput && state.currentUser) reqInput.value = state.currentUser.name;
    });
  });

  // Upload local de foto de perfil
  const btnTriggerUpload = document.getElementById('btn-trigger-avatar-upload');
  const profileFileInput = document.getElementById('profile-file-input');
  const profileAvatarPreview = document.getElementById('profile-avatar-preview');
  const profileInputAvatar = document.getElementById('profile-input-avatar');

  if (btnTriggerUpload && profileFileInput) {
    btnTriggerUpload.addEventListener('click', () => profileFileInput.click());
    profileFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      // Converte para Base64 e atualiza preview instantaneamente
      const reader = new FileReader();
      reader.onload = (ev) => {
        const base64 = ev.target.result;
        if (profileAvatarPreview) profileAvatarPreview.src = base64;
        if (profileInputAvatar) profileInputAvatar.value = base64;
      };
      reader.readAsDataURL(file);
    });
  }

  // Fechar Modais (Botões .btn-close-modal)
  const btnsCloseModal = document.querySelectorAll('.btn-close-modal');
  btnsCloseModal.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('active'));
    });
  });

  // Form Criar Chamado
  const formNovoChamado = document.getElementById('form-novo-chamado');
  if (formNovoChamado) {
    formNovoChamado.addEventListener('submit', (e) => {
      e.preventDefault();
      handleCreateTicket(formNovoChamado);
    });
  }

  // Form Editar Chamado
  const formEditarChamado = document.getElementById('form-editar-chamado');
  if (formEditarChamado) {
    formEditarChamado.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSaveEditedTicket(formEditarChamado);
    });
  }

  // Sub-abas de Configurações
  const tabBtns = document.querySelectorAll('.settings-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('data-panel');
      tabBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.settings-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(panelId);
      if (panel) panel.classList.add('active');
    });
  });

  // Form Editar Perfil
  const formProfile = document.getElementById('form-profile');
  if (formProfile) {
    formProfile.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSaveProfile();
    });
  }

  // Form Alterar Senha
  const formPassword = document.getElementById('form-password');
  if (formPassword) {
    formPassword.addEventListener('submit', (e) => {
      e.preventDefault();
      handleChangePassword();
    });
  }

  // Form Sistema & Logo (Admin)
  const formSystemSettings = document.getElementById('form-system-settings');
  if (formSystemSettings) {
    formSystemSettings.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSaveSystemSettings();
    });
  }

  // Form Categoria (Admin)
  const formAddCat = document.getElementById('form-add-category');
  if (formAddCat) {
    formAddCat.addEventListener('submit', (e) => {
      e.preventDefault();
      handleAddCategory();
    });
  }

  // Form Status (Admin)
  const formAddStatus = document.getElementById('form-add-status');
  if (formAddStatus) {
    formAddStatus.addEventListener('submit', (e) => {
      e.preventDefault();
      handleAddStatus();
    });
  }

  // Form Informações de Ajuda (Admin)
  const formHelpInfo = document.getElementById('form-help-info');
  if (formHelpInfo) {
    formHelpInfo.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSaveHelpInfo();
    });
  }

  // Gestão de Usuários (Admin)
  const btnOpenModalUser = document.getElementById('btn-open-modal-user');
  if (btnOpenModalUser) {
    btnOpenModalUser.addEventListener('click', () => {
      document.getElementById('form-usuario').reset();
      document.getElementById('user-form-id').value = '';
      document.getElementById('modal-user-title').textContent = 'Cadastrar Novo Usuário';
      openModal('modal-usuario');
    });
  }

  const formUsuario = document.getElementById('form-usuario');
  if (formUsuario) {
    formUsuario.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSaveUser(formUsuario);
    });
  }

  // Excluir Todos os Chamados (Admin)
  const btnTriggerDeleteAll = document.getElementById('btn-trigger-delete-all');
  if (btnTriggerDeleteAll) {
    btnTriggerDeleteAll.addEventListener('click', () => {
      openModal('modal-excluir-todos');
    });
  }

  const formConfirmDeleteAll = document.getElementById('form-confirm-delete-all');
  if (formConfirmDeleteAll) {
    formConfirmDeleteAll.addEventListener('submit', (e) => {
      e.preventDefault();
      handleDeleteAllTicketsConfirm();
    });
  }
}

/**
 * Autenticação de Usuário
 */
function handleLogin(username, password) {
  const user = state.users.find(u => u.username === username && u.password === password);
  if (user) {
    state.currentUser = user;
    localStorage.setItem('nexus_session_user', JSON.stringify(user));
    document.getElementById('login-error').classList.add('hidden');
    showAppScreen();
    showToast(`Bem-vindo, ${user.name}!`);
  } else {
    const errorEl = document.getElementById('login-error');
    if (errorEl) errorEl.classList.remove('hidden');
  }
}

function handleLogout() {
  state.currentUser = null;
  localStorage.removeItem('nexus_session_user');
  showLoginScreen();
  showToast('Sessão encerrada com sucesso.');
}

/**
 * Atualiza Título, Subtítulo e Logo do Sistema na Interface
 */
function renderSystemIdentity() {
  const sys = state.systemSettings.system_info || { title: "Suporte Integrado", subtitle: "Operações Técnicas", logoUrl: "" };

  // Login Logo & Text
  const loginTitle = document.getElementById('login-title');
  const loginSubtitle = document.getElementById('login-subtitle');
  if (loginTitle) loginTitle.textContent = sys.title;
  if (loginSubtitle) loginSubtitle.textContent = sys.subtitle;

  // Sidebar Brand
  const brandTitle = document.getElementById('sidebar-brand-title');
  const brandSubtitle = document.getElementById('sidebar-brand-subtitle');
  const logoContainer = document.getElementById('sidebar-logo-container');

  if (brandTitle) brandTitle.textContent = sys.title;
  if (brandSubtitle) brandSubtitle.textContent = sys.subtitle;

  if (logoContainer) {
    if (sys.logoUrl && sys.logoUrl.trim() !== '') {
      logoContainer.innerHTML = `<img src="${escapeHtml(sys.logoUrl)}" alt="Logo" class="brand-logo-img"/>`;
    } else {
      logoContainer.innerHTML = `<span class="material-symbols-outlined">support_agent</span>`;
    }
  }

  // Preenche inputs em configurações
  const inputTitle = document.getElementById('input-system-title');
  const inputSubtitle = document.getElementById('input-system-subtitle');
  const inputLogo = document.getElementById('input-system-logo');
  if (inputTitle) inputTitle.value = sys.title;
  if (inputSubtitle) inputSubtitle.value = sys.subtitle;
  if (inputLogo) inputLogo.value = sys.logoUrl || '';
}

/**
 * Atualiza Card de Informações de Ajuda (?)
 */
function renderHelpInfo() {
  const help = state.systemSettings.help_info || { text: "Atendimento Técnico", email: "suporte@nexus.com", site: "https://nexus.com", phone: "(11) 4004-9000" };

  const elText = document.getElementById('help-content-text');
  const elEmail = document.getElementById('help-content-email');
  const elSite = document.getElementById('help-content-site');
  const elLink = document.getElementById('help-link-site');
  const elPhone = document.getElementById('help-content-phone');

  if (elText) elText.textContent = help.text || "Central de Ajuda";
  if (elEmail) elEmail.querySelector('span:last-child').textContent = help.email || 'Indisponível';
  if (elPhone) elPhone.querySelector('span:last-child').textContent = help.phone || 'Indisponível';

  if (elSite && elLink) {
    if (help.site) {
      elSite.classList.remove('hidden');
      elLink.href = help.site;
      elLink.textContent = help.site.replace(/^https?:\/\//, '');
    } else {
      elSite.classList.add('hidden');
    }
  }

  // Preenche inputs do painel de ajuda em configurações
  const inText = document.getElementById('input-help-text');
  const inEmail = document.getElementById('input-help-email');
  const inSite = document.getElementById('input-help-site');
  const inPhone = document.getElementById('input-help-phone');

  if (inText) inText.value = help.text || '';
  if (inEmail) inEmail.value = help.email || '';
  if (inSite) inSite.value = help.site || '';
  if (inPhone) inPhone.value = help.phone || '';
}

/**
 * Atualiza Nome, Foto Redonda e Cargo do Usuário em Toda a Aplicação
 */
function renderUserProfile() {
  if (!state.currentUser) return;
  const u = state.currentUser;

  // Topo Direito
  const topName = document.getElementById('top-user-name');
  const topRole = document.getElementById('top-user-role');
  const topAvatar = document.getElementById('top-user-avatar');
  if (topName) topName.textContent = u.name;
  if (topRole) topRole.textContent = u.role;
  if (topAvatar && u.avatar_url) topAvatar.src = u.avatar_url;

  // Sidebar Inferior
  const sideName = document.getElementById('sidebar-user-name');
  const sideRole = document.getElementById('sidebar-user-role');
  const sideAvatar = document.getElementById('sidebar-user-avatar');
  if (sideName) sideName.textContent = u.name;
  if (sideRole) sideRole.textContent = u.role;
  if (sideAvatar && u.avatar_url) sideAvatar.src = u.avatar_url;

  // "Meus Chamados" Subtítulo Dinâmico
  const myTicketsHeaderName = document.getElementById('dynamic-user-header-name');
  if (myTicketsHeaderName) myTicketsHeaderName.textContent = u.name;

  // Form Perfil em Configurações
  const profName = document.getElementById('profile-input-name');
  const profEmail = document.getElementById('profile-input-email');
  const profPhone = document.getElementById('profile-input-phone');
  const profAvatar = document.getElementById('profile-input-avatar');
  const profPreview = document.getElementById('profile-avatar-preview');

  if (profName) profName.value = u.name;
  if (profEmail) profEmail.value = u.email || '';
  if (profPhone) profPhone.value = u.phone || '';
  if (profAvatar) profAvatar.value = u.avatar_url || '';
  if (profPreview && u.avatar_url) profPreview.src = u.avatar_url;
}

/**
 * Aplica Permissões RBAC (Administrador, Técnico, Cliente)
 */
function applyRBACPermissions() {
  const role = state.currentUser ? state.currentUser.role : 'Cliente';

  const navVisaoGeral = document.getElementById('nav-visao-geral');
  const navRelatorios = document.getElementById('nav-relatorios');
  const searchContainer = document.getElementById('search-container');

  if (role === 'Cliente') {
    // Cliente acessa apenas "Meus Chamados" e "Configurações"
    if (navVisaoGeral) navVisaoGeral.classList.add('hidden');
    if (navRelatorios) navRelatorios.classList.add('hidden');
    state.currentView = 'meus-chamados';

    // Desabilita abas administrativas em configurações
    document.querySelectorAll('.settings-tab-btn.admin-only').forEach(btn => btn.classList.add('hidden'));
  } else if (role === 'Técnico') {
    // Técnico acessa todas as páginas, mas esconde abas administrativas em configurações
    if (navVisaoGeral) navVisaoGeral.classList.remove('hidden');
    if (navRelatorios) navRelatorios.classList.remove('hidden');

    document.querySelectorAll('.settings-tab-btn.admin-only').forEach(btn => btn.classList.add('hidden'));
  } else {
    // Administrador tem acesso completo
    if (navVisaoGeral) navVisaoGeral.classList.remove('hidden');
    if (navRelatorios) navRelatorios.classList.remove('hidden');

    document.querySelectorAll('.settings-tab-btn.admin-only').forEach(btn => btn.classList.remove('hidden'));
  }

  // Atualiza nav ativa na sidebar
  document.querySelectorAll('.sidebar-nav .nav-item').forEach(n => {
    if (n.getAttribute('data-view') === state.currentView) {
      n.classList.add('active');
    } else {
      n.classList.remove('active');
    }
  });

  // Visibilidade da caixa de pesquisa
  if (searchContainer) {
    if (state.currentView === 'visao-geral' || state.currentView === 'meus-chamados') {
      searchContainer.classList.remove('hidden');
    } else {
      searchContainer.classList.add('hidden');
    }
  }
}

/**
 * Alterna entre Visões
 */
function switchView(viewName) {
  state.currentView = viewName;
  applyRBACPermissions();

  document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));
  const targetSec = document.getElementById(`view-${viewName}`);
  if (targetSec) targetSec.classList.remove('hidden');

  renderView(viewName);
}

/**
 * Renderiza a Visão Selecionada
 */
function renderView(viewName) {
  if (viewName === 'visao-geral' || viewName === 'meus-chamados') {
    renderTicketsView();
  } else if (viewName === 'relatorios') {
    renderReportsView();
  } else if (viewName === 'configuracoes') {
    renderSettingsView();
  }
}

/**
 * Renderiza os Pills de Categorias
 */
function renderCategoryFilterPills() {
  const container = document.getElementById('filter-pills-container');
  const modalSelect = document.getElementById('modal-select-category');
  if (!container) return;

  container.innerHTML = `<button class="pill-btn active" data-category="Todos">Todos</button>`;
  if (modalSelect) modalSelect.innerHTML = '';

  state.categories.forEach(cat => {
    const pill = document.createElement('button');
    pill.className = 'pill-btn';
    pill.setAttribute('data-category', cat.code || cat.name);
    pill.textContent = cat.name;

    pill.addEventListener('click', () => {
      container.querySelectorAll('.pill-btn').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.categoryFilter = cat.code || cat.name;
      state.currentPage = 1;
      renderTicketsView();
    });

    container.appendChild(pill);

    if (modalSelect) {
      const opt = document.createElement('option');
      opt.value = cat.code || cat.name;
      opt.textContent = cat.name;
      modalSelect.appendChild(opt);
    }
  });
}

/**
 * Renderiza Opções de Status no Combo Filter e Modal de Edição
 */
function renderStatusComboOptions() {
  const combo = document.getElementById('select-status-filter');
  const editSelect = document.getElementById('edit-ticket-status');
  if (!combo) return;

  combo.innerHTML = `<option value="Todos">Todos os Status</option>`;
  if (editSelect) editSelect.innerHTML = '';

  state.statuses.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.name;
    opt.textContent = s.name;
    combo.appendChild(opt);

    if (editSelect) {
      const opt2 = document.createElement('option');
      opt2.value = s.name;
      opt2.textContent = s.name;
      editSelect.appendChild(opt2);
    }
  });
}

/**
 * Renderiza a Lista de Chamados (Visão Geral e Meus Chamados)
 */
function renderTicketsView() {
  const isMyTickets = (state.currentView === 'meus-chamados');
  const tbodyId = isMyTickets ? 'my-tickets-tbody' : 'tickets-tbody';
  const mobileId = isMyTickets ? 'my-tickets-mobile-list' : 'tickets-mobile-list';

  const tbody = document.getElementById(tbodyId);
  const mobileContainer = document.getElementById(mobileId);
  if (!tbody || !mobileContainer) return;

  tbody.innerHTML = '';
  mobileContainer.innerHTML = '';

  // Filtra Chamados
  let filtered = state.tickets.filter(t => {
    // Se for "Meus Chamados", filtra chamados do usuário logado
    if (isMyTickets && state.currentUser) {
      const isOwner = (t.requester_name === state.currentUser.name || t.requester_id === state.currentUser.id);
      const isAssigned = (t.assigned_to === state.currentUser.name);
      if (!isOwner && !isAssigned) return false;
    }

    // Filtro por Categoria
    if (state.categoryFilter !== 'Todos' && t.category !== state.categoryFilter && t.category_name !== state.categoryFilter) {
      return false;
    }

    // Filtro por Status
    if (state.statusFilter !== 'Todos' && t.status !== state.statusFilter) {
      return false;
    }

    // Filtro por Busca
    if (state.searchQuery) {
      const q = state.searchQuery;
      const matchSubject = t.subject.toLowerCase().includes(q);
      const matchRequester = t.requester_name.toLowerCase().includes(q);
      const matchId = t.id.toLowerCase().includes(q);
      if (!matchSubject && !matchRequester && !matchId) return false;
    }

    return true;
  });

  updateMetrics(filtered);

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--on-surface-variant);">Nenhum chamado encontrado.</td></tr>`;
    mobileContainer.innerHTML = `<div style="text-align: center; padding: 2rem; color: var(--on-surface-variant);">Nenhum chamado encontrado.</div>`;
    return;
  }

  filtered.forEach(ticket => {
    // Linha Tabela Desktop
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="ticket-id">${ticket.id}</td>
      <td>
        <div class="ticket-subject">${escapeHtml(ticket.subject)}</div>
        <div class="ticket-requester">Solicitado por: ${escapeHtml(ticket.requester_name)} | ${formatDate(ticket.created_at)}</div>
      </td>
      <td>
        <span class="badge-category ${ticket.category_class || 'cat-ti'}">
          ${escapeHtml(ticket.category_name || ticket.category)}
        </span>
      </td>
      <td>
        <div class="priority-indicator">
          <span class="dot ${ticket.priority_dot || 'dot-media'}"></span>
          <span>${escapeHtml(ticket.priority)}</span>
        </div>
      </td>
      <td>
        <span class="badge-status ${ticket.status_class || 'status-progresso'}">
          ${escapeHtml(ticket.status)}
        </span>
      </td>
      <td style="text-align: right;">
        <div class="table-actions">
          <button class="btn-icon-sm" title="Visualizar Detalhes" onclick="window.nexusShowDetails('${ticket.id}')">
            <span class="material-symbols-outlined" style="font-size: 18px;">visibility</span>
          </button>
          ${state.currentUser && state.currentUser.role !== 'Cliente' ? `
            <button class="btn-icon-sm" title="Editar Chamado" onclick="window.nexusEditTicket('${ticket.id}')">
              <span class="material-symbols-outlined" style="font-size: 18px;">edit</span>
            </button>
          ` : ''}
          ${state.currentUser && state.currentUser.role === 'Administrador' ? `
            <button class="btn-icon-sm danger" title="Excluir Chamado" onclick="window.nexusDeleteTicket('${ticket.id}')">
              <span class="material-symbols-outlined" style="font-size: 18px;">delete</span>
            </button>
          ` : ''}
        </div>
      </td>
    `;
    tbody.appendChild(tr);

    // Card Mobile
    const card = document.createElement('div');
    card.className = 'mobile-ticket-card';
    card.innerHTML = `
      <div class="mobile-ticket-header">
        <span class="ticket-id">${ticket.id}</span>
        <span class="badge-status ${ticket.status_class || 'status-progresso'}">${escapeHtml(ticket.status)}</span>
      </div>
      <div class="mobile-ticket-body">
        <h4>${escapeHtml(ticket.subject)}</h4>
        <div class="ticket-requester">Solicitado por: ${escapeHtml(ticket.requester_name)} | ${formatDate(ticket.created_at)}</div>
      </div>
      <div class="mobile-ticket-footer">
        <span class="badge-category ${ticket.category_class || 'cat-ti'}">${escapeHtml(ticket.category_name || ticket.category)}</span>
        <div class="table-actions" style="opacity: 1;">
          <button class="btn-icon-sm" title="Visualizar Detalhes" onclick="window.nexusShowDetails('${ticket.id}')">
            <span class="material-symbols-outlined" style="font-size: 18px;">visibility</span>
          </button>
          ${state.currentUser && state.currentUser.role !== 'Cliente' ? `
            <button class="btn-icon-sm" title="Editar Chamado" onclick="window.nexusEditTicket('${ticket.id}')">
              <span class="material-symbols-outlined" style="font-size: 18px;">edit</span>
            </button>
          ` : ''}
          ${state.currentUser && state.currentUser.role === 'Administrador' ? `
            <button class="btn-icon-sm danger" title="Excluir Chamado" onclick="window.nexusDeleteTicket('${ticket.id}')">
              <span class="material-symbols-outlined" style="font-size: 18px;">delete</span>
            </button>
          ` : ''}
        </div>
      </div>
    `;
    mobileContainer.appendChild(card);
  });
}

/**
 * Atualiza Cartões de Métricas
 */
function updateMetrics(list) {
  const totalAbertos = list.filter(t => t.status !== 'Concluído').length;
  const emAtendimento = list.filter(t => t.status === 'Em Progresso').length;
  const aguardando = list.filter(t => t.status === 'Pendente' || t.status === 'Validando').length;
  const concluidos = list.filter(t => t.status === 'Concluído').length;

  const abEl = document.getElementById('metric-abertos');
  const atEl = document.getElementById('metric-atendimento');
  const agEl = document.getElementById('metric-aguardando');
  const coEl = document.getElementById('metric-concluidos');

  if (abEl) abEl.textContent = totalAbertos;
  if (atEl) atEl.textContent = emAtendimento;
  if (agEl) agEl.textContent = aguardando;
  if (coEl) coEl.textContent = concluidos;
}

/**
 * Renderiza Visão de Relatórios
 */
function renderReportsView() {
  const total = state.tickets.length;
  const concluidos = state.tickets.filter(t => t.status === 'Concluído').length;
  const rate = total > 0 ? Math.round((concluidos / total) * 100) : 0;

  const rTotal = document.getElementById('report-total-tickets');
  const rRate = document.getElementById('report-resolution-rate');
  const rBars = document.getElementById('report-category-bars');

  if (rTotal) rTotal.textContent = total;
  if (rRate) rRate.textContent = `${rate}%`;

  if (rBars) {
    rBars.innerHTML = '';
    state.categories.forEach(cat => {
      const count = state.tickets.filter(t => t.category === (cat.code || cat.name) || t.category_name === cat.name).length;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;

      const bar = document.createElement('div');
      bar.innerHTML = `
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
          <span>${escapeHtml(cat.name)}</span>
          <span>${count} chamados (${pct}%)</span>
        </div>
        <div style="width: 100%; height: 8px; background-color: var(--border-subtle); border-radius: 4px; overflow: hidden;">
          <div style="width: ${pct}%; height: 100%; background-color: var(--secondary); border-radius: 4px;"></div>
        </div>
      `;
      rBars.appendChild(bar);
    });
  }
}

/**
 * Renderiza Painel de Configurações
 */
function renderSettingsView() {
  renderCategoriesList();
  renderStatusesList();
  renderUsersList();
}

/**
 * Criação de Novo Chamado
 */
async function handleCreateTicket(form) {
  const subjectVal = form.querySelector('[name="subject"]').value.trim();
  const categoryVal = form.querySelector('[name="category"]').value;
  const priorityVal = form.querySelector('[name="priority"]').value;
  const descriptionVal = form.querySelector('[name="description"]').value.trim();

  const catMeta = state.categories.find(c => (c.code || c.name) === categoryVal) || { name: categoryVal, class_name: 'cat-ti' };
  const ticketId = `#TK-${Math.floor(8000 + Math.random() * 1000)}`;

  const newTicket = {
    id: ticketId,
    subject: subjectVal,
    requester_id: state.currentUser ? state.currentUser.id : 'usr-anon',
    requester_name: state.currentUser ? state.currentUser.name : 'Usuário',
    category: categoryVal,
    category_name: catMeta.name,
    category_class: catMeta.class_name || 'cat-ti',
    priority: priorityVal,
    priority_dot: getPriorityDotClass(priorityVal),
    status: 'Em Progresso',
    status_class: 'status-progresso',
    description: descriptionVal,
    assigned_to: null,
    created_at: new Date().toISOString() // Data atual não editável
  };

  state.tickets.unshift(newTicket);
  await SupabaseDB.createTicket(newTicket);

  // Adiciona notificação de novo chamado
  addNotification({
    title: 'Novo Chamado Aberto',
    message: `${ticketId}: ${subjectVal} (${priorityVal})`,
    type: 'ticket',
    ticketId: ticketId
  });

  form.reset();
  closeModal('modal-novo-chamado');
  renderTicketsView();
  showToast(`Chamado ${ticketId} criado com sucesso!`);
}

/**
 * Edição de Chamado (Admin / Suporte)
 */
window.nexusEditTicket = function(ticketId) {
  const ticket = state.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  document.getElementById('edit-ticket-hidden-id').value = ticket.id;
  document.getElementById('edit-ticket-id').textContent = ticket.id;
  document.getElementById('edit-ticket-subject').value = ticket.subject;
  document.getElementById('edit-ticket-status').value = ticket.status;

  const prioSelect = document.getElementById('edit-ticket-priority');
  if (prioSelect) {
    prioSelect.value = ticket.priority;
    // Regra: Usuário de Suporte (Técnico) não pode alterar prioridade!
    if (state.currentUser && state.currentUser.role === 'Técnico') {
      prioSelect.disabled = true;
    } else {
      prioSelect.disabled = false;
    }
  }

  // Preenche caixa "Atribuído a" com APENAS usuários do cargo 'Técnico'
  const assignedSelect = document.getElementById('edit-ticket-assigned');
  if (assignedSelect) {
    assignedSelect.innerHTML = `<option value="">-- Não Atribuído --</option>`;
    const tecUsers = state.users.filter(u => u.role === 'Técnico');
    tecUsers.forEach(u => {
      const opt = document.createElement('option');
      opt.value = u.name;
      opt.textContent = `${u.name} (Técnico)`;
      if (ticket.assigned_to === u.name) opt.selected = true;
      assignedSelect.appendChild(opt);
    });
  }

  document.getElementById('edit-ticket-notes').value = ticket.resolution_notes || '';

  openModal('modal-editar-chamado');
};

async function handleSaveEditedTicket(form) {
  const id = document.getElementById('edit-ticket-hidden-id').value;
  const ticket = state.tickets.find(t => t.id === id);
  if (!ticket) return;

  const newStatus = document.getElementById('edit-ticket-status').value;
  const newAssigned = document.getElementById('edit-ticket-assigned').value;
  const newNotes = document.getElementById('edit-ticket-notes').value.trim();

  // Regra: Fechamento grava data atual não editável
  let closedAt = ticket.closed_at;
  if (newStatus === 'Concluído' && ticket.status !== 'Concluído') {
    closedAt = new Date().toISOString();
  }

  ticket.status = newStatus;
  ticket.status_class = getStatusClass(newStatus);

  if (state.currentUser && state.currentUser.role === 'Administrador') {
    const prioVal = document.getElementById('edit-ticket-priority').value;
    ticket.priority = prioVal;
    ticket.priority_dot = getPriorityDotClass(prioVal);
  }

  ticket.assigned_to = newAssigned || null;
  ticket.resolution_notes = newNotes;
  ticket.closed_at = closedAt;

  await SupabaseDB.updateTicket(id, ticket);

  // Notificação de atualização do chamado
  addNotification({
    title: 'Chamado Atualizado',
    message: `${id} agora está com status "${newStatus}"${newAssigned ? ` (Atribuído a ${newAssigned})` : ''}`,
    type: 'status',
    ticketId: id
  });

  closeModal('modal-editar-chamado');
  renderTicketsView();
  showToast(`Chamado ${id} atualizado com sucesso.`);
}

/**
 * Exibe a Página Dedicada do Ticket (#view-ticket-detail)
 */
window.nexusShowDetails = function(ticketId) {
  const ticket = state.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  // Preenche cabeçalho
  const elId = document.getElementById('detail-ticket-id');
  const elSubject = document.getElementById('detail-ticket-subject');
  if (elId) elId.textContent = '#' + ticket.id;
  if (elSubject) elSubject.textContent = ticket.subject || ticket.title || '';

  // Preenche descrição
  const elDesc = document.getElementById('detail-ticket-desc');
  if (elDesc) elDesc.textContent = ticket.description || 'Sem descrição adicional.';

  // Preenche resolução
  const elResBox = document.getElementById('detail-resolution-box');
  const elNotes = document.getElementById('detail-ticket-notes');
  if (ticket.resolution_notes) {
    if (elResBox) elResBox.classList.remove('hidden');
    if (elNotes) elNotes.textContent = ticket.resolution_notes;
  } else {
    if (elResBox) elResBox.classList.add('hidden');
  }

  // Preenche metadados da coluna lateral
  const elStatus = document.getElementById('detail-meta-status');
  if (elStatus) {
    elStatus.textContent = ticket.status || 'Pendente';
    elStatus.className = 'badge-status ' + (ticket.status_class || 'status-pendente');
  }

  const elRequester = document.getElementById('detail-meta-requester');
  if (elRequester) elRequester.textContent = ticket.requester || '-';

  const elCategory = document.getElementById('detail-meta-category');
  if (elCategory) {
    elCategory.textContent = ticket.category || '-';
    elCategory.className = 'badge-category ' + (ticket.category_class || '');
  }

  const elPriority = document.getElementById('detail-meta-priority');
  if (elPriority) elPriority.innerHTML = `<span class="dot ${ticket.priority_dot || 'dot-media'}"></span><span>${ticket.priority || 'Média'}</span>`;

  const elAssigned = document.getElementById('detail-meta-assigned');
  if (elAssigned) elAssigned.textContent = ticket.assigned_to || 'Nenhum';

  const elCreated = document.getElementById('detail-meta-created');
  if (elCreated) elCreated.textContent = formatDate(ticket.created_at);

  const elClosed = document.getElementById('detail-meta-closed');
  if (elClosed) elClosed.textContent = ticket.closed_at ? formatDate(ticket.closed_at) : '-';

  // Renderiza timeline
  const elTimeline = document.getElementById('detail-timeline-list');
  if (elTimeline) {
    const events = ticket.timeline || [];
    if (events.length === 0) {
      elTimeline.innerHTML = '<p style="font-size:0.85rem; color:var(--outline);">Nenhum histórico registrado.</p>';
    } else {
      elTimeline.innerHTML = events.map(ev => `
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <p class="timeline-event">${escapeHtml(ev.event || '')}</p>
            <span class="timeline-date">${formatDate(ev.date)}</span>
          </div>
        </div>
      `).join('');
    }
  }

  // Botões de ação no cabeçalho
  const elActions = document.getElementById('detail-header-actions');
  if (elActions && state.currentUser && state.currentUser.role !== 'Cliente') {
    elActions.innerHTML = `
      <button class="btn-primary" onclick="nexusEditTicket('${ticket.id}')">
        <span class="material-symbols-outlined">edit</span>
        <span>Editar Chamado</span>
      </button>
    `;
  }

  // Navega para a view de detalhe
  switchView('ticket-detail');
};


/**
 * Exclusão de Chamado Único (Admin)
 */
window.nexusDeleteTicket = async function(ticketId) {
  if (confirm(`Tem certeza que deseja excluir o chamado ${ticketId}?`)) {
    state.tickets = state.tickets.filter(t => t.id !== ticketId);
    await SupabaseDB.deleteTicket(ticketId);
    renderTicketsView();
    showToast(`Chamado ${ticketId} excluído.`);
  }
};

/**
 * Exclusão de Todos os Chamados (Admin)
 */
async function handleDeleteAllTicketsConfirm() {
  const userVal = document.getElementById('confirm-admin-user').value.trim();
  const passVal = document.getElementById('confirm-admin-pass').value.trim();

  if (state.currentUser && state.currentUser.role === 'Administrador' &&
      state.currentUser.username === userVal && state.currentUser.password === passVal) {
    
    state.tickets = [];
    await SupabaseDB.deleteAllTickets();
    closeModal('modal-excluir-todos');
    renderTicketsView();
    showToast('Todos os chamados foram excluídos com sucesso.');
  } else {
    alert('Credenciais de Administrador inválidas. Exclusão não permitida.');
  }
}

/**
 * Atualização do Perfil
 */
async function handleSaveProfile() {
  if (!state.currentUser) return;

  const nameVal = document.getElementById('profile-input-name').value.trim();
  const emailVal = document.getElementById('profile-input-email').value.trim();
  const phoneVal = document.getElementById('profile-input-phone').value.trim();
  const avatarVal = document.getElementById('profile-input-avatar').value.trim();

  state.currentUser.name = nameVal;
  state.currentUser.email = emailVal;
  state.currentUser.phone = phoneVal;
  if (avatarVal) state.currentUser.avatar_url = avatarVal;

  localStorage.setItem('nexus_session_user', JSON.stringify(state.currentUser));
  await SupabaseDB.updateUser(state.currentUser.id, state.currentUser);

  renderUserProfile();
  showToast('Perfil atualizado com sucesso!');
}

/**
 * Alteração de Senha
 */
async function handleChangePassword() {
  const p1 = document.getElementById('input-new-password').value;
  const p2 = document.getElementById('input-confirm-password').value;

  if (p1 !== p2) {
    showToast('As senhas não coincidem!');
    return;
  }

  state.currentUser.password = p1;
  localStorage.setItem('nexus_session_user', JSON.stringify(state.currentUser));
  await SupabaseDB.updateUser(state.currentUser.id, { password: p1 });

  document.getElementById('form-password').reset();
  showToast('Senha alterada com sucesso!');
}

/**
 * Salvar Configurações do Sistema & Logo
 */
async function handleSaveSystemSettings() {
  const titleVal = document.getElementById('input-system-title').value.trim();
  const subtitleVal = document.getElementById('input-system-subtitle').value.trim();
  const logoVal = document.getElementById('input-system-logo').value.trim();

  const newSys = { title: titleVal, subtitle: subtitleVal, logoUrl: logoVal };
  state.systemSettings.system_info = newSys;

  await SupabaseDB.setSystemSetting('system_info', newSys);
  renderSystemIdentity();
  showToast('Identidade visual do sistema atualizada!');
}

/**
 * Salvar Informações de Ajuda
 */
async function handleSaveHelpInfo() {
  const textVal = document.getElementById('input-help-text').value.trim();
  const emailVal = document.getElementById('input-help-email').value.trim();
  const siteVal = document.getElementById('input-help-site').value.trim();
  const phoneVal = document.getElementById('input-help-phone').value.trim();

  const newHelp = { text: textVal, email: emailVal, site: siteVal, phone: phoneVal };
  state.systemSettings.help_info = newHelp;

  await SupabaseDB.setSystemSetting('help_info', newHelp);
  renderHelpInfo();
  showToast('Informações de ajuda atualizadas!');
}

/**
 * Gestão de Categorias
 */
function renderCategoriesList() {
  const container = document.getElementById('categories-list-container');
  if (!container) return;

  container.innerHTML = '';
  state.categories.forEach(cat => {
    const item = document.createElement('div');
    item.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0.85rem; background-color: var(--border-subtle); border-radius: var(--radius-md); font-size: 0.875rem;';
    item.innerHTML = `
      <span>${escapeHtml(cat.name)}</span>
      <button class="btn-icon-sm danger" onclick="window.nexusDeleteCategory(${cat.id})">
        <span class="material-symbols-outlined" style="font-size: 18px;">delete</span>
      </button>
    `;
    container.appendChild(item);
  });
}

async function handleAddCategory() {
  const input = document.getElementById('input-cat-name');
  const val = input.value.trim();
  if (!val) return;

  const newCat = { name: val, code: val, class_name: 'cat-ti' };
  state.categories.push(newCat);
  await SupabaseDB.createCategory(newCat);

  input.value = '';
  renderCategoriesList();
  renderCategoryFilterPills();
  showToast(`Categoria "${val}" adicionada.`);
}

window.nexusDeleteCategory = async function(id) {
  state.categories = state.categories.filter(c => c.id !== id);
  await SupabaseDB.deleteCategory(id);
  renderCategoriesList();
  renderCategoryFilterPills();
  showToast('Categoria removida.');
};

/**
 * Gestão de Status
 */
function renderStatusesList() {
  const container = document.getElementById('statuses-list-container');
  if (!container) return;

  container.innerHTML = '';
  state.statuses.forEach(s => {
    const item = document.createElement('div');
    item.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0.85rem; background-color: var(--border-subtle); border-radius: var(--radius-md); font-size: 0.875rem;';
    item.innerHTML = `
      <span>${escapeHtml(s.name)}</span>
      <button class="btn-icon-sm danger" onclick="window.nexusDeleteStatus(${s.id})">
        <span class="material-symbols-outlined" style="font-size: 18px;">delete</span>
      </button>
    `;
    container.appendChild(item);
  });
}

async function handleAddStatus() {
  const input = document.getElementById('input-status-name');
  const val = input.value.trim();
  if (!val) return;

  const newStatus = { name: val, class_name: 'status-progresso' };
  state.statuses.push(newStatus);
  await SupabaseDB.createStatus(newStatus);

  input.value = '';
  renderStatusesList();
  renderStatusComboOptions();
  showToast(`Status "${val}" adicionado.`);
}

window.nexusDeleteStatus = async function(id) {
  state.statuses = state.statuses.filter(s => s.id !== id);
  await SupabaseDB.deleteStatus(id);
  renderStatusesList();
  renderStatusComboOptions();
  showToast('Status removido.');
};

/**
 * Gestão de Usuários (Admin)
 */
function renderUsersList() {
  const tbody = document.getElementById('users-tbody');
  if (!tbody) return;

  tbody.innerHTML = '';
  state.users.forEach(u => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${escapeHtml(u.name)}</strong></td>
      <td><code>${escapeHtml(u.username)}</code></td>
      <td><span class="badge-category cat-ti">${escapeHtml(u.role)}</span></td>
      <td>${escapeHtml(u.email || '-')}</td>
      <td>${escapeHtml(u.phone || '-')}</td>
      <td style="text-align: right;">
        <button class="btn-icon-sm" title="Editar Usuário" onclick="window.nexusEditUser('${u.id}')">
          <span class="material-symbols-outlined" style="font-size: 18px;">edit</span>
        </button>
        ${u.username !== 'admin' ? `
          <button class="btn-icon-sm danger" title="Excluir Usuário" onclick="window.nexusDeleteUser('${u.id}')">
            <span class="material-symbols-outlined" style="font-size: 18px;">delete</span>
          </button>
        ` : ''}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.nexusEditUser = function(userId) {
  const u = state.users.find(x => x.id === userId);
  if (!u) return;

  document.getElementById('user-form-id').value = u.id;
  document.getElementById('user-form-name').value = u.name;
  document.getElementById('user-form-username').value = u.username;
  document.getElementById('user-form-password').value = u.password;
  document.getElementById('user-form-email').value = u.email || '';
  document.getElementById('user-form-phone').value = u.phone || '';
  document.getElementById('user-form-role').value = u.role;

  document.getElementById('modal-user-title').textContent = 'Editar Usuário';
  openModal('modal-usuario');
};

async function handleSaveUser(form) {
  const id = document.getElementById('user-form-id').value;
  const nameVal = document.getElementById('user-form-name').value.trim();
  const userVal = document.getElementById('user-form-username').value.trim();
  const passVal = document.getElementById('user-form-password').value.trim();
  const emailVal = document.getElementById('user-form-email').value.trim();
  const phoneVal = document.getElementById('user-form-phone').value.trim();
  const roleVal = document.getElementById('user-form-role').value;

  if (id) {
    const existing = state.users.find(u => u.id === id);
    if (existing) {
      existing.name = nameVal;
      existing.username = userVal;
      existing.password = passVal;
      existing.email = emailVal;
      existing.phone = phoneVal;
      existing.role = roleVal;

      await SupabaseDB.updateUser(id, existing);
    }
  } else {
    const newId = `usr-${Date.now()}`;
    const newUser = {
      id: newId,
      username: userVal,
      password: passVal,
      name: nameVal,
      email: emailVal,
      phone: phoneVal,
      role: roleVal,
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    };
    state.users.push(newUser);
    await SupabaseDB.createUser(newUser);
  }

  closeModal('modal-usuario');
  renderUsersList();
  showToast('Usuário salvo com sucesso.');
}

window.nexusDeleteUser = async function(userId) {
  if (confirm('Tem certeza que deseja excluir este usuário?')) {
    state.users = state.users.filter(u => u.id !== userId);
    await SupabaseDB.deleteUser(userId);
    renderUsersList();
    showToast('Usuário excluído.');
  }
};

/**
 * Utilitários de UI
 */
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
}

function activateSettingsTab(tabId, panelId) {
  document.querySelectorAll('.settings-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.settings-panel').forEach(p => p.classList.remove('active'));

  const tab = document.getElementById(tabId);
  const panel = document.getElementById(panelId);
  if (tab) tab.classList.add('active');
  if (panel) panel.classList.add('active');
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `
    <span class="material-symbols-outlined" style="color: #10b981;">check_circle</span>
    <span>${escapeHtml(msg)}</span>
  `;
  container.appendChild(t);

  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transition = 'opacity 0.3s ease';
    setTimeout(() => t.remove(), 300);
  }, 3500);
}

function formatDate(isoStr) {
  if (!isoStr) return '-';
  try {
    const d = new Date(isoStr);
    return d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return isoStr;
  }
}

function getPriorityDotClass(prio) {
  if (prio === 'Crítica') return 'dot-critica';
  if (prio === 'Alta') return 'dot-alta';
  if (prio === 'Média') return 'dot-media';
  return 'dot-baixa';
}

function getStatusClass(st) {
  if (st === 'Em Progresso') return 'status-progresso';
  if (st === 'Concluído') return 'status-concluido';
  if (st === 'Validando') return 'status-validando';
  return 'status-pendente';
}

/**
 * Sistema de Notificações
 */
function loadStoredNotifications() {
  try {
    const saved = localStorage.getItem('nexus_notifications');
    if (saved) {
      state.notifications = JSON.parse(saved);
    } else {
      // Notificações iniciais demonstrativas
      state.notifications = [
        {
          id: 'notif-1',
          title: 'Sistema de Notificações Ativo',
          message: 'Você receberá avisos sobre abertura e atualização de chamados aqui.',
          type: 'alert',
          time: new Date().toISOString(),
          read: false
        },
        {
          id: 'notif-2',
          title: 'Suporte Técnico Operacional',
          message: 'Central conectada ao banco de dados Supabase.',
          type: 'status',
          time: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          read: false
        }
      ];
      saveNotifications();
    }
  } catch (e) {
    state.notifications = [];
  }
  renderNotifications();
}

function saveNotifications() {
  try {
    localStorage.setItem('nexus_notifications', JSON.stringify(state.notifications));
  } catch (e) {
    console.warn('Erro ao salvar notificações no localStorage', e);
  }
}

function addNotification({ title, message, type = 'ticket', ticketId = null }) {
  const notif = {
    id: 'notif-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    title,
    message,
    type,
    ticketId,
    time: new Date().toISOString(),
    read: false
  };

  state.notifications.unshift(notif);
  if (state.notifications.length > 30) state.notifications.pop();
  saveNotifications();
  renderNotifications();
}

function markAllNotificationsAsRead() {
  state.notifications.forEach(n => n.read = true);
  saveNotifications();
  renderNotifications();
  showToast('Todas as notificações foram marcadas como lidas.');
}

function clearAllNotifications() {
  state.notifications = [];
  saveNotifications();
  renderNotifications();
  showToast('Histórico de notificações limpo.');
}

window.nexusHandleNotifClick = function(id, ticketId) {
  const notif = state.notifications.find(n => n.id === id);
  if (notif) {
    notif.read = true;
    saveNotifications();
    renderNotifications();
  }

  const notifDropdown = document.getElementById('notifications-dropdown');
  if (notifDropdown) notifDropdown.classList.remove('active');

  if (ticketId) {
    nexusEditTicket(ticketId);
  }
};

function renderNotifications() {
  const badge = document.getElementById('notification-badge');
  const listEl = document.getElementById('notifications-list');
  const unreadCount = state.notifications.filter(n => !n.read).length;

  if (badge) {
    if (unreadCount > 0) {
      badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  if (!listEl) return;

  if (state.notifications.length === 0) {
    listEl.innerHTML = `
      <div class="notifications-empty">
        <span class="material-symbols-outlined" style="font-size: 28px; color: var(--outline);">notifications_off</span>
        <span>Nenhuma notificação no momento</span>
      </div>
    `;
    return;
  }

  listEl.innerHTML = state.notifications.map(n => {
    const icon = n.type === 'status' ? 'sync' : (n.type === 'alert' ? 'notifications_active' : 'confirmation_number');
    const typeClass = n.type || 'ticket';
    return `
      <div class="notification-item ${n.read ? '' : 'unread'}" onclick="window.nexusHandleNotifClick('${n.id}', ${n.ticketId ? `'${n.ticketId}'` : 'null'})">
        <div class="notif-icon-box ${typeClass}">
          <span class="material-symbols-outlined" style="font-size: 16px;">${icon}</span>
        </div>
        <div class="notif-body">
          <div class="notif-title">${escapeHtml(n.title)}</div>
          <div class="notif-msg">${escapeHtml(n.message)}</div>
          <div class="notif-time">${formatDate(n.time)}</div>
        </div>
      </div>
    `;
  }).join('');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m]));
}

})(); // fim IIFE


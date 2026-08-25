(function () {
// Configuração Dinâmica: Suporta injeção de variáveis em runtime via window.__ENV__ ou localStorage
const runtimeEnv = (typeof window !== 'undefined' && window.__ENV__) || {};
let storedConfig = null;
try {
  const item = localStorage.getItem('NEXUS_SUPABASE_CONFIG');
  if (item) storedConfig = JSON.parse(item);
} catch (e) {
  // Silent catch
}

const SUPABASE_URL = (storedConfig && storedConfig.url) || runtimeEnv.SUPABASE_URL || "https://cwgzwzlntaevpjtcrdgy.supabase.co";
const SUPABASE_KEY = (storedConfig && storedConfig.key) || runtimeEnv.SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3Z3p3emxudGFldnBqdGNyZGd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY2MjM5NzcsImV4cCI6MjEwMjE5OTk3N30.2RSnZdPUFyb5lHhjQLGuEdAo2EjEN2_OswvSQzVkdI8";

const headers = {
  "apikey": SUPABASE_KEY,
  "Authorization": `Bearer ${SUPABASE_KEY}`,
  "Content-Type": "application/json",
  "Prefer": "return=representation"
};

window.SupabaseDB = {
  /**
   * Métodos para a Tabela de Usuários (users_app)
   */
  async getUsers() {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/users_app?select=*`, { headers });
      if (!res.ok) throw new Error("Erro ao buscar usuários");
      return await res.json();
    } catch (e) {
      console.warn("Supabase getUsers fallback:", e);
      return null;
    }
  },

  async createUser(userData) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/users_app`, {
        method: "POST",
        headers,
        body: JSON.stringify(userData)
      });
      if (!res.ok) throw new Error("Erro ao criar usuário");
      return await res.json();
    } catch (e) {
      console.error(e);
      return null;
    }
  },

  async updateUser(id, updateData) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/users_app?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(updateData)
      });
      if (!res.ok) throw new Error("Erro ao atualizar usuário");
      return await res.json();
    } catch (e) {
      console.error(e);
      return null;
    }
  },

  async deleteUser(id) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/users_app?id=eq.${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers
      });
      return res.ok;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  /**
   * Métodos para a Tabela de Categorias (categories)
   */
  async getCategories() {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/categories?select=*&order=id.asc`, { headers });
      if (!res.ok) throw new Error("Erro ao buscar categorias");
      return await res.json();
    } catch (e) {
      console.warn("Supabase getCategories fallback:", e);
      return null;
    }
  },

  async createCategory(catData) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/categories`, {
        method: "POST",
        headers,
        body: JSON.stringify(catData)
      });
      return await res.json();
    } catch (e) {
      console.error(e);
      return null;
    }
  },

  async deleteCategory(id) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/categories?id=eq.${id}`, {
        method: "DELETE",
        headers
      });
      return res.ok;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  /**
   * Métodos para a Tabela de Status (statuses)
   */
  async getStatuses() {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/statuses?select=*&order=id.asc`, { headers });
      if (!res.ok) throw new Error("Erro ao buscar status");
      return await res.json();
    } catch (e) {
      console.warn("Supabase getStatuses fallback:", e);
      return null;
    }
  },

  async createStatus(statusData) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/statuses`, {
        method: "POST",
        headers,
        body: JSON.stringify(statusData)
      });
      return await res.json();
    } catch (e) {
      console.error(e);
      return null;
    }
  },

  async deleteStatus(id) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/statuses?id=eq.${id}`, {
        method: "DELETE",
        headers
      });
      return res.ok;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  /**
   * Métodos para a Tabela de Chamados (tickets)
   */
  async getTickets() {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/tickets?select=*&order=created_at.desc`, { headers });
      if (!res.ok) throw new Error("Erro ao buscar chamados");
      return await res.json();
    } catch (e) {
      console.warn("Supabase getTickets fallback:", e);
      return null;
    }
  },

  async createTicket(ticketData) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/tickets`, {
        method: "POST",
        headers,
        body: JSON.stringify(ticketData)
      });
      return await res.json();
    } catch (e) {
      console.error(e);
      return null;
    }
  },

  async updateTicket(id, updateData) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/tickets?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(updateData)
      });
      return await res.json();
    } catch (e) {
      console.error(e);
      return null;
    }
  },

  async deleteTicket(id) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/tickets?id=eq.${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers
      });
      return res.ok;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  async deleteAllTickets() {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/tickets?id=neq.dummy_never_matches`, {
        method: "DELETE",
        headers
      });
      return res.ok;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  /**
   * Métodos para Configurações Globais (system_settings)
   */
  async getSystemSettings() {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/system_settings?select=*`, { headers });
      if (!res.ok) throw new Error("Erro ao buscar configurações");
      const list = await res.json();
      const settings = {};
      list.forEach(item => {
        settings[item.key] = item.value;
      });
      return settings;
    } catch (e) {
      console.warn("Supabase getSystemSettings fallback:", e);
      return null;
    }
  },

  async setSystemSetting(key, value) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/system_settings`, {
        method: "POST",
        headers: {
          ...headers,
          "Prefer": "resolution=merge-duplicates"
        },
        body: JSON.stringify({ key, value })
      });
      return res.ok;
    } catch (e) {
      console.error(e);
      return false;
    }
  }
};
})();

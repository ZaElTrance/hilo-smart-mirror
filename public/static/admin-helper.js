/**
 * Admin Pages Helper - Hilo Smart Mirror
 * Génère le HTML commun pour toutes les pages admin
 */

// Fonction pour générer le header admin
function getAdminHeader() {
  return `
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>
  `;
}

// Fonction pour générer la sidebar
function getAdminSidebar(activePage) {
  const pages = [
    { id: 'dashboard', icon: 'home', label: 'Vue d\'ensemble', url: '/admin/dashboard' },
    { id: 'roi', icon: 'dollar-sign', label: 'ROI & Revenus', url: '/admin/roi' },
    { id: 'analytics', icon: 'chart-line', label: 'Analytics Clients', url: '/admin/analytics' },
    { id: 'services', icon: 'concierge-bell', label: 'Services Populaires', url: '/admin/services' },
    { id: 'satisfaction', icon: 'star', label: 'Satisfaction Client', url: '/admin/satisfaction' },
    { id: 'predictions', icon: 'brain', label: 'Prédictions & ML', url: '/admin/predictions' },
    { id: 'mirrors', icon: 'tablet-alt', label: 'Statut Miroirs', url: '/admin/mirrors' },
    { id: 'users', icon: 'users', label: 'Utilisateurs', url: '/admin/users' },
    { id: 'settings', icon: 'cog', label: 'Paramètres', url: '/admin/settings' }
  ];

  let html = '<nav class="sidebar"><ul class="sidebar-nav">';
  
  pages.forEach(page => {
    const activeClass = page.id === activePage ? ' class="active"' : '';
    html += `
      <li>
          <a href="${page.url}"${activeClass}>
              <i class="fas fa-${page.icon}"></i>
              <span>${page.label}</span>
          </a>
      </li>
    `;
  });
  
  html += '</ul></nav>';
  return html;
}

// Fonction pour générer les scripts communs
function getAdminScripts() {
  return `
    <script src="/static/dashboard.js"></script>
    <script>
    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }
    
    function loadUserInfo() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return;
        }
        const user = JSON.parse(currentUser);
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }
    
    document.addEventListener('DOMContentLoaded', loadUserInfo);
    </script>
  `;
}

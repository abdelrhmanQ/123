// Profile System - Fixed
class ProfileSystem {
    constructor() {
        this.currentUser = null;
        this.currentTab = 'overview';
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.bindEvents();
        this.loadUserData();
        this.initializeParticles();
    }

    checkAuthentication() {
        const user = localStorage.getItem('currentUser');
        if (!user) {
            window.location.href = 'login.html';
            return;
        }
        
        this.currentUser = JSON.parse(user);
    }

        bindEvents() {
const userName = document.getElementById('userName');
if (userName) {
    userName.style.cursor = 'default';
    userName.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
    });
}

        // Tab navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = item.getAttribute('data-tab') || item.getAttribute('href')?.replace('#', '');
                if (tabName) {
                    this.switchTab(tabName);
                }
            });
        });

        // Initialize first tab
        this.switchTab('overview');
    }

    switchTab(tabName) {
        // Update active tab in sidebar
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`) || 
                         document.querySelector(`[href="#${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        // Update active content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const activeContent = document.getElementById(tabName);
        if (activeContent) {
            activeContent.classList.add('active');
        }

        this.currentTab = tabName;
        
        // Load tab-specific data
        this.loadTabData(tabName);
    }

    loadUserData() {
        if (!this.currentUser) return;

        // Update user information
        const userName = document.getElementById('userName');
        const userEmail = document.getElementById('userEmail');
        const settingsName = document.getElementById('settingsName');
        const settingsEmail = document.getElementById('settingsEmail');

        if (userName) userName.textContent = this.currentUser.name;
        if (userEmail) userEmail.textContent = this.currentUser.email;
        if (settingsName) settingsName.value = this.currentUser.name;
        if (settingsEmail) settingsEmail.value = this.currentUser.email;

        // Update user avatar
        this.updateUserAvatar();

        // Calculate and display stats
        this.updateUserStats();
        // Prevent any accidental logout when clicking on name
const userNameElement = document.getElementById('userName');
if (userNameElement) {
    userNameElement.style.cursor = 'default';
    userNameElement.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
    });
}
    }

    updateUserAvatar() {
        const userAvatar = document.getElementById('userAvatar');
        if (userAvatar && this.currentUser.avatar) {
            userAvatar.src = this.currentUser.avatar;
        }
    }

    updateUserStats() {
        const purchases = this.currentUser.purchases || [];
        
        const totalSpent = purchases.reduce((sum, purchase) => sum + purchase.amount, 0);
        const activeProjects = purchases.filter(p => p.status === 'in progress').length;
        const completedProjects = purchases.filter(p => p.status === 'completed').length;
        const pendingProjects = purchases.filter(p => p.status === 'pending').length;
        const successRate = completedProjects > 0 ? Math.round((completedProjects / purchases.length) * 100) : 0;

        // Update sidebar stats
        const totalSpentEl = document.getElementById('totalSpent');
        const activeProjectsEl = document.getElementById('activeProjects');
        const projectsCountEl = document.getElementById('projectsCount');

        if (totalSpentEl) totalSpentEl.textContent = `$${totalSpent}`;
        if (activeProjectsEl) activeProjectsEl.textContent = activeProjects;
        if (projectsCountEl) projectsCountEl.textContent = purchases.length;

        // Update overview stats
        const completedProjectsEl = document.getElementById('completedProjects');
        const inProgressProjectsEl = document.getElementById('inProgressProjects');
        const pendingProjectsEl = document.getElementById('pendingProjects');
        const successRateEl = document.getElementById('successRate');

        if (completedProjectsEl) completedProjectsEl.textContent = completedProjects;
        if (inProgressProjectsEl) inProgressProjectsEl.textContent = activeProjects;
        if (pendingProjectsEl) pendingProjectsEl.textContent = pendingProjects;
        if (successRateEl) successRateEl.textContent = `${successRate}%`;
    }

    loadTabData(tabName) {
        switch (tabName) {
            case 'overview':
                this.loadOverviewData();
                break;
            case 'projects':
                this.loadProjectsData();
                break;
            case 'billing':
                this.loadBillingData();
                break;
            case 'settings':
                this.loadSettingsData();
                break;
            case 'support':
                this.loadSupportData();
                break;
        }
    }

    loadOverviewData() {
        const purchases = this.currentUser.purchases || [];
        const recentProjects = purchases.slice(0, 3);
        
        const projectsList = document.getElementById('recentProjectsList');
        if (!projectsList) return;

        if (recentProjects.length === 0) {
            projectsList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-briefcase"></i>
                    <h3>No Projects Yet</h3>
                    <p>Your recent projects will appear here</p>
                </div>
            `;
            return;
        }

        projectsList.innerHTML = recentProjects.map(project => `
            <div class="project-item">
                <div class="project-info">
                    <h4>${project.service}</h4>
                    <p>Started on ${new Date(project.date).toLocaleDateString()}</p>
                </div>
                <div class="project-status status-${project.status.replace(' ', '-')}">
                    ${project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </div>
            </div>
        `).join('');
    }

    loadProjectsData() {
        const purchases = this.currentUser.purchases || [];
        const projectsGrid = document.getElementById('projectsGrid');
        if (!projectsGrid) return;

        if (purchases.length === 0) {
            projectsGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-briefcase"></i>
                    <h3>No Projects Yet</h3>
                    <p>Your projects will appear here once you start working with us</p>
                </div>
            `;
            return;
        }

        projectsGrid.innerHTML = purchases.map(project => `
            <div class="project-card">
                <div class="project-card-header">
                    <h3>${project.service}</h3>
                    <div class="project-status status-${project.status.replace(' ', '-')}">
                        ${project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </div>
                </div>
                <p>Professional ${project.service.toLowerCase()} service with premium features and dedicated support.</p>
                <div class="project-meta">
                    <div class="project-price">$${project.amount}</div>
                    <div class="project-date">${new Date(project.date).toLocaleDateString()}</div>
                </div>
            </div>
        `).join('');
    }

    loadBillingData() {
        const purchases = this.currentUser.purchases || [];
        const billingHistory = document.getElementById('billingHistory');
        if (!billingHistory) return;

        if (purchases.length === 0) {
            billingHistory.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-receipt"></i>
                    <h3>No Billing History</h3>
                    <p>Your billing history will appear here</p>
                </div>
            `;
            return;
        }

        billingHistory.innerHTML = purchases.map(project => `
            <div class="billing-item">
                <div class="billing-info">
                    <h4>${project.service}</h4>
                    <p>${new Date(project.date).toLocaleDateString()}</p>
                </div>
                <div class="billing-amount">$${project.amount}</div>
            </div>
        `).join('');
    }

    loadSettingsData() {
        // Settings are already populated in loadUserData
        console.log('Settings tab loaded');
    }

    loadSupportData() {
        // Support content is static in HTML
        console.log('Support tab loaded');
    }

logout() {
    // Remove user data
    localStorage.removeItem('currentUser');
    
    // Redirect to login page
    window.location.href = 'login.html';
}

bindEvents() {
    // Logout button - FIXED
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });
    }

    // باقي الكود...
}

    initializeParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 60, density: { enable: true, value_area: 800 } },
                    color: { value: "#4361ee" },
                    shape: { type: "circle" },
                    opacity: { value: 0.3, random: true },
                    size: { value: 3, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#4361ee",
                        opacity: 0.2,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 1,
                        direction: "none",
                        random: true,
                        straight: false,
                        out_mode: "out",
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: { enable: true, mode: "repulse" },
                        onclick: { enable: true, mode: "push" },
                        resize: true
                    }
                }
            });
        }
    }
}

// Initialize profile system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create demo user data if none exists
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        const demoUser = {
            id: 1,
            name: 'John Doe',
            email: 'demo@demo.com',
            avatar: 'https://i.ibb.co/Z1LxxtpX/logooo.png',
            joinDate: new Date().toISOString(),
            purchases: [
                {
                    id: 1,
                    service: 'Web Design',
                    amount: 299,
                    date: '2024-01-15',
                    status: 'completed'
                },
                {
                    id: 2,
                    service: 'Development',
                    amount: 499,
                    date: '2024-02-01',
                    status: 'in progress'
                },
                {
                    id: 3,
                    service: 'Branding',
                    amount: 199,
                    date: '2024-02-10',
                    status: 'pending'
                }
            ]
        };
        localStorage.setItem('currentUser', JSON.stringify(demoUser));
    }

    window.profileSystem = new ProfileSystem();
});
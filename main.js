// Main JavaScript File
class MainApp {
    constructor() {
        this.init();
    }

    init() {
        this.updateNavigation();
        this.bindGlobalEvents();
        this.initializeComponents();
    }

    updateNavigation() {
        const currentUser = localStorage.getItem('currentUser');
        const loginBtn = document.getElementById('loginBtn');
        const profileLink = document.getElementById('profileLink');
        
        if (currentUser && loginBtn && profileLink) {
            const user = JSON.parse(currentUser);
            profileLink.href = 'profile.html';
            loginBtn.innerHTML = `<i class="fas fa-user"></i> ${user.name.split(' ')[0]}`;
            
            // Update click behavior
            const newLoginBtn = loginBtn.cloneNode(true);
            loginBtn.parentNode.replaceChild(newLoginBtn, loginBtn);
            
            newLoginBtn.onclick = (e) => {
                e.preventDefault();
                window.location.href = 'profile.html';
            };
        }
    }

    bindGlobalEvents() {
        // Global click handlers
        document.addEventListener('click', (e) => {
            // Handle start project button
            if (e.target.closest('#startProject')) {
                e.preventDefault();
                this.scrollToContact();
            }
            
            // Handle view portfolio button
            if (e.target.closest('#viewPortfolio')) {
                e.preventDefault();
                this.scrollToServices();
            }
        });
    }

    initializeComponents() {
        // Initialize any global components here
        console.log('Double A - Main App Initialized');
    }

    scrollToContact() {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    scrollToServices() {
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Initialize main app
document.addEventListener('DOMContentLoaded', () => {
    window.mainApp = new MainApp();
});
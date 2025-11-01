// Responsive Navigation and Mobile Optimization
class ResponsiveManager {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.init();
    }

    init() {
        this.bindMobileEvents();
        this.optimizeTouchEvents();
        this.handleViewportChanges();
    }

    bindMobileEvents() {
        // Hamburger menu toggle
        if (this.hamburger && this.navMenu) {
            this.hamburger.addEventListener('click', () => {
                this.hamburger.classList.toggle('active');
                this.navMenu.classList.toggle('active');
                
                // Prevent body scroll when menu is open
                document.body.style.overflow = 
                    this.navMenu.classList.contains('active') ? 'hidden' : '';
            });

            // Close menu when clicking on links
            this.navMenu.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    this.hamburger.classList.remove('active');
                    this.navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
        }

        document.addEventListener('click', (e) => {
            if (this.navMenu.classList.contains('active') &&
                !this.navMenu.contains(e.target) &&
                !this.hamburger.contains(e.target)) {
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    optimizeTouchEvents() {
        if ('ontouchstart' in window) {
            document.documentElement.classList.add('touch-device');
            
            this.improveTouchTargets();
            
            let lastTouchEnd = 0;
            document.addEventListener('touchend', (e) => {
                const now = Date.now();
                if (now - lastTouchEnd <= 300) {
                    e.preventDefault();
                }
                lastTouchEnd = now;
            }, false);
        }
    }

    improveTouchTargets() {
        // Ensure minimum touch target size
        const touchElements = document.querySelectorAll('button, .nav-link, .card');
        touchElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.width < 44 || rect.height < 44) {
                el.style.minHeight = '44px';
                el.style.minWidth = '44px';
                el.style.padding = '12px';
            }
        });
    }

    handleViewportChanges() {
        // Handle orientation changes
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.fixViewportHeight();
            }, 300);
        });

        // Fix viewport height for mobile
        this.fixViewportHeight();
        window.addEventListener('resize', this.debounce(() => {
            this.fixViewportHeight();
        }, 250));
    }

    fixViewportHeight() {
        // Set custom property for viewport height
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Method to check if device is mobile
    isMobile() {
        return window.innerWidth <= 768;
    }

    // Method to check if device is tablet
    isTablet() {
        return window.innerWidth > 768 && window.innerWidth <= 1024;
    }

    // Method to check if device is desktop
    isDesktop() {
        return window.innerWidth > 1024;
    }
}

// Initialize responsive manager
document.addEventListener('DOMContentLoaded', () => {
    window.responsiveManager = new ResponsiveManager();
    // Update profile link based on login status
function updateProfileLink() {
    const currentUser = localStorage.getItem('currentUser');
    const profileLink = document.getElementById('profileLink');
    const loginBtn = document.getElementById('loginBtn');
    
    if (currentUser && profileLink && loginBtn) {
        const user = JSON.parse(currentUser);
        profileLink.href = 'profile.html';
        loginBtn.innerHTML = `<i class="fas fa-user"></i> ${user.name}`;
        
        // Remove any existing click events and add new one
        loginBtn.replaceWith(loginBtn.cloneNode(true));
        const newLoginBtn = document.getElementById('loginBtn');
        newLoginBtn.onclick = (e) => {
            e.preventDefault();
            window.location.href = 'profile.html';
        };
    }
}

// Call this function when page loads
document.addEventListener('DOMContentLoaded', function() {
    updateProfileLink();
    
    // Also update when login state might change
    setInterval(updateProfileLink, 1000);
});
});
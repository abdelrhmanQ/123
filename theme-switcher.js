// Theme Switcher Functionality - Enhanced
class ThemeSwitcher {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.setTheme(this.currentTheme);
        this.bindEvents();
    }

    bindEvents() {
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Add smooth transition
        this.themeToggle.addEventListener('click', () => {
            this.animateToggle();
        });

        // Listen for system theme changes
        this.watchSystemTheme();
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateToggleIcon(theme);
        this.applySmoothTransition();
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(this.currentTheme);
    }

    animateToggle() {
        this.themeToggle.style.transform = 'rotate(180deg) scale(0.8)';
        setTimeout(() => {
            this.themeToggle.style.transform = 'rotate(0deg) scale(1)';
        }, 300);
    }

    updateToggleIcon(theme) {
        const icon = this.themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
            icon.style.color = '#ffd700';
            this.themeToggle.title = 'Switch to Light Mode';
        } else {
            icon.className = 'fas fa-moon';
            icon.style.color = '';
            this.themeToggle.title = 'Switch to Dark Mode';
        }
    }

    applySmoothTransition() {
        document.documentElement.style.transition = 'all 0.3s ease-in-out';
        setTimeout(() => {
            document.documentElement.style.transition = '';
        }, 300);
    }

    watchSystemTheme() {
        // Check if user prefers dark mode
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
        
        // Set initial theme based on system preference if no theme is saved
        if (!localStorage.getItem('theme') && prefersDark.matches) {
            this.setTheme('dark');
        }

        // Listen for system theme changes
        prefersDark.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
}

// Initialize theme switcher when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeSwitcher();
});
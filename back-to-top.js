// Back to Top Functionality
class BackToTop {
    constructor() {
        this.button = document.getElementById('backToTop');
        this.scrollThreshold = 300;
        this.init();
    }

    init() {
        if (!this.button) return;

        this.toggleVisibility();
        this.bindEvents();
    }

    bindEvents() {
        // Scroll event
        window.addEventListener('scroll', () => {
            this.toggleVisibility();
        });

        // Click event
        this.button.addEventListener('click', (e) => {
            e.preventDefault();
            this.scrollToTop();
        });
    }

    toggleVisibility() {
        const scrollY = window.pageYOffset;
        
        if (scrollY > this.scrollThreshold) {
            this.button.classList.add('visible');
        } else {
            this.button.classList.remove('visible');
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Initialize back to top
document.addEventListener('DOMContentLoaded', () => {
    new BackToTop();
});
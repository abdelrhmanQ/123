// Preloader and Loading Animations
class Preloader {
    constructor() {
        this.preloader = document.getElementById('preloader');
        this.minimumDisplayTime = 2000; // Minimum 2 seconds
        this.startTime = Date.now();
        this.init();
    }

    init() {
        this.hidePreloader();
        this.initializeLoadingStates();
    }

    hidePreloader() {
        window.addEventListener('load', () => {
            const elapsedTime = Date.now() - this.startTime;
            const remainingTime = Math.max(0, this.minimumDisplayTime - elapsedTime);

            setTimeout(() => {
                this.animateOut();
            }, remainingTime);
        });

        // Fallback: hide preloader after 5 seconds max
        setTimeout(() => {
            if (this.preloader && this.preloader.style.opacity !== '0') {
                this.animateOut();
            }
        }, 5000);
    }

    animateOut() {
        if (!this.preloader) return;

        this.preloader.style.opacity = '0';
        this.preloader.style.transition = 'opacity 0.5s ease';

        setTimeout(() => {
            if (this.preloader && this.preloader.parentNode) {
                this.preloader.parentNode.removeChild(this.preloader);
            }
            
            // Trigger custom event when preloader is removed
            document.dispatchEvent(new CustomEvent('preloaderComplete'));
        }, 500);
    }

    initializeLoadingStates() {
        // Add loading states to buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('.btn-primary, .btn-secondary') || 
                e.target.closest('.btn-primary, .btn-secondary')) {
                this.addButtonLoadingState(e.target);
            }
        });
    }

    addButtonLoadingState(button) {
        const target = button.classList.contains('btn-primary') || 
                      button.classList.contains('btn-secondary') ? button : 
                      button.closest('.btn-primary, .btn-secondary');
        
        if (!target) return;

        const originalText = target.innerHTML;
        const isPrimary = target.classList.contains('btn-primary');

        target.disabled = true;
        target.innerHTML = `
            <div class="button-spinner" style="
                display: inline-block;
                width: 16px;
                height: 16px;
                border: 2px solid transparent;
                border-top: 2px solid ${isPrimary ? 'white' : 'var(--primary)'};
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin-right: 8px;
            "></div>
            Loading...
        `;

        // Auto remove loading state after 3 seconds (fallback)
        setTimeout(() => {
            this.removeButtonLoadingState(target, originalText);
        }, 3000);
    }

    removeButtonLoadingState(button, originalText) {
        if (button && button.parentNode) {
            button.disabled = false;
            button.innerHTML = originalText;
        }
    }

    // Show loading overlay for specific sections
    showSectionLoader(section, message = 'Loading...') {
        const loader = document.createElement('div');
        loader.className = 'section-loader';
        loader.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 100;
            backdrop-filter: blur(5px);
        `;

        loader.innerHTML = `
            <div style="text-align: center;">
                <div style="
                    width: 40px;
                    height: 40px;
                    border: 3px solid #f3f3f3;
                    border-top: 3px solid var(--primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 15px;
                "></div>
                <p style="color: var(--text); margin: 0;">${message}</p>
            </div>
        `;

        section.style.position = 'relative';
        section.appendChild(loader);

        return loader;
    }

    hideSectionLoader(loader) {
        if (loader && loader.parentNode) {
            loader.parentNode.removeChild(loader);
        }
    }

    // Progress bar loader
    createProgressLoader(container) {
        const progressLoader = document.createElement('div');
        progressLoader.className = 'progress-loader';
        progressLoader.style.cssText = `
            width: 100%;
            height: 3px;
            background: #f0f0f0;
            position: relative;
            overflow: hidden;
            border-radius: 2px;
        `;

        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, var(--primary), var(--accent));
            transition: width 0.3s ease;
            border-radius: 2px;
        `;

        progressLoader.appendChild(progressBar);
        container.appendChild(progressLoader);

        return {
            update: (progress) => {
                progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
            },
            complete: () => {
                progressBar.style.width = '100%';
                setTimeout(() => {
                    if (progressLoader.parentNode) {
                        progressLoader.parentNode.removeChild(progressLoader);
                    }
                }, 500);
            },
            element: progressLoader
        };
    }
}

// Initialize preloader when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.preloader = new Preloader();
});
// Count Up Animation
class CountUp {
    constructor() {
        this.observers = new Map();
        this.init();
    }

    init() {
        this.initializeObservers();
    }

    initializeObservers() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateValue(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        // Observe all count elements
        document.querySelectorAll('.stat-number').forEach(element => {
            observer.observe(element);
        });
    }

    animateValue(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 16);
    }
}

// Initialize count up
document.addEventListener('DOMContentLoaded', () => {
    new CountUp();
});
// Advanced Animations Manager
class AnimationManager {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.initializeScrollAnimations();
        this.initializeHoverAnimations();
        this.initializeLoadingAnimations();
        this.initializeParallaxEffects();
    }

    // Scroll-triggered animations
    initializeScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateOnScroll(entry.target);
                }
            });
        }, this.observerOptions);

        // Observe all elements with data-scroll attribute
        document.querySelectorAll('[data-scroll]').forEach(el => {
            observer.observe(el);
        });

        // Observe staggered animation containers
        document.querySelectorAll('.stagger-animate').forEach(container => {
            observer.observe(container);
        });
    }

    animateOnScroll(element) {
        if (element.classList.contains('stagger-animate')) {
            element.classList.add('visible');
        } else {
            const animationType = element.getAttribute('data-animation') || 'fadeInUp';
            element.classList.add(`animate-${animationType}`);
            element.classList.add('visible');
        }
    }

    // Hover animations
    initializeHoverAnimations() {
        // Add hover effects to cards
        document.querySelectorAll('.card, .service-card').forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.animateCardHover(e.currentTarget);
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.animateCardLeave(e.currentTarget);
            });
        });

        // Button hover effects
        document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
            btn.addEventListener('mouseenter', (e) => {
                this.animateButtonHover(e.currentTarget);
            });
            
            btn.addEventListener('mouseleave', (e) => {
                this.animateButtonLeave(e.currentTarget);
            });
        });
    }

    animateCardHover(card) {
        card.style.transform = 'translateY(-10px) scale(1.02)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    }

    animateCardLeave(card) {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '';
    }

    animateButtonHover(button) {
        button.style.transform = 'translateY(-3px)';
    }

    animateButtonLeave(button) {
        button.style.transform = 'translateY(0)';
    }

    // Loading animations
    initializeLoadingAnimations() {
        // Animate hero cards with delay
        document.querySelectorAll('.animated-card').forEach((card, index) => {
            const delay = parseInt(card.getAttribute('data-delay')) || index * 200;
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, delay);
        });
    }

    // Parallax effects
    initializeParallaxEffects() {
        window.addEventListener('scroll', () => {
            this.handleParallax();
        });
    }

    handleParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.getAttribute('data-parallax-speed')) || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    // Custom animation methods
    shakeElement(element) {
        element.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }

    pulseElement(element) {
        element.classList.add('animate-pulse');
        setTimeout(() => {
            element.classList.remove('animate-pulse');
        }, 1000);
    }

    // Typewriter effect
    typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Counter animation
    animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        updateCounter();
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.animationManager = new AnimationManager();
});
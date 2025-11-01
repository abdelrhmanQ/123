// Particles.js Configuration and Initialization
class ParticlesManager {
    constructor() {
        this.particlesContainer = document.getElementById('particles-js');
        this.particles = [];
        this.maxParticles = 50;
        this.init();
    }

    init() {
        if (!this.particlesContainer) return;
        
        this.createParticles();
        this.animateParticles();
        this.handleResize();
        
        // Add interactivity
        this.addMouseInteraction();
    }

    createParticles() {
        const containerRect = this.particlesContainer.getBoundingClientRect();
        
        for (let i = 0; i < this.maxParticles; i++) {
            const particle = this.createParticle(containerRect);
            this.particlesContainer.appendChild(particle.element);
            this.particles.push(particle);
        }
    }

    createParticle(containerRect) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            opacity: 0.6;
            pointer-events: none;
        `;

        const size = Math.random() * 5 + 2;
        const x = Math.random() * containerRect.width;
        const y = Math.random() * containerRect.height;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;

        return {
            element: particle,
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: size,
            opacity: 0.6
        };
    }

    animateParticles() {
        const animate = () => {
            const containerRect = this.particlesContainer.getBoundingClientRect();
            
            this.particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Bounce off walls
                if (particle.x <= 0 || particle.x >= containerRect.width) {
                    particle.vx *= -1;
                }
                if (particle.y <= 0 || particle.y >= containerRect.height) {
                    particle.vy *= -1;
                }

                // Keep particles within bounds
                particle.x = Math.max(0, Math.min(containerRect.width, particle.x));
                particle.y = Math.max(0, Math.min(containerRect.height, particle.y));

                // Apply position
                particle.element.style.left = `${particle.x}px`;
                particle.element.style.top = `${particle.y}px`;
            });

            requestAnimationFrame(animate);
        };

        animate();
    }

    addMouseInteraction() {
        let mouseX = 0;
        let mouseY = 0;
        let mouseRadius = 100;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            this.particles.forEach(particle => {
                const dx = particle.x - mouseX;
                const dy = particle.y - mouseY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseRadius) {
                    const force = (mouseRadius - distance) / mouseRadius;
                    const angle = Math.atan2(dy, dx);
                    
                    particle.vx += Math.cos(angle) * force * 0.5;
                    particle.vy += Math.sin(angle) * force * 0.5;
                    
                    // Add glow effect
                    particle.element.style.opacity = '0.9';
                    particle.element.style.transform = `scale(1.2)`;
                } else {
                    // Gradually return to normal
                    particle.element.style.opacity = particle.opacity;
                    particle.element.style.transform = `scale(1)`;
                }
            });
        });
    }

    handleResize() {
        window.addEventListener('resize', () => {
            const containerRect = this.particlesContainer.getBoundingClientRect();
            
            this.particles.forEach(particle => {
                // Adjust particle positions to new container size
                particle.x = (particle.x / this.particlesContainer.offsetWidth) * containerRect.width;
                particle.y = (particle.y / this.particlesContainer.offsetHeight) * containerRect.height;
                
                // Keep particles within new bounds
                particle.x = Math.max(0, Math.min(containerRect.width, particle.x));
                particle.y = Math.max(0, Math.min(containerRect.height, particle.y));
            });
        });
    }

    // Add new particles
    addParticles(count = 5) {
        const containerRect = this.particlesContainer.getBoundingClientRect();
        
        for (let i = 0; i < count; i++) {
            if (this.particles.length >= this.maxParticles * 2) break;
            
            const particle = this.createParticle(containerRect);
            this.particlesContainer.appendChild(particle.element);
            this.particles.push(particle);
        }
    }

    // Remove particles
    removeParticles(count = 5) {
        for (let i = 0; i < count; i++) {
            if (this.particles.length <= 5) break;
            
            const particle = this.particles.pop();
            if (particle && particle.element.parentNode) {
                particle.element.parentNode.removeChild(particle.element);
            }
        }
    }

    // Change particles color
    updateParticlesColor(color1, color2) {
        this.particles.forEach(particle => {
            particle.element.style.background = `linear-gradient(135deg, ${color1}, ${color2})`;
        });
    }

    // Destroy particles
    destroy() {
        this.particles.forEach(particle => {
            if (particle.element.parentNode) {
                particle.element.parentNode.removeChild(particle.element);
            }
        });
        this.particles = [];
    }
}

// Initialize particles when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.particlesManager = new ParticlesManager();
});
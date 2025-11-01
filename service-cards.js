// Service Cards Expansion
class ServiceCards {
    constructor() {
        this.activeCard = null;
        this.init();
    }

    init() {
        this.bindCardEvents();
    }

    bindCardEvents() {
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.btn-service')) {
                    this.toggleCard(card);
                }
            });

            // Learn More button
            const learnMoreBtn = card.querySelector('.btn-service');
            if (learnMoreBtn) {
                learnMoreBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.showServiceDetails(card);
                });
            }
        });
    }

    toggleCard(card) {
        if (this.activeCard === card) {
            this.closeCard(card);
        } else {
            if (this.activeCard) {
                this.closeCard(this.activeCard);
            }
            this.openCard(card);
        }
    }

    openCard(card) {
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'service-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 2000;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: fadeIn 0.3s ease;
        `;

        // Get service type
        const serviceType = card.getAttribute('data-service');
        const serviceDetails = this.getServiceDetails(serviceType);

        // Create expanded card
        const expandedCard = document.createElement('div');
        expandedCard.className = 'service-expanded';
        expandedCard.style.cssText = `
            background: var(--card-bg);
            padding: 40px;
            border-radius: 20px;
            max-width: 800px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            animation: zoomIn 0.3s ease;
            box-shadow: var(--shadow);
        `;

        expandedCard.innerHTML = `
            <button class="close-expanded" style="
                position: absolute;
                top: 15px;
                right: 15px;
                background: none;
                border: none;
                font-size: 1.5rem;
                color: var(--text);
                cursor: pointer;
            ">×</button>
            
            <div class="expanded-header" style="text-align: center; margin-bottom: 30px;">
                <div class="service-icon" style="
                    width: 80px;
                    height: 80px;
                    background: linear-gradient(135deg, var(--primary), var(--accent));
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 20px;
                ">
                    <i class="${serviceDetails.icon}" style="font-size: 2rem; color: white;"></i>
                </div>
                <h2 style="color: var(--text); margin-bottom: 10px;">${serviceDetails.title}</h2>
                <p style="color: var(--text-light);">${serviceDetails.subtitle}</p>
            </div>

            <div class="expanded-content">
                <div style="margin-bottom: 30px;">
                    <h3 style="color: var(--text); margin-bottom: 15px;">Service Overview</h3>
                    <p style="color: var(--text-light); line-height: 1.6;">${serviceDetails.description}</p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 30px;">
                    <div>
                        <h4 style="color: var(--text); margin-bottom: 15px;">What's Included</h4>
                        <ul style="color: var(--text-light); list-style: none; padding: 0;">
                            ${serviceDetails.features.map(feature => `
                                <li style="padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
                                    <i class="fas fa-check" style="color: var(--success); margin-right: 10px;"></i>
                                    ${feature}
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <div>
                        <h4 style="color: var(--text); margin-bottom: 15px;">Pricing</h4>
                        <div style="background: var(--light); padding: 20px; border-radius: 10px;">
                            <div style="font-size: 2rem; color: var(--primary); font-weight: bold; margin-bottom: 10px;">
                                ${serviceDetails.price}
                            </div>
                            <div style="color: var(--text-light);">${serviceDetails.priceDescription}</div>
                        </div>
                    </div>
                </div>

                <div style="text-align: center;">
                    <button class="btn-primary" onclick="window.smoothScroll.scrollToElement('#contact')" style="margin-right: 15px;">
                        Get Started
                    </button>
                    <button class="btn-secondary close-details">
                        Close
                    </button>
                </div>
            </div>
        `;

        overlay.appendChild(expandedCard);
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';

        // Close events
        const closeBtn = expandedCard.querySelector('.close-expanded');
        const closeDetailsBtn = expandedCard.querySelector('.close-details');
        
        const closeOverlay = () => {
            document.body.removeChild(overlay);
            document.body.style.overflow = '';
        };

        closeBtn.addEventListener('click', closeOverlay);
        closeDetailsBtn.addEventListener('click', closeOverlay);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeOverlay();
            }
        });

        this.activeCard = card;
    }

    closeCard(card) {
        card.classList.remove('active');
        this.activeCard = null;
    }

    getServiceDetails(serviceType) {
        const services = {
            'web-design': {
                icon: 'fas fa-palette',
                title: 'Web Design',
                subtitle: 'Beautiful, responsive designs that convert',
                description: 'Our web design service focuses on creating stunning, user-friendly websites that not only look great but also drive results. We combine aesthetics with functionality to deliver designs that engage visitors and convert them into customers.',
                features: [
                    'Custom UI/UX Design',
                    'Mobile-First Responsive Design',
                    'Brand Identity Integration',
                    'User Experience Optimization',
                    'Cross-browser Compatibility',
                    'SEO-friendly Structure'
                ],
                price: '$299 - $999',
                priceDescription: 'One-time fee, includes 3 design revisions'
            },
            'development': {
                icon: 'fas fa-code',
                title: 'Web Development',
                subtitle: 'Robust, scalable, and modern websites',
                description: 'We build websites using the latest technologies and best practices. From simple landing pages to complex web applications, our development team ensures your site is fast, secure, and scalable.',
                features: [
                    'Frontend & Backend Development',
                    'E-commerce Solutions',
                    'API Integration',
                    'Database Design',
                    'Performance Optimization',
                    'Security Implementation'
                ],
                price: '$499 - $1999',
                priceDescription: 'Custom pricing based on project scope'
            },
            'branding': {
                icon: 'fas fa-bullhorn',
                title: 'Branding',
                subtitle: 'Build a memorable brand identity',
                description: 'Your brand is more than just a logo. We create comprehensive branding packages that establish your identity and help you stand out in the market.',
                features: [
                    'Logo Design',
                    'Brand Guidelines',
                    'Business Cards & Stationery',
                    'Social Media Kit',
                    'Marketing Materials',
                    'Brand Strategy'
                ],
                price: '$199 - $799',
                priceDescription: 'Complete brand identity package'
            },
            'hosting': {
                icon: 'fas fa-server',
                title: 'Hosting & Maintenance',
                subtitle: 'Reliable hosting with 99.9% uptime',
                description: 'Keep your website running smoothly with our reliable hosting and maintenance services. We handle all the technical aspects so you can focus on your business.',
                features: [
                    'Cloud Hosting',
                    'SSL Certificates',
                    'Daily Backups',
                    'Security Monitoring',
                    'Performance Optimization',
                    '24/7 Technical Support'
                ],
                price: '$29/month',
                priceDescription: 'Includes hosting and basic maintenance'
            }
        };

        return services[serviceType] || services['web-design'];
    }

    showServiceDetails(card) {
        this.openCard(card);
    }
}

// Initialize service cards
document.addEventListener('DOMContentLoaded', () => {
    new ServiceCards();
});
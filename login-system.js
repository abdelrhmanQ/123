// Login Functionality - Updated
class LoginSystem {
    constructor() {
        this.loginForm = document.getElementById('loginForm');
        this.init();
    }

    init() {
        this.bindEvents();
        this.initializeParticles();
        this.checkRememberedUser();
        this.updateNavigation();
    }

    bindEvents() {
        // Form submission
        if (this.loginForm) {
            this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Social login buttons
        document.querySelectorAll('.btn-social').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSocialLogin(e));
        });

        // Input animations
        document.querySelectorAll('input').forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
        });
    }

    initializeParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 80, density: { enable: true, value_area: 800 } },
                    color: { value: "#4361ee" },
                    shape: { type: "circle" },
                    opacity: { value: 0.5, random: true },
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
                        speed: 2,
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

    async handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;

        // Validate inputs
        if (!this.validateEmail(email)) {
            this.showError('Please enter a valid email address');
            return;
        }

        if (password.length < 6) {
            this.showError('Password must be at least 6 characters long');
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        try {
            // Simulate API call
            const user = await this.authenticateUser(email, password);
            
            // Save user data
            if (remember) {
                localStorage.setItem('rememberedUser', JSON.stringify({ email }));
            }
            
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Update navigation
            this.updateNavigation();
            
            // Show success and redirect
            this.showSuccess('Login successful! Redirecting...');
            
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 1500);

        } catch (error) {
            this.showError(error.message);
        } finally {
            this.setLoadingState(false);
        }
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    async authenticateUser(email, password) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Get users from localStorage or create demo users
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Add demo users if none exist
        if (users.length === 0) {
            const demoUsers = [
                {
                    id: 1,
                    name: 'John Doe',
                    email: 'demo@demo.com',
                    password: '123456',
                    joinDate: new Date().toISOString(),
                    purchases: [
                        { id: 1, service: 'Web Design', amount: 299, date: '2024-01-15', status: 'completed' },
                        { id: 2, service: 'Development', amount: 499, date: '2024-02-01', status: 'in progress' }
                    ]
                }
            ];
            localStorage.setItem('users', JSON.stringify(demoUsers));
            users.push(...demoUsers);
        }

        // Find user
        const user = users.find(u => u.email === email && u.password === password);
        
        if (!user) {
            throw new Error('Invalid email or password');
        }

        // Remove password from user object before storing
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    handleSocialLogin(e) {
        const platform = e.currentTarget.classList.contains('google') ? 'Google' : 'Facebook';
        this.showInfo(`Redirecting to ${platform} login...`);
        
        // Simulate social login redirect
        setTimeout(() => {
            this.showError(`${platform} login is not implemented in this demo`);
        }, 1000);
    }

    setLoadingState(loading) {
        const button = this.loginForm?.querySelector('.btn-login');
        if (!button) return;
        
        const originalText = button.innerHTML;
        
        if (loading) {
            button.disabled = true;
            button.innerHTML = `
                <div class="loading-spinner"></div>
                Signing In...
            `;
        } else {
            button.disabled = false;
            button.innerHTML = originalText;
        }
    }

    showError(message) {
        this.showNotification(message, 'error');
    }

    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    showInfo(message) {
        this.showNotification(message, 'info');
    }

    showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.login-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `login-notification login-notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            z-index: 4000;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
            box-shadow: var(--shadow);
            font-weight: 500;
        `;

        const backgroundColor = type === 'success' ? 'var(--success)' : 
                              type === 'error' ? 'var(--danger)' : 
                              type === 'info' ? 'var(--primary)' : 
                              '#6b7280';
        
        notification.style.background = backgroundColor;

        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas ${type === 'success' ? 'fa-check' : type === 'error' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideInRight 0.3s ease reverse';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    checkRememberedUser() {
        const remembered = localStorage.getItem('rememberedUser');
        if (remembered) {
            const { email } = JSON.parse(remembered);
            const emailInput = document.getElementById('email');
            if (emailInput) {
                emailInput.value = email;
                const rememberCheckbox = document.getElementById('remember');
                if (rememberCheckbox) {
                    rememberCheckbox.checked = true;
                }
            }
        }
    }
updateNavigation() {
    const currentUser = localStorage.getItem('currentUser');
    const loginBtn = document.getElementById('loginBtn');
    
    if (currentUser && loginBtn) {
        const user = JSON.parse(currentUser);
        loginBtn.innerHTML = `
            <i class="fas fa-user"></i>
            ${user.name}
        `;
        loginBtn.onclick = (e) => {
            e.preventDefault();
            window.location.href = 'profile.html';
        };
        
        // إزالة خاصية الـ href إذا كانت موجودة
        const parentLink = loginBtn.closest('a');
        if (parentLink && parentLink.href.includes('login.html')) {
            parentLink.href = 'profile.html';
        }
    }
}

    logout() {
        localStorage.removeItem('currentUser');
        this.updateNavigation();
        window.location.href = 'index.html';
    }
}

// Initialize login system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.loginSystem = new LoginSystem();
});
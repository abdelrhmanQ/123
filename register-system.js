// Register System
class RegisterSystem {
    constructor() {
        this.registerForm = document.getElementById('registerForm');
        this.init();
    }

    init() {
        this.bindEvents();
        this.initializeParticles();
    }

    bindEvents() {
        // Form submission
        if (this.registerForm) {
            this.registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Social register buttons
        document.querySelectorAll('.btn-social').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSocialRegister(e));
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

        // Real-time password validation
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirmPassword');
        
        if (passwordInput && confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', () => {
                this.validatePasswordMatch();
            });
        }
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

    async handleRegister(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = document.getElementById('terms').checked;

        // Validate inputs
        if (!this.validateFullName(fullName)) {
            this.showError('Please enter a valid full name (2-50 characters)');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showError('Please enter a valid email address');
            return;
        }

        if (!this.validatePassword(password)) {
            this.showError('Password must be at least 6 characters long');
            return;
        }

        if (password !== confirmPassword) {
            this.showError('Passwords do not match');
            return;
        }

        if (!terms) {
            this.showError('Please agree to the Terms & Conditions');
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        try {
            // Check if user already exists
            const existingUser = await this.checkExistingUser(email);
            if (existingUser) {
                throw new Error('User with this email already exists');
            }

            // Create new user
            const user = await this.createUser(fullName, email, password);
            
            // Save user data
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Show success and redirect
            this.showSuccess('Account created successfully! Redirecting...');
            
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 1500);

        } catch (error) {
            this.showError(error.message);
        } finally {
            this.setLoadingState(false);
        }
    }

    validateFullName(name) {
        return name.length >= 2 && name.length <= 50;
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validatePassword(password) {
        return password.length >= 6;
    }

    validatePasswordMatch() {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const confirmInput = document.getElementById('confirmPassword');
        
        if (confirmPassword && password !== confirmPassword) {
            confirmInput.style.borderColor = 'var(--danger)';
        } else if (confirmPassword) {
            confirmInput.style.borderColor = 'var(--success)';
        } else {
            confirmInput.style.borderColor = '';
        }
    }

    async checkExistingUser(email) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        return users.find(user => user.email === email);
    }

    async createUser(fullName, email, password) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        const newUser = {
            id: Date.now(),
            name: fullName,
            email: email,
            password: password,
            joinDate: new Date().toISOString(),
            purchases: []
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Remove password from returned user object
        const { password: _, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }

    handleSocialRegister(e) {
        const platform = e.currentTarget.classList.contains('google') ? 'Google' : 'Facebook';
        this.showInfo(`Redirecting to ${platform} registration...`);
        
        // Simulate social register redirect
        setTimeout(() => {
            this.showError(`${platform} registration is not implemented in this demo`);
        }, 1000);
    }

    setLoadingState(loading) {
        const button = this.registerForm?.querySelector('.btn-login');
        if (!button) return;
        
        const originalText = button.innerHTML;
        
        if (loading) {
            button.disabled = true;
            button.innerHTML = `
                <div class="loading-spinner"></div>
                Creating Account...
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
}

// Initialize register system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.registerSystem = new RegisterSystem();
});
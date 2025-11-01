// Contact Form Handler
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.init();
    }

    init() {
        if (this.form) {
            this.bindEvents();
            this.initializeFormValidation();
        }
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        this.form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    initializeFormValidation() {
        // Add validation rules
        this.validationRules = {
            name: {
                pattern: /^[a-zA-Z\s]{2,50}$/,
                message: 'Name must be 2-50 characters long and contain only letters'
            },
            email: {
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email address'
            },
            message: {
                pattern: /^.{10,500}$/,
                message: 'Message must be between 10 and 500 characters'
            }
        };
    }

    validateField(field) {
        const fieldName = field.name;
        const rules = this.validationRules[fieldName];
        
        if (!rules) return true;

        const isValid = rules.pattern.test(field.value.trim());
        
        if (!isValid) {
            this.showFieldError(field, rules.message);
            return false;
        }

        this.showFieldSuccess(field);
        return true;
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        
        field.style.borderColor = 'var(--danger)';
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.style.cssText = `
            color: var(--danger);
            font-size: 0.8rem;
            margin-top: 5px;
            animation: fadeInUp 0.3s ease;
        `;
        errorElement.textContent = message;
        
        field.parentNode.appendChild(errorElement);
    }

    showFieldSuccess(field) {
        this.clearFieldError(field);
        field.style.borderColor = 'var(--success)';
        
        // Add success checkmark
        const successMark = document.createElement('div');
        successMark.className = 'field-success';
        successMark.innerHTML = '✓';
        successMark.style.cssText = `
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--success);
            font-weight: bold;
        `;
        
        field.parentNode.style.position = 'relative';
        field.parentNode.appendChild(successMark);
        
        setTimeout(() => {
            if (successMark.parentNode) {
                successMark.parentNode.removeChild(successMark);
            }
        }, 2000);
    }

    clearFieldError(field) {
        field.style.borderColor = '';
        
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        const isValid = this.validateForm();
        
        if (!isValid) {
            this.showNotification('Please fix the errors before submitting', 'error');
            return;
        }

        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);

        try {
            // Show loading state
            this.setLoadingState(true);
            
            // Simulate API call (replace with actual endpoint)
            await this.submitToAPI(data);
            
            // Show success message
            this.showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            this.form.reset();
            
        } catch (error) {
            this.showNotification('Failed to send message. Please try again.', 'error');
            console.error('Form submission error:', error);
        } finally {
            this.setLoadingState(false);
        }
    }

    validateForm() {
        let isValid = true;
        
        this.form.querySelectorAll('input, textarea').forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    setLoadingState(loading) {
        const submitButton = this.form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        if (loading) {
            submitButton.disabled = true;
            submitButton.innerHTML = `
                <div class="loading-spinner" style="
                    width: 20px;
                    height: 20px;
                    border: 2px solid transparent;
                    border-top: 2px solid white;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto;
                "></div>
                Sending...
            `;
        } else {
            submitButton.disabled = false;
            submitButton.innerHTML = originalText;
        }
    }

    async submitToAPI(data) {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Replace this with actual API call
        // Example:
        // const response = await fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // });
        
        // if (!response.ok) throw new Error('API call failed');
        
        // For demo purposes, we'll simulate random success
        const shouldSucceed = Math.random() > 0.2; // 80% success rate
        if (!shouldSucceed) {
            throw new Error('Simulated API failure');
        }
        
        return { success: true };
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.form-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `form-notification form-notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
            box-shadow: var(--shadow);
        `;

        const backgroundColor = type === 'success' ? 'var(--success)' : 
                              type === 'error' ? 'var(--danger)' : 
                              'var(--primary)';
        notification.style.background = backgroundColor;

        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas ${type === 'success' ? 'fa-check' : type === 'error' ? 'fa-exclamation' : 'fa-info'}"></i>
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

// Initialize contact form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ContactForm();
});
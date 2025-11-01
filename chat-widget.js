// Chat Widget Functionality
class ChatWidget {
    constructor() {
        this.widget = document.getElementById('chatWidget');
        this.closeBtn = document.getElementById('chatClose');
        this.sendBtn = document.getElementById('chatSend');
        this.chatInput = document.getElementById('chatInput');
        this.chatMessages = document.getElementById('chatMessages');
        this.isOpen = false;
        this.init();
    }

    init() {
        this.bindEvents();
        this.createToggleButton();
    }

    createToggleButton() {
        const toggleBtn = document.createElement('button');
        toggleBtn.innerHTML = '<i class="fas fa-comments"></i>';
        toggleBtn.className = 'chat-toggle';
        toggleBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background: var(--primary);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            z-index: 1000;
            box-shadow: var(--shadow);
            transition: var(--transition);
            font-size: 1.5rem;
        `;

        toggleBtn.addEventListener('click', () => this.toggleChat());
        document.body.appendChild(toggleBtn);
    }

    bindEvents() {
        this.closeBtn.addEventListener('click', () => this.closeChat());
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
            this.openChat();
        } else {
            this.closeChat();
        }
    }

    openChat() {
        this.widget.classList.add('active');
        this.chatInput.focus();
    }

    closeChat() {
        this.widget.classList.remove('active');
        this.isOpen = false;
    }

    sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        this.addMessage(message, 'user');
        this.chatInput.value = '';

        // Simulate bot response
        setTimeout(() => {
            this.botResponse(message);
        }, 1000);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.textContent = text;
        
        this.chatMessages.appendChild(messageDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    botResponse(userMessage) {
        const responses = {
            'hello': 'Hello! How can I help you today?',
            'hi': 'Hi there! What can I do for you?',
            'price': 'Our prices start from $99 for basic websites. Would you like to know more?',
            'service': 'We offer web design, development, branding, and hosting services.',
            'time': 'We can deliver your project within 24 hours!',
            'default': 'Thanks for your message! Our team will get back to you soon.'
        };

        const lowerMessage = userMessage.toLowerCase();
        let response = responses.default;

        for (const [key, value] of Object.entries(responses)) {
            if (lowerMessage.includes(key)) {
                response = value;
                break;
            }
        }

        this.addMessage(response, 'bot');
    }
}

// Initialize chat widget
document.addEventListener('DOMContentLoaded', () => {
    new ChatWidget();
});
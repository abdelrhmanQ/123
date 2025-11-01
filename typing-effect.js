// Typing Effect
class TypingEffect {
    constructor() {
        this.textElement = document.querySelector('.typing-text');
        this.texts = [
            "Let's Create Something",
            "Build Your Dream Website",
            "Start Your Online Journey"
        ];
        this.currentIndex = 0;
        this.init();
    }

    init() {
        if (!this.textElement) return;
        
        this.typeText();
    }

    typeText() {
        const currentText = this.texts[this.currentIndex];
        let charIndex = 0;
        
        // Clear text
        this.textElement.textContent = '';
        this.textElement.style.borderRight = '2px solid var(--primary)';

        const typeChar = () => {
            if (charIndex < currentText.length) {
                this.textElement.textContent += currentText.charAt(charIndex);
                charIndex++;
                setTimeout(typeChar, 100);
            } else {
                setTimeout(() => this.eraseText(), 2000);
            }
        };

        typeChar();
    }

    eraseText() {
        const currentText = this.textElement.textContent;
        let charIndex = currentText.length;

        const eraseChar = () => {
            if (charIndex > 0) {
                this.textElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                setTimeout(eraseChar, 50);
            } else {
                this.currentIndex = (this.currentIndex + 1) % this.texts.length;
                setTimeout(() => this.typeText(), 500);
            }
        };

        eraseChar();
    }
}

// Initialize typing effect
document.addEventListener('DOMContentLoaded', () => {
    new TypingEffect();
});
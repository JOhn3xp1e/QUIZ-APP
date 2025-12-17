const UI = {
    init() {
        this.applyTheme();
        this.setupEventListeners();
    },

    setupEventListeners() {
        // Theme Toggle
        const themeToggleBtn = document.getElementById('theme-toggle');
        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', () => this.toggleTheme());
        }
    },

    applyTheme() {
        const settings = Storage.getSettings();
        document.body.setAttribute('data-theme', settings.theme);
        const icon = document.querySelector('#theme-toggle i');
        if (icon) {
            icon.className = settings.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    },

    toggleTheme() {
        const settings = Storage.getSettings();
        settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
        Storage.saveSettings(settings);
        this.applyTheme();
    },

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    },

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    },

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-icon"><i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i></div>
            <div class="toast-message">${message}</div>
        `;
        
        const container = document.getElementById('toast-container') || this.createToastContainer();
        container.appendChild(toast);

        // Animate in
        setTimeout(() => toast.classList.add('show'), 10);

        // Remove after 3s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    createToastContainer() {
        const container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
        return container;
    },

    triggerConfetti() {
        // Simple CSS-based confetti or particle effect
        const count = 100;
        const container = document.body;
        
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.backgroundColor = this.getRandomColor();
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }
    },

    getRandomColor() {
        const colors = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];
        return colors[Math.floor(Math.random() * colors.length)];
    },

    updateLifelines(fiftyUsed, hintUsed) {
        const fiftyBtn = document.getElementById('fifty-btn');
        const hintBtn = document.getElementById('hint-btn');
        
        if (fiftyBtn) fiftyBtn.disabled = fiftyUsed;
        if (hintBtn) hintBtn.disabled = hintUsed;
    }
};

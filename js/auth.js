/* ================================================
   AUTH.JS - Authentication & Login Logic
   ================================================ */

class AuthManager {
    constructor() {
        this.init();
    }

    init() {
        this.cacheElements();
        this.bindEvents();
    }

    cacheElements() {
        this.loginForm = document.getElementById('loginForm');
        this.loginInput = document.getElementById('loginName');
        this.errorMessage = document.getElementById('errorMessage');
    }

    bindEvents() {
        this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        this.loginInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleLogin(e);
            }
        });
    }

    handleLogin(e) {
        e.preventDefault();
        
        const enteredName = this.loginInput.value.trim();

        if (!enteredName) {
            this.showError('Please enter your name');
            return;
        }

        try {
            // Get stored user data
            const storedUser = localStorage.getItem('studySync_user');

            if (!storedUser) {
                this.showError('User not found. Please onboard first.');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
                return;
            }

            const userData = JSON.parse(storedUser);

            // Check if entered name matches stored name (case-insensitive)
            if (enteredName.toLowerCase() === userData.name.toLowerCase()) {
                // Save current logged-in user
                localStorage.setItem('studySync_currentUser', JSON.stringify(userData));

                // Show success
                this.showSuccess();

                // Redirect to home
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 600);
            } else {
                this.showError('Name does not match. Please try again.');
                this.loginInput.value = '';
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showError('An error occurred. Please try again.');
        }
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.add('show');
        this.loginInput.style.borderColor = '#ef4444';
        
        setTimeout(() => {
            this.errorMessage.classList.remove('show');
            this.loginInput.style.borderColor = '';
        }, 4000);
    }

    showSuccess() {
        const btn = document.querySelector('.btn-login');
        btn.innerHTML = '<span>✓ Welcome!</span>';
        btn.style.opacity = '0.8';
        btn.disabled = true;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already logged in
    const currentUser = localStorage.getItem('studySync_currentUser');
    if (currentUser) {
        window.location.href = 'home.html';
    }

    new AuthManager();
});

// Logout functionality
function logout() {
    localStorage.removeItem('studySync_currentUser');
    window.location.href = 'login.html';
}

/* ================================================
   ONBOARDING.JS - Multi-step Onboarding Form
   ================================================ */

class OnboardingForm {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 6;
        this.formData = {
            name: '',
            year: '',
            branch: '',
            subjects: '',
            studyTime: '',
            commitment: ''
        };
        
        this.init();
    }

    init() {
        this.cacheElements();
        this.bindEvents();
        this.updateProgress();
    }

    cacheElements() {
        this.form = document.getElementById('onboardingForm');
        this.nextBtn = document.getElementById('nextBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.progressFill = document.getElementById('progressFill');
        this.currentStepSpan = document.getElementById('currentStep');
        this.errorMessage = document.getElementById('errorMessage');
    }

    bindEvents() {
        this.nextBtn.addEventListener('click', () => this.handleNext());
        this.prevBtn.addEventListener('click', () => this.handlePrev());
        this.form.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.handleNext();
            }
        });
    }

    handleNext() {
        // Validate current step
        if (!this.validateStep(this.currentStep)) {
            return;
        }

        // Save current step data
        this.saveStepData();

        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.updateView();
        } else {
            this.submitForm();
        }
    }

    handlePrev() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateView();
        }
    }

    validateStep(step) {
        this.clearError();
        
        const inputs = document.querySelector(`.form-step[data-step="${step}"] input,
                                               .form-step[data-step="${step}"] select,
                                               .form-step[data-step="${step}"] textarea`);

        switch(step) {
            case 1:
                const name = document.getElementById('name').value.trim();
                if (!name) {
                    this.showError('Please enter your name');
                    return false;
                }
                if (name.length < 2) {
                    this.showError('Name must be at least 2 characters');
                    return false;
                }
                break;

            case 2:
                const year = document.getElementById('year').value;
                if (!year) {
                    this.showError('Please select your year');
                    return false;
                }
                break;

            case 3:
                const branch = document.getElementById('branch').value;
                if (!branch) {
                    this.showError('Please select your branch');
                    return false;
                }
                break;

            case 4:
                const subjects = document.getElementById('subjects').value.trim();
                if (!subjects) {
                    this.showError('Please enter your subjects');
                    return false;
                }
                break;

            case 5:
                const studyTime = document.querySelector('input[name="studyTime"]:checked');
                if (!studyTime) {
                    this.showError('Please select your preferred study time');
                    return false;
                }
                break;

            case 6:
                const commitment = document.querySelector('input[name="commitment"]:checked');
                if (!commitment) {
                    this.showError('Please select your commitment level');
                    return false;
                }
                break;
        }

        return true;
    }

    saveStepData() {
        switch(this.currentStep) {
            case 1:
                this.formData.name = document.getElementById('name').value.trim();
                break;
            case 2:
                this.formData.year = document.getElementById('year').value;
                break;
            case 3:
                this.formData.branch = document.getElementById('branch').value;
                break;
            case 4:
                this.formData.subjects = document.getElementById('subjects').value.trim();
                break;
            case 5:
                this.formData.studyTime = document.querySelector('input[name="studyTime"]:checked').value;
                break;
            case 6:
                this.formData.commitment = document.querySelector('input[name="commitment"]:checked').value;
                break;
        }
    }

    submitForm() {
        try {
            // Save user data to localStorage
            localStorage.setItem('studySync_user', JSON.stringify(this.formData));

            // Initialize empty data structures
            localStorage.setItem('studySync_goals', JSON.stringify([]));
            localStorage.setItem('studySync_points', JSON.stringify(0));
            localStorage.setItem('studySync_streak', JSON.stringify({
                currentStreak: 0,
                lastCheckInDate: null
            }));
            localStorage.setItem('studySync_checkins', JSON.stringify([]));
            localStorage.setItem('studySync_badges', JSON.stringify([]));
            localStorage.setItem('studySync_chatMessages', JSON.stringify([]));

            console.log('User data saved:', this.formData);

            // Show success message
            this.showSuccessAnimation();

            // Redirect to login after 1 second
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        } catch (error) {
            console.error('Error saving data:', error);
            this.showError('An error occurred. Please try again.');
        }
    }

    updateView() {
        // Hide all steps
        const steps = document.querySelectorAll('.form-step');
        steps.forEach(step => step.classList.remove('active'));

        // Show current step
        const currentStepElement = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        currentStepElement.classList.add('active');

        // Update buttons
        this.nextBtn.textContent = this.currentStep === this.totalSteps ? 'Complete' : 'Next';
        this.prevBtn.style.display = this.currentStep === 1 ? 'none' : 'block';

        // Update progress
        this.updateProgress();
    }

    updateProgress() {
        const progress = (this.currentStep / this.totalSteps) * 100;
        this.progressFill.style.width = progress + '%';
        this.currentStepSpan.textContent = this.currentStep;
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.add('show');
        setTimeout(() => {
            this.errorMessage.classList.remove('show');
        }, 4000);
    }

    clearError() {
        this.errorMessage.classList.remove('show');
        this.errorMessage.textContent = '';
    }

    showSuccessAnimation() {
        const nextBtn = this.nextBtn;
        nextBtn.textContent = '✓ Redirecting...';
        nextBtn.style.opacity = '0.6';
        nextBtn.disabled = true;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new OnboardingForm();
});

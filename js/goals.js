/* ================================================
   GOALS.JS - Goals Management
   ================================================ */

class GoalsManager {
    constructor() {
        this.init();
    }

    init() {
        this.cacheElements();
        this.bindEvents();
        this.loadGoals();
    }

    cacheElements() {
        this.addGoalForm = document.getElementById('addGoalForm');
        this.goalInput = document.getElementById('goalInput');
        this.goalsList = document.getElementById('goalsList');
    }

    bindEvents() {
        this.addGoalForm.addEventListener('submit', (e) => this.handleAddGoal(e));
    }

    handleAddGoal(e) {
        e.preventDefault();

        const goalText = this.goalInput.value.trim();

        if (!goalText) {
            this.showError('Please enter a goal');
            return;
        }

        if (goalText.length < 3) {
            this.showError('Goal must be at least 3 characters');
            return;
        }

        try {
            const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');

            const newGoal = {
                id: Date.now(),
                text: goalText,
                completed: false,
                createdDate: new Date().toISOString()
            };

            goals.push(newGoal);
            localStorage.setItem('studySync_goals', JSON.stringify(goals));

            this.goalInput.value = '';
            this.loadGoals();

            // Update dashboard if available
            if (window.dashboard) {
                window.dashboard.updateDashboardStats();
                window.dashboard.updateDashboardGoals();
                window.dashboard.updateProgressBar();
            }
        } catch (error) {
            console.error('Error adding goal:', error);
            this.showError('Error adding goal. Please try again.');
        }
    }

    loadGoals() {
        try {
            const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');

            if (goals.length === 0) {
                this.goalsList.innerHTML = `
                    <div class="empty-state">
                        <span class="empty-icon">🎯</span>
                        <p>No goals yet. Start by adding your first goal!</p>
                    </div>
                `;
                return;
            }

            this.goalsList.innerHTML = goals.map((goal, index) => `
                <div class="goal-item ${goal.completed ? 'completed' : ''}">
                    <div class="goal-info">
                        <input type="checkbox" class="goal-checkbox" 
                               ${goal.completed ? 'checked' : ''} 
                               onchange="goalsManager.toggleGoal(${index})">
                        <span class="goal-text">${this.escapeHtml(goal.text)}</span>
                    </div>
                    <div class="goal-actions">
                        <button class="goal-btn" onclick="goalsManager.deleteGoal(${index})" title="Delete">🗑️</button>
                    </div>
                </div>
            `).join('');
        } catch (error) {
            console.error('Error loading goals:', error);
        }
    }

    toggleGoal(index) {
        try {
            const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
            
            if (goals[index]) {
                const wasCompleted = goals[index].completed;
                goals[index].completed = !goals[index].completed;

                // Update points only if just completed
                if (!wasCompleted) {
                    const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
                    const newPoints = parseInt(points) + 10;
                    localStorage.setItem('studySync_points', JSON.stringify(newPoints));
                }

                localStorage.setItem('studySync_goals', JSON.stringify(goals));
                this.loadGoals();

                // Update dashboard
                if (window.dashboard) {
                    window.dashboard.updateDashboardStats();
                    window.dashboard.updateDashboardGoals();
                    window.dashboard.updateProgressBar();
                }
            }
        } catch (error) {
            console.error('Error toggling goal:', error);
        }
    }

    deleteGoal(index) {
        if (confirm('Are you sure you want to delete this goal?')) {
            try {
                const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
                goals.splice(index, 1);
                localStorage.setItem('studySync_goals', JSON.stringify(goals));
                this.loadGoals();

                // Update dashboard
                if (window.dashboard) {
                    window.dashboard.updateDashboardStats();
                    window.dashboard.updateDashboardGoals();
                    window.dashboard.updateProgressBar();
                }
            } catch (error) {
                console.error('Error deleting goal:', error);
            }
        }
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message show';
        errorDiv.textContent = message;
        this.addGoalForm.parentElement.appendChild(errorDiv);

        setTimeout(() => {
            errorDiv.remove();
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize goals manager
document.addEventListener('DOMContentLoaded', () => {
    window.goalsManager = new GoalsManager();
});

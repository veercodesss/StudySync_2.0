/* ================================================
   HOME.JS - Main Dashboard Logic
   ================================================ */

class Dashboard {
    constructor() {
        this.currentSection = 'dashboard';
        this.init();
    }

    init() {
        // Check if user is logged in
        const currentUser = localStorage.getItem('studySync_currentUser');
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }

        this.userData = JSON.parse(currentUser);
        this.cacheElements();
        this.setupEventListeners();
        this.setupNavigation();
        this.displayUserInfo();
        this.displayDashboard();
        this.setupMotivationalMessages();
    }

    cacheElements() {
        this.navItems = document.querySelectorAll('.nav-item');
        this.contentSections = document.querySelectorAll('.content-section');
        this.userName = document.getElementById('userName');
        this.welcomeName = document.getElementById('welcomeName');
        this.sectionTitle = document.getElementById('sectionTitle');
        this.logoutBtn = document.getElementById('logoutBtn');
    }

    setupEventListeners() {
        this.logoutBtn.addEventListener('click', () => logout());
    }

    setupNavigation() {
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.getAttribute('data-section');
                this.switchSection(section);
            });
        });
    }

    switchSection(section) {
        // Update active nav item
        this.navItems.forEach(item => item.classList.remove('active'));
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // Update active section
        this.contentSections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(section).classList.add('active');

        // Update section title
        const titles = {
            'dashboard': 'Dashboard',
            'goals': 'Goals',
            'checkin': 'Daily Check-in',
            'studygroup': 'Study Group',
            'leaderboard': 'Leaderboard',
            'analytics': 'Analytics'
        };
        this.sectionTitle.textContent = titles[section];

        this.currentSection = section;

        // Refresh section data
        this.refreshSectionData(section);
    }

    refreshSectionData(section) {
        if (section === 'dashboard') {
            this.displayDashboard();
        } else if (section === 'goals') {
            // Goals section handled by goals.js
        } else if (section === 'checkin') {
            this.updateCheckinStatus();
        } else if (section === 'leaderboard') {
            this.updateLeaderboard();
        } else if (section === 'analytics') {
            this.updateAnalytics();
        }
    }

    displayUserInfo() {
        this.userName.textContent = this.userData.name;
        this.welcomeName.textContent = this.userData.name.split(' ')[0];
    }

    displayDashboard() {
        this.updateDashboardStats();
        this.updateDashboardGoals();
        this.updateProgressBar();
    }

    updateDashboardStats() {
        const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
        const streak = JSON.parse(localStorage.getItem('studySync_streak') || '{"currentStreak": 0}');
        const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
        
        const completedGoals = goals.filter(g => g.completed).length;
        const completionPercentage = goals.length > 0 
            ? Math.round((completedGoals / goals.length) * 100) 
            : 0;

        document.getElementById('streakValue').textContent = streak.currentStreak;
        document.getElementById('pointsValue').textContent = points;
        document.getElementById('todayGoalsValue').textContent = goals.length;
        document.getElementById('completionValue').textContent = completionPercentage + '%';

        document.getElementById('completedGoalsCount').textContent = completedGoals;
        document.getElementById('totalGoalsCount').textContent = goals.length;
    }

    updateDashboardGoals() {
        const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
        const dashboardList = document.getElementById('dashboardGoalsList');

        if (goals.length === 0) {
            dashboardList.innerHTML = `
                <div class="empty-state">
                    <span class="empty-icon">📝</span>
                    <p>No goals yet. Create your first goal!</p>
                </div>
            `;
            return;
        }

        dashboardList.innerHTML = goals.map((goal, index) => `
            <div class="goal-item ${goal.completed ? 'completed' : ''}">
                <div class="goal-info">
                    <input type="checkbox" class="goal-checkbox" ${goal.completed ? 'checked' : ''} 
                           onchange="toggleGoalFromDashboard(${index})">
                    <span class="goal-text">${goal.text}</span>
                </div>
            </div>
        `).join('');
    }

    updateProgressBar() {
        const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
        const completedGoals = goals.filter(g => g.completed).length;
        const percentage = goals.length > 0 
            ? (completedGoals / goals.length) * 100 
            : 0;

        document.getElementById('dashboardProgressFill').style.width = percentage + '%';
    }

    setupMotivationalMessages() {
        const messages = [
            'Time to crush your goals today! 💪',
            'Every goal brings you closer to success! 🎯',
            'Keep the streak alive! 🔥',
            'You got this! Let\'s make today count! ✨',
            'Great things start with great goals! 🚀',
            'Your dedication inspires us! 🌟',
            'One step closer to your dreams! 👏'
        ];

        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        document.getElementById('motivationText').textContent = randomMessage;
    }

    updateCheckinStatus() {
        const checkins = JSON.parse(localStorage.getItem('studySync_checkins') || '[]');
        const streak = JSON.parse(localStorage.getItem('studySync_streak') || '{"currentStreak": 0}');
        
        const today = new Date().toDateString();
        const checkedInToday = checkins.some(date => new Date(date).toDateString() === today);

        const statusElement = document.getElementById('checkinStatus');
        if (checkedInToday) {
            statusElement.textContent = '✓ Checked in today';
            statusElement.style.color = '#10b981';
        } else {
            statusElement.textContent = 'Not checked in';
            statusElement.style.color = '#94a3b8';
        }

        document.getElementById('checkinStreakValue').textContent = streak.currentStreak + ' days';

        const checkinBtn = document.getElementById('checkinBtn');
        if (checkedInToday) {
            checkinBtn.disabled = true;
            checkinBtn.style.opacity = '0.5';
            checkinBtn.textContent = '✓ Already checked in today';
        } else {
            checkinBtn.disabled = false;
            checkinBtn.style.opacity = '1';
            checkinBtn.textContent = '✅ Did You Study Today?';
        }
    }

    updateLeaderboard() {
        const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
        document.getElementById('leaderboardName').textContent = this.userData.name;
        document.getElementById('leaderboardPoints').textContent = points + ' points';
    }

    updateAnalytics() {
        const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
        const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
        const streak = JSON.parse(localStorage.getItem('studySync_streak') || '{"currentStreak": 0}');
        const checkins = JSON.parse(localStorage.getItem('studySync_checkins') || '[]');

        const completedGoals = goals.filter(g => g.completed).length;
        const completionRate = goals.length > 0 
            ? Math.round((completedGoals / goals.length) * 100) 
            : 0;

        document.getElementById('analyticsTotalGoals').textContent = goals.length;
        document.getElementById('analyticsCompletedGoals').textContent = completedGoals;
        document.getElementById('analyticsCompletionRate').textContent = completionRate + '%';
        document.getElementById('analyticsStreak').textContent = streak.currentStreak;
        document.getElementById('analyticsTotalPoints').textContent = points;
        document.getElementById('analyticsCheckins').textContent = checkins.length;
    }
}

// Helper functions for dashboard
function toggleGoalFromDashboard(index) {
    const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
    
    if (goals[index]) {
        const wasCompleted = goals[index].completed;
        goals[index].completed = !goals[index].completed;

        // Update points
        const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
        if (!wasCompleted) {
            // Just completed
            const newPoints = parseInt(points) + 10;
            localStorage.setItem('studySync_points', JSON.stringify(newPoints));
        }

        localStorage.setItem('studySync_goals', JSON.stringify(goals));

        // Refresh dashboard
        const dashboard = window.dashboard;
        if (dashboard) {
            dashboard.updateDashboardStats();
            dashboard.updateDashboardGoals();
            dashboard.updateProgressBar();
        }
    }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new Dashboard();
});

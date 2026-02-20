/* ================================================
   STREAK.JS - Streak & Check-in Management
   ================================================ */

class StreakManager {
    constructor() {
        this.init();
    }

    init() {
        this.cacheElements();
        this.bindEvents();
        this.initStreak();
        this.setupChatSystem();
        this.updateBadges();
    }

    cacheElements() {
        this.checkinBtn = document.getElementById('checkinBtn');
        this.chatForm = document.getElementById('chatForm');
        this.chatInput = document.getElementById('chatInput');
        this.chatMessages = document.getElementById('chatMessages');
    }

    bindEvents() {
        this.checkinBtn.addEventListener('click', () => this.handleCheckin());
        this.chatForm.addEventListener('submit', (e) => this.handleChatSubmit(e));
    }

    initStreak() {
        const streak = JSON.parse(localStorage.getItem('studySync_streak') || 
            '{"currentStreak": 0, "lastCheckInDate": null}');

        // Check if we need to reset streak (if last checkin was more than 1 day ago)
        if (streak.lastCheckInDate) {
            const lastDate = new Date(streak.lastCheckInDate);
            const today = new Date();
            const daysDifference = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));

            if (daysDifference > 1) {
                streak.currentStreak = 0;
                localStorage.setItem('studySync_streak', JSON.stringify(streak));
            }
        }
    }

    handleCheckin() {
        try {
            const checkins = JSON.parse(localStorage.getItem('studySync_checkins') || '[]');
            const streak = JSON.parse(localStorage.getItem('studySync_streak') || 
                '{"currentStreak": 0, "lastCheckInDate": null}');
            
            const today = new Date().toDateString();

            // Check if already checked in today
            if (checkins.some(date => new Date(date).toDateString() === today)) {
                this.showMessage('You already checked in today! 🎉', 'info');
                return;
            }

            // Add checkin
            checkins.push(new Date().toISOString());

            // Update streak
            let newStreak = streak.currentStreak + 1;
            const now = new Date();

            streak.currentStreak = newStreak;
            streak.lastCheckInDate = now.toISOString();

            // Update points
            const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
            const newPoints = parseInt(points) + 5;

            // Save all updates
            localStorage.setItem('studySync_checkins', JSON.stringify(checkins));
            localStorage.setItem('studySync_streak', JSON.stringify(streak));
            localStorage.setItem('studySync_points', JSON.stringify(newPoints));

            // Update UI
            this.showMessage(`Great work! Streak increased to ${newStreak} days! 🔥`, 'success');
            this.updateCheckinUI();
            this.updateBadges();

            // Update dashboard
            if (window.dashboard) {
                window.dashboard.updateDashboardStats();
            }
        } catch (error) {
            console.error('Error during checkin:', error);
            this.showMessage('Error checking in. Please try again.', 'error');
        }
    }

    updateCheckinUI() {
        const checkins = JSON.parse(localStorage.getItem('studySync_checkins') || '[]');
        const streak = JSON.parse(localStorage.getItem('studySync_streak') || '{"currentStreak": 0}');
        
        const today = new Date().toDateString();
        const checkedInToday = checkins.some(date => new Date(date).toDateString() === today);

        const statusElement = document.getElementById('checkinStatus');
        if (checkedInToday) {
            statusElement.textContent = '✓ Checked in today';
            statusElement.style.color = '#10b981';
        }

        document.getElementById('checkinStreakValue').textContent = streak.currentStreak + ' days';

        if (checkedInToday) {
            this.checkinBtn.disabled = true;
            this.checkinBtn.style.opacity = '0.5';
            this.checkinBtn.textContent = '✓ Already checked in today';
        }
    }

    setupChatSystem() {
        this.loadChatMessages();
    }

    handleChatSubmit(e) {
        e.preventDefault();

        const message = this.chatInput.value.trim();

        if (!message) return;

        try {
            const messages = JSON.parse(localStorage.getItem('studySync_chatMessages') || '[]');
            const userData = JSON.parse(localStorage.getItem('studySync_currentUser') || '{}');

            const newMessage = {
                id: Date.now(),
                text: message,
                sender: userData.name || 'You',
                timestamp: new Date().toISOString()
            };

            messages.push(newMessage);
            localStorage.setItem('studySync_chatMessages', JSON.stringify(messages));

            this.chatInput.value = '';
            this.loadChatMessages();

            // Auto-scroll to bottom
            setTimeout(() => {
                this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
            }, 100);
        } catch (error) {
            console.error('Error sending message:', error);
        }
    }

    loadChatMessages() {
        try {
            const messages = JSON.parse(localStorage.getItem('studySync_chatMessages') || '[]');
            const userData = JSON.parse(localStorage.getItem('studySync_currentUser') || '{}');

            if (messages.length === 0) {
                this.chatMessages.innerHTML = `
                    <div class="empty-state">
                        <span class="empty-icon">💬</span>
                        <p>No messages yet. Start the conversation!</p>
                    </div>
                `;
                return;
            }

            this.chatMessages.innerHTML = messages.map(msg => {
                const isCurrentUser = msg.sender === userData.name;
                return `
                    <div class="chat-message ${isCurrentUser ? 'user' : ''}">
                        <div class="message-bubble">${this.escapeHtml(msg.text)}</div>
                    </div>
                `;
            }).join('');

            // Auto-scroll to bottom
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        } catch (error) {
            console.error('Error loading chat messages:', error);
        }
    }

    updateBadges() {
        try {
            const streak = JSON.parse(localStorage.getItem('studySync_streak') || '{"currentStreak": 0}');
            const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
            const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
            
            let badges = [];

            // Consistency Champ Badge (7 day streak)
            if (streak.currentStreak >= 7) {
                badges.push({
                    name: 'Consistency Champ',
                    description: '7 day streak',
                    icon: '🏆',
                    condition: 'streak'
                });
            }

            // Top Performer Badge (50+ points)
            if (parseInt(points) >= 50) {
                badges.push({
                    name: 'Top Performer',
                    description: '50+ points earned',
                    icon: '⭐',
                    condition: 'points'
                });
            }

            // Goal Getter Badge (5+ goals completed)
            const completedGoals = goals.filter(g => g.completed).length;
            if (completedGoals >= 5) {
                badges.push({
                    name: 'Goal Getter',
                    description: '5+ goals completed',
                    icon: '🎯',
                    condition: 'goals'
                });
            }

            // Early Bird Badge (7 checkins)
            const checkins = JSON.parse(localStorage.getItem('studySync_checkins') || '[]');
            if (checkins.length >= 7) {
                badges.push({
                    name: 'Early Bird',
                    description: '7 check-ins',
                    icon: '🌅',
                    condition: 'checkins'
                });
            }

            localStorage.setItem('studySync_badges', JSON.stringify(badges));
            this.displayBadges();
        } catch (error) {
            console.error('Error updating badges:', error);
        }
    }

    displayBadges() {
        try {
            const badges = JSON.parse(localStorage.getItem('studySync_badges') || '[]');
            const badgesList = document.getElementById('badgesList');

            if (!badgesList) return;

            if (badges.length === 0) {
                badgesList.innerHTML = `
                    <div class="empty-state">
                        <p>Keep studying to unlock badges!</p>
                    </div>
                `;
                return;
            }

            badgesList.innerHTML = badges.map((badge, index) => `
                <div class="badge" style="animation-delay: ${index * 0.1}s;">
                    <div class="badge-icon">${badge.icon}</div>
                    <div class="badge-name">${badge.name}</div>
                    <div class="badge-description">${badge.description}</div>
                </div>
            `).join('');
        } catch (error) {
            console.error('Error displaying badges:', error);
        }
    }

    showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `${type}-message`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(messageDiv);

        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize streak manager
document.addEventListener('DOMContentLoaded', () => {
    window.streakManager = new StreakManager();
});

/* ================================================
   ANALYTICS.JS - Analytics & Statistics
   ================================================ */

class AnalyticsManager {
    constructor() {
        this.init();
    }

    init() {
        this.generateAnalytics();
    }

    generateAnalytics() {
        this.updateGoalsAnalytics();
        this.updateStreakAnalytics();
    }

    updateGoalsAnalytics() {
        try {
            const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
            const completedGoals = goals.filter(g => g.completed).length;
            const completionRate = goals.length > 0 
                ? Math.round((completedGoals / goals.length) * 100) 
                : 0;

            document.getElementById('analyticsTotalGoals').textContent = goals.length;
            document.getElementById('analyticsCompletedGoals').textContent = completedGoals;
            document.getElementById('analyticsCompletionRate').textContent = completionRate + '%';
        } catch (error) {
            console.error('Error updating goals analytics:', error);
        }
    }

    updateStreakAnalytics() {
        try {
            const streak = JSON.parse(localStorage.getItem('studySync_streak') || '{"currentStreak": 0}');
            const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
            const checkins = JSON.parse(localStorage.getItem('studySync_checkins') || '[]');

            document.getElementById('analyticsStreak').textContent = streak.currentStreak;
            document.getElementById('analyticsTotalPoints').textContent = points;
            document.getElementById('analyticsCheckins').textContent = checkins.length;
        } catch (error) {
            console.error('Error updating streak analytics:', error);
        }
    }

    // Generate insightful reports
    generateReport() {
        const goals = JSON.parse(localStorage.getItem('studySync_goals') || '[]');
        const streak = JSON.parse(localStorage.getItem('studySync_streak') || '{"currentStreak": 0}');
        const points = JSON.parse(localStorage.getItem('studySync_points') || '0');
        const checkins = JSON.parse(localStorage.getItem('studySync_checkins') || '[]');

        const report = {
            totalGoals: goals.length,
            completedGoals: goals.filter(g => g.completed).length,
            pendingGoals: goals.filter(g => !g.completed).length,
            completionRate: goals.length > 0 ? ((goals.filter(g => g.completed).length / goals.length) * 100).toFixed(2) : 0,
            currentStreak: streak.currentStreak,
            totalPoints: points,
            totalCheckIns: checkins.length,
            averagePointsPerDay: checkins.length > 0 ? (points / checkins.length).toFixed(2) : 0
        };

        return report;
    }

    // Get recommendations
    getRecommendations() {
        const report = this.generateReport();
        const recommendations = [];

        if (report.completionRate < 50) {
            recommendations.push('Try setting more realistic daily goals');
        }

        if (report.currentStreak < 7) {
            recommendations.push('Build your streak! Aim for 7 consecutive days');
        }

        if (report.totalCheckIns === 0) {
            recommendations.push('Start with your first daily check-in today!');
        }

        if (report.pendingGoals > 5) {
            recommendations.push('You have many pending goals. Focus on completing them one by one');
        }

        return recommendations;
    }
}

// Initialize analytics manager
document.addEventListener('DOMContentLoaded', () => {
    window.analyticsManager = new AnalyticsManager();
});

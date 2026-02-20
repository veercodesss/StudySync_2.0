# StudySync - Study Goal Management MVP

A modern, premium front-end application for managing study goals, tracking progress, maintaining streaks, and earning badges. Built with vanilla HTML, CSS, and JavaScript with localStorage persistence.

## Features

### 1. **Onboarding Page**
- Multi-step form with progress indicator
- Collects user information:
  - Name
  - Academic Year
  - Branch
  - Subjects (comma-separated)
  - Preferred Study Time
  - Commitment Level
- Smooth transitions between steps
- Data validation at each step

### 2. **Login Page**
- Name-based authentication
- Validates against stored user data
- Beautiful glassmorphism design with animated background
- Smooth transitions

### 3. **Dashboard (Home Page)**
- Fixed sidebar navigation with 6 sections
- Welcome card with motivational messages
- Real-time statistics cards:
  - Current Streak (🔥)
  - Total Points (⭐)
  - Today's Goals (🎯)
  - Completion Percentage (✨)

### 4. **Goals Section**
- Add new goals with input validation
- Mark goals as complete (+10 points)
- Delete goals
- Visual feedback for completed goals
- Real-time goal counter

### 5. **Daily Check-in**
- One-click daily study confirmation
- Automatic streak counter (+1 day)
- Points award (+5 points per check-in)
- Prevents duplicate check-ins on same day
- Shows today's check-in status

### 6. **Study Group Chat**
- Simulated group chat system
- Messages stored in localStorage
- Auto-scroll to latest messages
- Clean message UI with sender differentiation

### 7. **Leaderboard**
- User ranking display
- Unlocked badges:
  - **Consistency Champ** 🏆 (7-day streak)
  - **Top Performer** ⭐ (50+ points)
  - **Goal Getter** 🎯 (5+ goals completed)
  - **Early Bird** 🌅 (7+ check-ins)
- Badge achievement animations

### 8. **Analytics**
- Total goals and completion stats
- Streak and points tracking
- Check-in history
- Completion rate calculations

## Design Highlights

### Modern UI/UX
- **Dark Theme**: `#0f172a` background for reduced eye strain
- **Glassmorphism**: Frosted glass effect on cards
- **Gradient Accents**: Purple to blue gradients (135°)
- **Smooth Animations**: Hover effects, transitions, keyframe animations
- **Responsive Design**: Mobile-friendly layouts
- **Modern Typography**: Google Fonts (Poppins & Inter)

### Visual Elements
- Rounded corners (12-20px border-radius)
- Soft shadows with depth layers
- Animated buttons with hover glow effects
- Progress bars with smooth transitions
- Card-based layout inspired by modern SaaS apps
- Icon-based navigation with hover effects
- Custom scrollbar styling

## Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Advanced features (Grid, Flexbox, Backdrop Filter, Animations)
- **JavaScript (ES6+)**: Modular, class-based architecture
- **localStorage**: No backend required, all data persists locally
- **Google Fonts**: Poppins & Inter font families

## File Structure

```
studysync/
├── index.html              (Onboarding page)
├── login.html              (Login page)
├── home.html               (Dashboard & main app)
│
├── css/
│   └── style.css          (Complete styling, 1000+ lines)
│
├── js/
│   ├── onboarding.js      (Multi-step form logic)
│   ├── auth.js            (Login authentication)
│   ├── home.js            (Dashboard logic)
│   ├── goals.js           (Goals management)
│   ├── streak.js          (Streaks, check-in, chat, badges)
│   └── analytics.js       (Statistics & reports)
│
└── assets/                (Placeholder for future images/icons)
```

## How to Use

### 1. **Setup & First Run**
- Open `index.html` in any modern web browser
- No installation or dependencies required

### 2. **Onboarding Process**
- Fill in the 6-step form with your details
- Click "Next" to proceed through each step
- All validation happens client-side
- Click "Complete" on the final step

### 3. **Login**
- Enter your name (as filled during onboarding)
- Login credentials are validated against localStorage

### 4. **Dashboard Navigation**
- Use sidebar to navigate between sections
- Each section has dedicated functionality
- Data persists between sessions

### 5. **Managing Goals**
- Add goals in the Goals section or dashboard
- Check the checkbox to mark as complete
- Gain +10 points per completed goal
- Delete goals using the trash icon

### 6. **Maintaining Streak**
- Click "Did You Study Today?" to check in
- Streaks reset after missing a day
- Gain +5 points per check-in

### 7. **Badges & Achievements**
- Earn badges automatically based on milestones
- View unlocked badges in the Leaderboard section
- Track your achievements in Analytics

## Data Storage (localStorage)

The app stores the following in browser localStorage:
- `studySync_user`: User profile information
- `studySync_goals`: Array of goal objects
- `studySync_points`: Total points earned
- `studySync_streak`: Current streak and last check-in date
- `studySync_checkins`: Array of check-in dates
- `studySync_badges`: Array of unlocked badges
- `studySync_chatMessages`: Study group chat messages
- `studySync_currentUser`: Currently logged-in user

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

*Note: Requires modern CSS features like backdrop-filter and CSS Grid*

## Performance

- No external dependencies (lightweight)
- Optimized CSS with CSS variables
- Efficient DOM manipulation
- Minimal re-renders
- Fast page transitions
- Total file size: ~80KB (uncompressed)

## Future Enhancements

- Add image upload for profile pictures
- Integrate with a real backend
- Add export functionality (PDF reports)
- Implement data backup/restore
- Add dark/light theme toggle
- Social sharing features
- Study timer/Pomodoro functionality
- Real-time collaboration features

## Tips for First Semester Students

1. **Set Realistic Goals**: Start with 2-3 goals per day
2. **Daily Check-in**: Make it a habit to check in every day
3. **Use Subjects Field**: List all your current subjects for better tracking
4. **Chase Streaks**: 7-day streaks unlock special badges
5. **Monitor Analytics**: Review your progress weekly

## Troubleshooting

### Data Not Persisting?
- Check if localStorage is enabled in your browser
- Clear cache and try again
- Ensure you're not in private/incognito mode

### Login Issues?
- Make sure you completed onboarding first
- Check that the name matches exactly (case-insensitive)
- Clear browser data and log in again

### Performance Issues?
- This is lightweight and should run smoothly on any modern device
- If slow, check your browser's developer tools for errors
- Try using a different browser

## Getting Started

1. Download all files to a folder
2. Open `index.html` in your browser
3. Start with onboarding
4. Create your first goal
5. Check in daily to build your streak!

---

**Developed for first-semester engineering students**  
Keep studying, keep growing! 🚀📚

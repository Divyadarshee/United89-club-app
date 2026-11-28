// 1. Club Lounge Tour (Home / Welcome page)
export const LOUNGE_STEPS = [
    {
        targetId: 'tour-profile',
        title: 'Your Profile & Identity',
        icon: '👤',
        description: 'Tap your circular avatar anytime to open your personal menu. View your certificates, play your 2026 Wrapped story reel, or update your profile photo.',
    },
    {
        targetId: 'tour-quiz-challenge',
        title: 'Weekly Quiz Challenge',
        icon: '⏱️',
        description: 'Each week brings a brand-new quiz challenge. Test your speed and accuracy against the clock to climb the alumni ranks!',
    },
    {
        targetId: 'tour-season-finale',
        title: '2026 Grand Finale (2 Experiences)',
        icon: '🏆',
        description: 'Relive the full 40-week journey! (1) 🎬 Personal Wrapped Story: your personalized 6-slide recap with attendance, records & certificate. (2) 🌍 Club-Wide Rewind: batch trivia records, rituals, and toughest stumpers!',
        fallbackId: 'tour-leaderboard',
    },
    {
        targetId: 'tour-yaadein-album',
        title: 'Yaadein • यादें Memory Wall',
        icon: '📸',
        description: 'Walk down memory lane in our batch nostalgia gallery! Browse photos and videos, or upload your own favourite moments right from your phone or laptop.',
        fallbackId: 'tour-leaderboard',
    },
    {
        targetId: 'tour-yaadein-album',
        title: 'Yaadein • यादें Memory Wall',
        icon: '📸',
        description: 'Walk down memory lane in our batch nostalgia gallery! Browse photos and videos, or upload your own favourite moments right from your phone or laptop.',
        fallbackId: 'tour-leaderboard',
    },
    {
        targetId: 'tour-leaderboard',
        title: 'Hall of Fame & Leaderboard',
        icon: '🎖️',
        description: 'Check out weekly champions, fastest buzzer-beater times, club stumper-solvers, and see where you rank among all 49 batch contenders.',
    },
    {
        targetId: 'tour-sound-toggle',
        title: 'Sound & Regional Melodies',
        icon: '🎵',
        description: 'Enjoy authentic regional background tunes (Rath Yatra, patriotic themes) and game sounds. Toggle audio on or off anytime with this button.',
    },
];

// 2. Admin Console Tour (/admin/dashboard)
export const ADMIN_STEPS = [
    {
        targetId: 'tour-admin-week',
        tab: 'questions',
        title: 'Active Week & ISO Archives',
        icon: '📅',
        description: 'Select the active week to manage questions and inspect submissions. Past weeks are automatically archive-protected so historical scores stay preserved.',
    },
    {
        targetId: 'tour-admin-quiz-toggle',
        tab: 'settings',
        title: 'Quiz Active Switch',
        icon: '⚡',
        description: 'Toggle the quiz ON or OFF with a single tap. When active, members can take the quiz; when paused, submissions are temporarily held.',
    },
    {
        targetId: 'tour-admin-timer-count',
        tab: 'settings',
        title: 'Timer & Question Count',
        icon: '⏱️',
        description: 'Configure the challenge clock duration (in minutes) and target question count (e.g. 10 or 20 questions) for upcoming challenges.',
    },
    {
        targetId: 'tour-admin-ai-btn',
        tab: 'questions',
        title: 'Gemini AI Quiz Generation',
        icon: '✨',
        description: 'Generate trending topics with Gemini AI, or craft full multiple-choice questions with verified correct answers in seconds.',
    },
    {
        targetId: 'tour-admin-leaderboard',
        tab: 'users',
        title: 'Leaderboard & Member Audit',
        icon: '👥',
        description: 'Review live member submissions, inspect individual submitted answers question-by-question with the Eye icon, and track alumni performance.',
    },
];

// 3. Profile & Certificates Tour (/profile)
export const PROFILE_STEPS = [
    {
        targetId: 'tour-profile-avatar',
        title: 'Profile Photo & Club Icon',
        icon: '📸',
        description: 'Upload your own alumni photo or pick from one of the official UCE87 club icons (Scholar, Lion, Quiz Master, Star).',
    },
    {
        targetId: 'tour-profile-tabs',
        title: '3 Profile Sections',
        icon: '🗂️',
        description: 'Switch between (1) Profile & Account details, (2) 2026 Awards & Certificates, and (3) Stats & Journey analytics anytime.',
    },
    {
        targetId: 'tour-profile-details-form',
        fallbackId: 'tour-profile-details-card',
        tab: 'details',
        title: 'Tab 1: Personal Details & Bio',
        icon: '✏️',
        description: 'Update your display name, city, batch year, and personal bio so fellow alumni can recognize and connect with you.',
    },
    {
        targetId: 'tour-profile-story-banner',
        tab: 'awards',
        optional: true,
        title: 'Tab 2: Your 2026 Wrapped Story',
        icon: '🎬',
        description: 'Tap "Play 2026 Story" to watch your personalized 6-slide animated recap with attendance, speed records, and honors.',
    },
    {
        targetId: 'tour-profile-awards-list',
        tab: 'awards',
        optional: true,
        title: 'Official Special Awards Earned',
        icon: '🏅',
        description: 'Browse every 2026 special award you earned, select one to feature on your certificate, or copy the AI Photo-to-Award prompt.',
    },
    {
        targetId: 'tour-profile-cert-studio',
        tab: 'awards',
        optional: true,
        title: 'Certificate & WhatsApp Studio',
        icon: '🎓',
        description: 'Add an optional portrait photo into the gold frame, switch between Participation and Award certificates, and download high-res keepsakes or WhatsApp Status cards!',
    },
    {
        targetId: 'tour-profile-stats-standing',
        tab: 'stats',
        title: 'Tab 3: Club Quiz Standing',
        icon: '📊',
        description: 'Track your live cumulative points, total weekly challenges played, and current standing on the club leaderboard.',
    },
    {
        targetId: 'tour-profile-stats-marathon',
        tab: 'stats',
        optional: true,
        title: '40-Week Season Marathon Record',
        icon: '⚡',
        description: 'See your official 2026 Playing Style persona, season rank out of 49 contenders, average score, and perfect 10/10s!',
    },
];

// 4. Season Rewind Tour (/rewind)
export const REWIND_STEPS = [
    {
        targetId: 'tour-rewind-tabs',
        title: '3 Season Finale Experiences',
        icon: '🌍',
        description: 'Explore 3 tabs: (1) 2026 Highlights & Rituals, (2) Hall of Fame & Tough Stumpers, and (3) Your Personal Showcase & high-res certificates!',
    },
];

// 5. Yaadein Gallery Tour (/yaadein)
export const YAADEIN_STEPS = [
    {
        targetId: 'tour-yaadein-share',
        title: 'Share a Batch Memory',
        icon: '📸',
        description: 'Tap here to upload your favourite campus or reunion photo or video clip directly from your phone or computer.',
    },
    {
        targetId: 'tour-yaadein-whatsapp',
        title: 'Invite Friends on WhatsApp',
        icon: '📲',
        description: 'Send a one-tap WhatsApp invite to the batch group so more friends can view and contribute their memories.',
    },
    {
        targetId: 'tour-yaadein-filters',
        title: 'All, Photos & Cinema Videos',
        icon: '🎬',
        description: 'Switch between All Memories, Photos only, or Videos — which opens a dedicated Cinema Table view for easy video playback.',
    },
    {
        targetId: 'tour-yaadein-gallery',
        title: 'Memory Wall & Lightbox',
        icon: '🖼️',
        description: 'Tap any photo or video card to open the full-screen Lightbox with arrow-key navigation, likes, and high-res downloads.',
    },
    {
        targetId: 'tour-yaadein-admin',
        optional: true,
        title: 'Admin Moderation Controls',
        icon: '🛡️',
        description: 'As an Admin, filter Pending Approval uploads here, or tap any memory to approve, edit its caption/tag, or remove it.',
    },
];

export function getStepsForRoute(pathname) {
    if (pathname && pathname.startsWith('/admin')) {
        return ADMIN_STEPS;
    }
    if (pathname === '/profile') {
        return PROFILE_STEPS;
    }
    if (pathname === '/rewind') {
        return REWIND_STEPS;
    }
    if (pathname === '/yaadein') {
        return YAADEIN_STEPS;
    }
    return LOUNGE_STEPS;
}

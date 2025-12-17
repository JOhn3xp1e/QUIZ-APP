const Storage = {
    KEYS: {
        PROGRESS: 'java_quiz_progress',
        SETTINGS: 'java_quiz_settings',
        STATS: 'java_quiz_stats',
        HISTORY: 'java_quiz_history'
    },

    get(key, defaultValue) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error reading from localStorage', e);
            return defaultValue;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error writing to localStorage', e);
        }
    },

    // User Progress (XP, Level, Unlocked Achievements)
    getProgress() {
        return this.get(this.KEYS.PROGRESS, {
            xp: 0,
            level: 1,
            stars: 0,
            streak: 0,
            achievements: []
        });
    },

    saveProgress(progress) {
        this.set(this.KEYS.PROGRESS, progress);
    },

    // Settings (Theme, Sound, etc.)
    getSettings() {
        return this.get(this.KEYS.SETTINGS, {
            theme: 'light',
            sound: true,
            vibration: true,
            animations: true
        });
    },

    saveSettings(settings) {
        this.set(this.KEYS.SETTINGS, settings);
    },

    // Statistics (Total questions, correct answers, category performance)
    getStats() {
        return this.get(this.KEYS.STATS, {
            totalQuestionsAnswered: 0,
            correctAnswers: 0,
            gamesPlayed: 0,
            perfectScores: 0,
            categoryStats: {} // { "Java Basics": { total: 10, correct: 8 } }
        });
    },

    saveStats(stats) {
        this.set(this.KEYS.STATS, stats);
    },

    // History (Past quiz results)
    getHistory() {
        return this.get(this.KEYS.HISTORY, []);
    },

    addHistoryItem(item) {
        const history = this.getHistory();
        history.unshift(item); // Add to beginning
        if (history.length > 20) history.pop(); // Keep last 20
        this.set(this.KEYS.HISTORY, history);
    }
};

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswersCount = 0;
let timer;
let timeLeft;
let isPaused = false;
let lifelines = {
    fiftyUsed: false,
    hintUsed: false
};
let currentDifficulty = 'easy';
let userAnswers = []; // For review mode (future)

// Constants
const TIME_PER_QUESTION = 30; // seconds
const XP_PER_CORRECT = 10;
const XP_BONUS_PERFECT = 50;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const questionEl = document.getElementById('question');
const codeSnippetEl = document.getElementById('code-snippet');
const optionsContainer = document.querySelector('.options-container');
const feedbackEl = document.getElementById('feedback');
const feedbackText = document.getElementById('feedback-text');
const explanationText = document.getElementById('explanation-text');
const nextBtn = document.getElementById('next-btn');
const progressEl = document.getElementById('progress');
const progressText = document.getElementById('progress-text');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const fiftyBtn = document.getElementById('fifty-btn');
const hintBtn = document.getElementById('hint-btn');
const pauseBtn = document.getElementById('pause-btn');
const resumeBtn = document.getElementById('resume-btn');
const exitBtn = document.getElementById('exit-btn');
const statsBtn = document.getElementById('stats-btn');
const usernameInput = document.getElementById('username-input');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    UI.init();
    setupEventListeners();
    updateStatsUI();
});

function setupEventListeners() {
    // Difficulty Selection
    document.querySelectorAll('.difficulty-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.difficulty-option').forEach(el => el.classList.remove('selected'));
            option.classList.add('selected');
            currentDifficulty = option.dataset.level;
        });
    });

    // Main Buttons
    document.getElementById('start-btn').addEventListener('click', startQuiz);
    document.getElementById('try-again-btn').addEventListener('click', startQuiz);
    document.getElementById('try-other-btn').addEventListener('click', () => showScreen(startScreen));
    
    // Quiz Controls
    nextBtn.addEventListener('click', nextQuestion);
    pauseBtn.addEventListener('click', pauseQuiz);
    resumeBtn.addEventListener('click', resumeQuiz);
    exitBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to exit? Progress will be lost.')) {
            showScreen(startScreen);
        }
    });

    // Lifelines
    fiftyBtn.addEventListener('click', useFiftyFifty);
    hintBtn.addEventListener('click', useHint);

    // Stats
    statsBtn.addEventListener('click', showStats);
    document.querySelector('.close-modal-btn').addEventListener('click', () => UI.hideModal('stats-modal'));

    // Keyboard Shortcuts
    document.addEventListener('keydown', handleKeyboard);
}

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
    window.scrollTo(0, 0);
}

function startQuiz() {
    // Get Questions
    let allQuestions = [];
    
    if (currentDifficulty === 'mixed') {
        allQuestions = [
            ...quizData.easy,
            ...quizData.medium,
            ...quizData.hard
        ];
    } else if (quizData[currentDifficulty]) {
        allQuestions = [...quizData[currentDifficulty]];
    } else {
        console.error('Invalid difficulty');
        return;
    }
    
    // Shuffle and pick 10 (or 20 as per UI)
    currentQuestions = shuffleArray(allQuestions).slice(0, 10); // Limit to 10 for a quick game
    
    if (currentQuestions.length === 0) {
        alert('No questions available for this difficulty.');
        return;
    }

    // Reset State
    currentQuestionIndex = 0;
    score = 0;
    correctAnswersCount = 0;
    lifelines = { fiftyUsed: false, hintUsed: false };
    userAnswers = [];
    
    // Update UI
    document.getElementById('current-level').textContent = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);
    scoreEl.textContent = '0';
    UI.updateLifelines(false, false);
    
    // Save Username if provided
    const name = usernameInput.value.trim();
    if (name) {
        const progress = Storage.getProgress();
        progress.username = name;
        Storage.saveProgress(progress);
    }

    showScreen(quizScreen);
    loadQuestion();
}

function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Update Progress
    const progressPercent = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progressEl.style.width = `${progressPercent}%`;
    progressText.textContent = `Question ${currentQuestionIndex + 1}/${currentQuestions.length}`;
    
    // Render Question
    questionEl.textContent = question.question;
    document.getElementById('category-badge').textContent = question.category || 'General';
    
    // Code Snippet
    if (question.code) {
        codeSnippetEl.textContent = question.code;
        codeSnippetEl.classList.remove('hidden');
    } else {
        codeSnippetEl.classList.add('hidden');
    }

    // Render Options
    optionsContainer.innerHTML = '';
    question.options.forEach((opt, index) => {
        const btn = document.createElement('div');
        btn.className = 'option slide-in';
        btn.style.animationDelay = `${index * 0.1}s`;
        btn.innerHTML = `<span>${opt}</span>`;
        btn.dataset.index = index;
        btn.addEventListener('click', () => checkAnswer(index));
        optionsContainer.appendChild(btn);
    });

    // Reset UI for new question
    feedbackEl.classList.add('hidden');
    nextBtn.classList.add('hidden');
    optionsContainer.classList.remove('disabled');
    
    // Animation
    questionEl.classList.remove('fade-in');
    void questionEl.offsetWidth; // trigger reflow
    questionEl.classList.add('fade-in');
    
    // Timer
    startTimer();
}

function startTimer() {
    clearInterval(timer);
    timeLeft = TIME_PER_QUESTION;
    timerEl.textContent = formatTime(timeLeft);
    
    timer = setInterval(() => {
        if (!isPaused) {
            timeLeft--;
            timerEl.textContent = formatTime(timeLeft);
            if (timeLeft <= 0) {
                clearInterval(timer);
                handleTimeout();
            }
        }
    }, 1000);
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function handleTimeout() {
    // Treat as wrong answer
    checkAnswer(-1); // -1 indicates timeout
}

function checkAnswer(selectedIndex) {
    clearInterval(timer);
    
    const question = currentQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === question.answer;
    const options = document.querySelectorAll('.option');
    
    // Disable interactions
    options.forEach(opt => {
        opt.classList.add('disabled');
        // Remove click listeners by cloning (simple way) or just relying on CSS pointer-events
        opt.style.pointerEvents = 'none';
    });

    // Highlight Answers
    if (selectedIndex !== -1) {
        if (isCorrect) {
            options[selectedIndex].classList.add('correct');
            score += 10; // Base score
            score += Math.ceil(timeLeft / 5); // Time bonus
            correctAnswersCount++;
            scoreEl.textContent = score;
            
            // Streak logic could go here
        } else {
            options[selectedIndex].classList.add('wrong');
        }
    }
    
    // Always show correct answer
    options[question.answer].classList.add('correct');

    // Show Feedback
    feedbackText.textContent = isCorrect ? 'Correct!' : (selectedIndex === -1 ? 'Time\'s Up!' : 'Incorrect');
    feedbackText.style.color = isCorrect ? 'var(--success)' : 'var(--error)';
    explanationText.textContent = question.explanation;
    feedbackEl.classList.remove('hidden');
    
    // Show Next Button
    nextBtn.classList.remove('hidden');
    
    // Scroll to bottom
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    showScreen(resultsScreen);
    
    // Calculate Stats
    const totalQuestions = currentQuestions.length;
    
    // Update UI
    document.getElementById('final-score').textContent = score;
    document.getElementById('correct-count').textContent = `${correctAnswersCount}/${totalQuestions}`;
    
    // Stars
    const percentage = (score / (totalQuestions * 15)) * 100; // Max score approx 15 per Q (10 base + 5 bonus)
    let stars = 0;
    if (percentage >= 90) stars = 5;
    else if (percentage >= 70) stars = 4;
    else if (percentage >= 50) stars = 3;
    else if (percentage >= 30) stars = 2;
    else stars = 1;
    
    const starsContainer = document.getElementById('stars-container');
    starsContainer.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('i');
        star.className = i < stars ? 'fas fa-star' : 'far fa-star';
        starsContainer.appendChild(star);
    }
    
    // Save Progress
    const progress = Storage.getProgress();
    progress.xp += score;
    progress.level = Math.floor(progress.xp / 100) + 1;
    progress.gamesPlayed = (progress.gamesPlayed || 0) + 1;
    Storage.saveProgress(progress);
    
    // Confetti
    if (stars === 5) {
        UI.triggerConfetti();
        document.getElementById('result-message').textContent = 'Perfect Score! You are a Java Master!';
    } else if (stars >= 3) {
        document.getElementById('result-message').textContent = 'Great job! Keep it up!';
    } else {
        document.getElementById('result-message').textContent = 'Keep practicing! You can do it!';
    }
}

// Lifelines
function useFiftyFifty() {
    if (lifelines.fiftyUsed) return;
    
    const question = currentQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    const wrongIndices = [];
    
    question.options.forEach((_, index) => {
        if (index !== question.answer) wrongIndices.push(index);
    });
    
    // Shuffle wrong indices and take 2
    shuffleArray(wrongIndices).slice(0, 2).forEach(index => {
        options[index].classList.add('hidden');
    });
    
    lifelines.fiftyUsed = true;
    fiftyBtn.disabled = true;
}

function useHint() {
    if (lifelines.hintUsed) return;
    
    const question = currentQuestions[currentQuestionIndex];
    UI.showToast(`Hint: ${question.explanation.split('.')[0]}...`);
    
    lifelines.hintUsed = true;
    hintBtn.disabled = true;
}

// Pause
function pauseQuiz() {
    isPaused = true;
    UI.showModal('pause-modal');
}

function resumeQuiz() {
    isPaused = false;
    UI.hideModal('pause-modal');
}

// Stats
function showStats() {
    const progress = Storage.getProgress();
    const stats = Storage.getStats();
    
    document.getElementById('stats-username').textContent = progress.username || 'Guest';
    document.getElementById('stats-level').textContent = progress.level;
    document.getElementById('stats-xp').textContent = progress.xp;
    document.getElementById('stats-games').textContent = progress.gamesPlayed || 0;
    
    UI.showModal('stats-modal');
}

function updateStatsUI() {
    // Update header stats if needed
}

// Utilities
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function handleKeyboard(e) {
    if (!quizScreen.classList.contains('active')) return;
    
    if (e.key >= '1' && e.key <= '4') {
        const index = parseInt(e.key) - 1;
        const options = document.querySelectorAll('.option');
        if (options[index] && !options[index].classList.contains('disabled')) {
            checkAnswer(index);
        }
    } else if (e.key === 'Enter') {
        if (!nextBtn.classList.contains('hidden')) {
            nextQuestion();
        }
    } else if (e.key === ' ') {
        if (isPaused) resumeQuiz();
        else pauseQuiz();
    }
}

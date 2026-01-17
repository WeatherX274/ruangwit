// Game State
let currentQuestionIndex = 0;
let score = 0;
let quizActive = false;

// DOM Elements
const quizSection = document.getElementById('quiz-container'); // Container to toggle
const startScreen = document.getElementById('quiz-start');
const gameScreen = document.getElementById('quiz-game');
const resultScreen = document.getElementById('quiz-result');

const questionEl = document.getElementById('question-text');
const choicesEl = document.getElementById('choices-container');
const progressEl = document.getElementById('quiz-progress');
const scoreEl = document.getElementById('final-score');
const totalQuestionsEl = document.getElementById('total-questions');

// Start Quiz
function startQuiz() {
    quizActive = true;
    currentQuestionIndex = 0;
    score = 0;

    // Switch Screens
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');

    // Load First Question
    loadQuestion();
}

// Load Question
function loadQuestion() {
    const data = quizData[currentQuestionIndex];

    // Update UI
    questionEl.textContent = `${currentQuestionIndex + 1}. ${data.question}`;
    progressEl.textContent = `ข้อที่ ${currentQuestionIndex + 1} / ${quizData.length}`;
    progressEl.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;

    // Create Buttons
    choicesEl.innerHTML = '';
    data.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'w-full text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-slate-300 hover:text-white hover:border-indigo-500/50';
        btn.innerHTML = `<span class="inline-block w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 text-slate-400">${['A', 'B', 'C', 'D'][index]}</span> ${choice}`;
        btn.onclick = () => checkAnswer(index, btn);
        choicesEl.appendChild(btn);
    });
}

// Check Answer
function checkAnswer(selectedIndex, btn) {
    const correctIndex = quizData[currentQuestionIndex].correct;
    const buttons = choicesEl.querySelectorAll('button');

    // Disable all buttons
    buttons.forEach(b => b.onclick = null);

    if (selectedIndex === correctIndex) {
        score++;
        btn.classList.add('bg-emerald-500/20', 'border-emerald-500/50', 'text-emerald-300');
        btn.querySelector('span').classList.replace('bg-slate-700', 'bg-emerald-500');
        btn.querySelector('span').classList.add('text-white');
    } else {
        btn.classList.add('bg-red-500/20', 'border-red-500/50', 'text-red-300');
        btn.querySelector('span').classList.replace('bg-slate-700', 'bg-red-500');
        // Highlight correct one
        const correctBtn = buttons[correctIndex];
        correctBtn.classList.add('bg-emerald-500/20', 'border-emerald-500/50', 'text-emerald-300');
        correctBtn.querySelector('span').classList.replace('bg-slate-700', 'bg-emerald-500');
    }

    // Next Question Logic
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

// Show Result
function showResult() {
    gameScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    scoreEl.textContent = score;
    totalQuestionsEl.textContent = quizData.length;

    // Feedback Message
    const percentage = (score / quizData.length) * 100;
    const title = document.getElementById('result-title');
    if (percentage >= 80) title.textContent = "สุดยอดไปเลย! 🏆";
    else if (percentage >= 50) title.textContent = "ทำได้ดีมาก! 👍";
    else title.textContent = "พยายามต่อไปนะ! 💪";
}

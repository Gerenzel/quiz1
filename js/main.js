const questions = [
    { text: "Столица Японии?", options: ["Хиросима", "Токио", "Киото"], correct: 1 },
    { text: "Самое быстрое животное?", options: ["Лань", "Ягуар", "Гепард"], correct: 2 },
    { text: "Сколько будет 6 × 7?", options: ["42", "47", "49"], correct: 0 },
    { text: "Столица Италии?", options: ["Рим", "Флоренция", "Вашингтон"], correct: 0 },
    { text: "Сколько будет 6 × 3?", options: ["19", "20", "18"], correct: 2 },
    { text: "Столица Южной Кореи?", options: ["Пусан", "Инчхон", "Сеул"], correct: 2 },
    { text: "Сколько будет 5 + 7?", options: ["19", "12", "18"], correct: 1 },
    { text: "Столица Китая?", options: ["Гуанчжоу", "Шанхай", "Пекин"], correct: 2 },
    { text: "Самое глубокое озеро в мире?", options: ["Нил", "Байкал", "Ладожское"], correct: 1 },
    { text: "Самая большая планета?", options: ["Земля", "Юпитер", "Венера"], correct: 1 }
];

let currentQuestionIndex = 0;
let userAnswers = new Array(10).fill(null);
let isQuizFinished = false;

const questionText = document.getElementById('questionText');
const answersList = document.getElementById('answersList');
const progressBarFill = document.getElementById('progressBarFill');
const progressText = document.getElementById('progressText');
const restartBtn = document.getElementById('restartBtn');
const resultsBtn = document.getElementById('resultsBtn');
const quizBlock = document.getElementById('quizBlock');
const resultBlock = document.getElementById('resultBlock');
const resultScore = document.getElementById('resultScore');
const resultDetails = document.getElementById('resultDetails');

function updateProgressBar() {
    if (isQuizFinished) {
        progressBarFill.style.width = '100%';
        progressText.textContent = 'Викторина завершена!';
        return;
    }
    const percent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBarFill.style.width = `${percent}%`;
    progressText.textContent = `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`;
}

function highlightAnswers(selectedIndex, correctIndex) {
    const answerElements = document.querySelectorAll('.answer-item');
    answerElements.forEach(el => el.classList.remove('correct', 'wrong'));
    answerElements[correctIndex].classList.add('correct');
    if (selectedIndex !== correctIndex) {
        answerElements[selectedIndex].classList.add('wrong');
    }
}

function renderCurrentQuestion() {
    if (isQuizFinished) return;
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.text;
    answersList.innerHTML = '';
    
    question.options.forEach((option, idx) => {
        const answerDiv = document.createElement('div');
        answerDiv.classList.add('answer-item');
        answerDiv.textContent = `${String.fromCharCode(65+idx)}. ${option}`;
        
        const userAnswer = userAnswers[currentQuestionIndex];
        if (userAnswer !== null) {
            answerDiv.classList.add('disabled');
            if (idx === question.correct) answerDiv.classList.add('correct');
            if (idx === userAnswer && userAnswer !== question.correct) answerDiv.classList.add('wrong');
        }
        
        answerDiv.addEventListener('click', () => {
            if (userAnswers[currentQuestionIndex] !== null || isQuizFinished) return;
            userAnswers[currentQuestionIndex] = idx;
            highlightAnswers(idx, question.correct);
            document.querySelectorAll('.answer-item').forEach(el => el.classList.add('disabled'));
            
            if (currentQuestionIndex === questions.length - 1) {
                isQuizFinished = true;
                updateProgressBar();
                resultsBtn.style.display = 'block';
            } else {
                setTimeout(() => {
                    currentQuestionIndex++;
                    renderCurrentQuestion();
                    updateProgressBar();
                }, 600);
            }
        });
        answersList.appendChild(answerDiv);
    });
}

function calculateScore() {
    let correctCount = 0;
    questions.forEach((question, idx) => {
        if (userAnswers[idx] === question.correct) correctCount++;
    });
    return correctCount;
}

function showResults() {
    if (!isQuizFinished) return;
    quizBlock.style.display = 'none';
    resultBlock.style.display = 'block';
    resultsBtn.style.display = 'none';
    
    const correctCount = calculateScore();
    const total = questions.length;
    const percentage = Math.round((correctCount / total) * 100);
    
    let gradeText = '';
    if (percentage >= 90) gradeText = 'Отлично!';
    else if (percentage >= 70) gradeText = 'Хорошо!';
    else if (percentage >= 50) gradeText = 'Неплохо!';
    else gradeText = 'Попробуй ещё!';
    
    resultScore.innerHTML = `Правильных: ${correctCount} из ${total}<br>${percentage}%<br>${gradeText}`;
    
    let detailsHtml = '<h3>Разбор вопросов:</h3>';
    questions.forEach((question, idx) => {
        const userAnswerIndex = userAnswers[idx];
        const isCorrect = (userAnswerIndex === question.correct);
        const userAnswerText = (userAnswerIndex !== null) ? question.options[userAnswerIndex] : 'Нет ответа';
        const correctAnswerText = question.options[question.correct];
        const statusClass = isCorrect ? 'correct-result' : 'wrong-result';
        const statusIcon = isCorrect ? '✅' : '❌';
        
        detailsHtml += `
            <div class="result-question-item ${statusClass}">
                <strong>Вопрос ${idx+1}:</strong> ${question.text}<br>
                ${statusIcon} <strong>Ваш ответ:</strong> ${userAnswerText}<br>
                <strong>Правильный:</strong> ${correctAnswerText}
            </div>
        `;
    });
    resultDetails.innerHTML = detailsHtml;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    userAnswers = new Array(10).fill(null);
    isQuizFinished = false;
    resultBlock.style.display = 'none';
    quizBlock.style.display = 'block';
    resultsBtn.style.display = 'none';
    renderCurrentQuestion();
    updateProgressBar();
}

restartBtn.addEventListener('click', restartQuiz);
resultsBtn.addEventListener('click', showResults);
renderCurrentQuestion();
updateProgressBar();
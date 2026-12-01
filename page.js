// Quiz Questions (Array of Objects)
const questions = [
    {
        question: "Who is the current CM of tamil nadu?",
        answers: [
            { text: "J. Jayalalitha", correct: false },
            { text: "M. Karunanidhi", correct: false },
            { text: "M.K. Stalin", correct: false },
            { text: "C. Joseph Vijay", correct: true }
        ]
    },

    {
        question: "Which body conducts the Tamil Nadu Assembly elections?",
        answers: [
            { text: "Supreme Court", correct: false },
            { text: "Election Commission of India", correct: true },
            { text: "Rajya Sabha", correct: false },
            { text: "Lok Sabha", correct: false }
        ]
    },

    {
        question: "How many seats are there in the Tamil Nadu Legislative Assembly?",
        answers: [
            { text: "224", correct: false },
            { text: "230", correct: false },
            { text: "234", correct: true },
            { text: "245", correct: false }
        ]
    },

    {
        question: "What is the name of CM joseph vijay's political party?",
        answers: [
            { text: "TVK", correct: true },
            { text: "DMK", correct: false },
            { text: "ADMK", correct: false },
            { text: "NTK", correct: false }
        ]
    },

    {
        question: "How many years joseph vijay takes to become CM?",
        answers: [
            { text: "10", correct: false },
            { text: "15", correct: false },
            { text: "2", correct: true },
            { text: "8", correct: false }
        ]
    }
];

// DOM Elements
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const startBtn = document.getElementById("start-btn");
const loadingScreen = document.getElementById("loading-screen");
const timerElement = document.getElementById("timer");

// Variables

let currentQuestionIndex = 0;
let score = 0;

/////// +-
startBtn.addEventListener("click", () => {
    startScreen.style.display = "none";
    loadingScreen.style.display = "block";
    let count = 3;
    loadingScreen.innerHTML = `<h2>${count}</h2>`;
    let countdown = setInterval(() => {
        count--;
        if (count > 0) {
            loadingScreen.innerHTML = `<h2>${count}</h2>`;
        } else {
            clearInterval(countdown);
            loadingScreen.style.display = "none";
            quizScreen.style.display = "block";
            startQuiz();
        }
    }, 1000);
});
/////////


// Start Quiz

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

// timer variables
let timer;
let timeLeft;

//function
function startTimer(seconds) {
    clearInterval(timer);
    timeLeft = seconds;
    timerElement.innerHTML = "Time Left:" + timeLeft + "s";
    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerHTML = "Time Left:" + timeLeft + "s";
        if (timeLeft <= 0) {
            clearInterval(timer);
            // Disable all buttons
            Array.from(answerButtons.children).forEach(button => {
                if (button.dataset.correct === "true") {
                    button.style.background = "green";
                    button.style.color = "white";
                }
                button.disabled = true;
            });
            nextButton.style.display = "block";
        }
    }, 1000);
}

// Show Question

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML =
        (currentQuestionIndex + 1) + ". " + currentQuestion.question;
    // Loop through answers
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        // Event Handling
        button.addEventListener("click", selectAnswer);
    });
    startTimer(10);
}

// Remove old buttons

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// Check Answer

function selectAnswer(e) {
    clearInterval(timer);
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    console.log("Selected Answer:", selectedBtn.innerHTML);
    console.log("Correct:", isCorrect);
    // Condition
    if (isCorrect) {
        selectedBtn.style.background = "green";
        selectedBtn.style.color = "white";
        score++;
    } else {
        selectedBtn.style.background = "red";
        selectedBtn.style.color = "white";
    }
    // Loop
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.style.background = "green";
            button.style.color = "white";
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

// Final Result

function showScore() {
    resetState();
    questionElement.classList.add("score-animation");
    let message = "";
    let color="";
    if (score > 3) {
        message = "🎉 Congratulations!";
        color="green";
    }
    else if (score === 3) {
        message = "🙂 Better Luck Next Time!";
        color="orange";
    }
    else {
        message = "😔 Oops! Sorry, Play Again!";
        color="red";
    }
    questionElement.innerHTML = `
        <h2 style="font-size:40px; color:${color};">${message}</h2>
        <h3>Your Score</h3>
        <h1>${score} / ${questions.length}</h1>
    `;
    questionElement.style.textAlign = "center";
    timerElement.style.display = "none";
    localStorage.setItem("QuizScore", score);
    nextButton.innerHTML = "Restart";
    nextButton.style.display = "block";
}

// Next Button

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }
    else {
        showScore();
    }
}

// Next Button Event

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

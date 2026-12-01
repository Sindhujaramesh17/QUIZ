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

// Variables

let currentQuestionIndex = 0;
let score = 0;

// Start Quiz

startQuiz();

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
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
    questionElement.innerHTML =
        `You scored ${score} out of ${questions.length}!`;
    // Local Storage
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

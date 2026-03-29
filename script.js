const allQuestions = [
    { question: "Capital of India?", answers: ["Mumbai", "Delhi", "Chennai", "Kolkata"], correct: 1 },
    { question: "Red Planet?", answers: ["Earth", "Mars", "Jupiter", "Venus"], correct: 1 },
    { question: "5 + 5?", answers: ["8", "9", "10", "11"], correct: 2 },
    { question: "Largest ocean?", answers: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
    { question: "HTML stands for?", answers: ["Hyper Text Markup Language", "HighText", "Machine Language", "None"], correct: 0 },
    { question: "National animal of India?", answers: ["Lion", "Tiger", "Elephant", "Dog"], correct: 1 },
    { question: "Fastest animal?", answers: ["Lion", "Tiger", "Cheetah", "Horse"], correct: 2 },
    { question: "Square root of 49?", answers: ["6", "7", "8", "9"], correct: 1 },
    { question: "Water formula?", answers: ["H2O", "CO2", "O2", "NaCl"], correct: 0 },
    { question: "Founder of Microsoft?", answers: ["Jobs", "Gates", "Musk", "Zuckerberg"], correct: 1 }
    // 👉 You can paste your 60+ questions here
];

let questions = [];
let currentQuestion = 0;
let score = 0;
let totalQuestions = 0;
let userName = "";
let regdNo = "";

function startQuiz() {
    userName = document.getElementById("name").value;
    regdNo = document.getElementById("regd").value;
    totalQuestions = parseInt(document.getElementById("qcount").value);

    if (!userName || !regdNo) {
        alert("Please enter Name and Registration Number");
        return;
    }

    // Shuffle and pick limited questions
    questions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, totalQuestions);

    document.getElementById("start-screen").style.display = "none";
    document.getElementById("quiz-screen").style.display = "block";

    document.getElementById("user-info").textContent =
        `Name: ${userName} | Regd No: ${regdNo}`;

    loadQuestion();
}

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = `Q${currentQuestion + 1}: ${q.question}`;
    answersEl.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index);
        answersEl.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const correct = questions[currentQuestion].correct;
    const buttons = answersEl.querySelectorAll("button");

    buttons.forEach((btn, index) => {
        if (index === correct) btn.classList.add("correct");
        else if (index === selected) btn.classList.add("wrong");
    });

    if (selected === correct) score++;
}

nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }
};

function showScore() {
    questionEl.textContent = "Quiz Finished!";
    answersEl.innerHTML = "";
    nextBtn.style.display = "none";

    scoreEl.innerHTML = `
    Name: ${userName} <br>
    Regd No: ${regdNo} <br>
    Score: ${score}/${questions.length}
  `;
}
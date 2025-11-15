const questions = [
  {
    question: "What is 2 + 3?",
    answers: [
      { text: "4", correct: false },
      { text: "5", correct: true },
      { text: "6", correct: false },
    ],
  },
  {
    question: "Which language runs in the browser?",
    answers: [
      { text: "Python", correct: false },
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false },
    ],
  },
  {
    question: "HTML stands for?",
    answers: [
      { text: "HyperText Markup Language", correct: true },
      { text: "Hyper Tool Multi Language", correct: false },
      { text: "Home Tool Markup Language", correct: false },
    ],
  },
  {
    question: "what's my name?",
    answers: [
      { text: "Abdelrahman Moharram", correct: true },
      { text: "3bdoabk", correct: true },
      { text: "Alice Ross", correct: false },
      { text: "Donald Trump", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheets", correct: false },
      { text: "Creative Style Sheets", correct: false },
    ],
  },
  {
    question: "Which is not a programming language?",
    answers: [
      { text: "HTML", correct: true },
      { text: "Python", correct: false },
      { text: "Java", correct: false },
    ],
  },
  {
    question: "What does JSON stand for?",
    answers: [
      { text: "JavaScript Object Notation", correct: true },
      { text: "Java Source Open Network", correct: false },
      { text: "JavaScript Online Network", correct: false },
    ],
  },
  {
  question: "Which company developed the React library?",
    answers: [
      { text: "Google", correct: false },
      { text: "Facebook (meta)", correct: true },
      { text: "Microsoft", correct: false },
    ],
  },
];


const nameInput = document.getElementById("name-input");
const startBtn = document.getElementById("start-btn");
const nameContainer = document.getElementById("name-input-container");
const quizContainer = document.getElementById("quiz");
const questionContainer = document.getElementById("question-container");
const answersContainer = document.getElementById("answers-container");
const nextBtn = document.getElementById("next-btn");
const resultDiv = document.getElementById("result");
const gradeText = document.getElementById("grade");
const restartBtn = document.getElementById("restart-btn");
const downloadBtn = document.getElementById("download-btn");

let currentQuestionIndex = 0;
let score = 0;
let currentUserName = "";

// Ensure initial UI state
quizContainer.classList.add("hidden");
resultDiv.classList.add("hidden");
nextBtn.classList.add("hidden");
downloadBtn.disabled = true;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultDiv.classList.add("hidden");
  nameContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  nextBtn.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  const question = questions[currentQuestionIndex];
  questionContainer.innerText = question.question;


  // we will store the answer in local storage 
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;
    button.dataset.index = index;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });

  // focus first answer for keyboard users
  setTimeout(() => {
    const first = answersContainer.querySelector("button");
    if (first) first.focus();
  }, 0);
}

function resetState() {
  answersContainer.innerHTML = "";
  nextBtn.classList.add("hidden");
}

function selectAnswer(e) {
  const selectedBtn = e.currentTarget;
  const isCorrect = selectedBtn.dataset.correct === "true";

  const allButtons = answersContainer.querySelectorAll("button");
  allButtons.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
      if (!btn.innerText.includes("✔")) btn.innerText += " ✔️";
    }
  });

  if (!isCorrect) {
    selectedBtn.classList.add("wrong");
    if (!selectedBtn.innerText.includes("❌")) selectedBtn.innerText += " ❌";
  } else {
    score++;
  }

  nextBtn.classList.remove("hidden");
  nextBtn.focus();
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

startBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (!name) {
    alert("Please enter your name to start the quiz.");
    nameInput.focus();
    return;
  }
  currentUserName = name;
  startQuiz();
});

function showResult() {
  quizContainer.classList.add("hidden");
  resultDiv.classList.remove("hidden");
  const grade = Math.round((score / questions.length) * 10);
  const percent = Math.round((score / questions.length) * 100);
  gradeText.innerText = `${currentUserName} — ${grade}/10 (${percent}%)`;
  downloadBtn.disabled = false;
}

// Download result as a text file
downloadBtn.addEventListener("click", () => {
  if (resultDiv.classList.contains("hidden")) return;
  const grade = gradeText.innerText;
  const now = new Date().toLocaleString();
  const content = `Name: ${currentUserName}\nScore: ${score} / ${questions.length}\n${grade}\nDate: ${now}`;
  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${currentUserName.replace(/\s+/g, "_")}_grade.txt`;
  link.click();
});

restartBtn.addEventListener("click", () => {
  // reset to initial state
  resultDiv.classList.add("hidden");
  quizContainer.classList.add("hidden");
  nameContainer.classList.remove("hidden");
  nameInput.value = "";
  nameInput.focus();
  currentQuestionIndex = 0;
  score = 0;
  downloadBtn.disabled = true;
});

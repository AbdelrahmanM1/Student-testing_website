// I AM LAZY SO AI MADE THIS, AND I KNOW THIS IS A SHIT CODE, ANYONE CAN CHEAT AND CHOOSE THE RIGHT ANSWERS BUT I AM LAZY, SO YES I HATE AI
const questions = [
  {
    question: "What is 2 + 3?",
    answers: [
      { text: "4", correct: false },
      { text: "5", correct: true }, // here this a bullshit
      { text: "6", correct: false },
    ],
  },
  {
    question: "Which language runs in the browser?",
    answers: [
      { text: "Python", correct: false },
      { text: "JavaScript", correct: true }, // and this is bullshit as well
      { text: "C++", correct: false },
    ],
  },
  {
    question: "HTML stands for?",
    answers: [
      { text: "HyperText Markup Language", correct: true }, // and this as well bullShit
      { text: "Hyper Tool Multi Language", correct: false },
      { text: "Home Tool Markup Language", correct: false },
    ],
  },
];


// WOW! AMAZING CONSTANTS FOR DOM 
const questionContainer = document.getElementById("question-container");
const answersContainer = document.getElementById("answers-container");
const nextBtn = document.getElementById("next-btn");
const resultDiv = document.getElementById("result");
const gradeText = document.getElementById("grade");
const restartBtn = document.getElementById("restart-btn");


// I LIKE THIS BUT I STILL HATE AI
let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultDiv.classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  const question = questions[currentQuestionIndex];
  questionContainer.innerText = question.question;

  question.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("answer-btn");
    button.addEventListener("click", () => selectAnswer(answer));
    answersContainer.appendChild(button);
  });
}

function resetState() {
  answersContainer.innerHTML = "";
  nextBtn.style.display = "none";
}

function selectAnswer(answer) {
  if (answer.correct) score++;
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultDiv.classList.remove("hidden");
  const grade = Math.round((score / questions.length) * 10);
  gradeText.innerText = `${grade}/10`;
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();


// WOW THIS CODE IS REALLY SHITTY BUT I AM LAZY SO YES AI HELPED ME TO MAKE THIS
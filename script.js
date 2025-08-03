const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
    answer: "New Delhi"
  },
  {
    question: "Who wrote the Harry Potter series?",
    options: ["J.K. Rowling", "Mark Twain", "Ernest Hemingway", "Agatha Christie"],
    answer: "J.K. Rowling"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Venus", "Mars", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "What is the full form of HTML?",
    options: ["Hyper Text Markup Language", "High Text Mark Language", "Hyper Tabular Mark Language", "None"],
    answer: "Hyper Text Markup Language"
  }
];

let currentIndex = 0;
let score = 0;
let timeLeft = 10;
let timerId;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  clearInterval(timerId);
  const current = questions[currentIndex];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", () => selectOption(btn, current.answer));
    optionsEl.appendChild(btn);
  });

  // Progress bar update
  const progress = ((currentIndex) / questions.length) * 100;
  document.getElementById("progress-bar").style.width = `${progress}%`;

  // Reset and start timer
  timeLeft = 10;
  document.getElementById("timer").textContent = `⏳ ${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `⏳ ${timeLeft}s`;
    if (timeLeft === 0) {
      clearInterval(timerId);
      Array.from(optionsEl.children).forEach(b => b.disabled = true);
      nextBtn.style.display = "block";
    }
  }, 1000);
}

function selectOption(btn, correctAnswer) {
  clearInterval(timerId);
  Array.from(optionsEl.children).forEach(b => {
    b.disabled = true;
    if (b.textContent === correctAnswer) {
      b.style.backgroundColor = "#b3ffb3";
    }
  });

  if (btn.textContent === correctAnswer) {
    btn.style.backgroundColor = "#b3ffb3";
    score++;
    document.getElementById("correct-sound").play();
  } else {
    btn.style.backgroundColor = "#ffb3b3";
    document.getElementById("wrong-sound").play();
  }

  nextBtn.style.display = "block";
}

function nextQuestion() {
  clearInterval(timerId);
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    showScore();
  }
}

function showScore() {
  questionEl.textContent = `🎉 You scored ${score} out of ${questions.length}`;
  optionsEl.innerHTML = "";
  document.getElementById("timer").textContent = "";
  document.getElementById("progress-bar").style.width = "100%";
  nextBtn.style.display = "none";
  restartBtn.style.display = "block";
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  restartBtn.style.display = "none";
  loadQuestion();
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// Initialize
loadQuestion();

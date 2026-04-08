const questions = [
  {
    question: "What is the capital of Japan?",
    choices: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
    answer: "Tokyo",
  },
  {
    question: "How many planets are in our solar system?",
    choices: ["7", "8", "9", "10"],
    answer: "8",
  },
  {
    question: "What is the largest ocean on Earth?",
    choices: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "Pacific",
  },
  {
    question: "Who painted the Mona Lisa?",
    choices: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"],
    answer: "Leonardo da Vinci",
  },
  {
    question: "What is the chemical symbol for water?",
    choices: ["WA", "H2O", "HO2", "OW"],
    answer: "H2O",
  },
  {
    question: "Which country is the largest in the world by area?",
    choices: ["China", "USA", "Canada", "Russia"],
    answer: "Russia",
  },
  {
    question: "How many sides does a hexagon have?",
    choices: ["5", "6", "7", "8"],
    answer: "6",
  },
  {
    question: "What language is most spoken in the world?",
    choices: ["English", "Hindi", "Spanish", "Mandarin Chinese"],
    answer: "Mandarin Chinese",
  },
  {
    question: "What is the fastest land animal?",
    choices: ["Lion", "Horse", "Cheetah", "Leopard"],
    answer: "Cheetah",
  },
  {
    question: "In what year did World War II end?",
    choices: ["1943", "1944", "1945", "1946"],
    answer: "1945",
  },
];

let currentIndex = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionCounter = document.getElementById("questionCounter");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const choicesContainer = document.getElementById("choicesContainer");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

const resultEmoji = document.getElementById("resultEmoji");
const resultTitle = document.getElementById("resultTitle");
const resultScore = document.getElementById("resultScore");
const resultMessage = document.getElementById("resultMessage");

function showQuestion() {
  answered = false;
  feedback.textContent = "";
  nextBtn.classList.add("hidden");

  const current = questions[currentIndex];

  questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;

  questionText.textContent = current.question;

  choicesContainer.innerHTML = "";

  current.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.classList.add("choice");
    btn.addEventListener("click", () => selectAnswer(btn, choice));
    choicesContainer.appendChild(btn);
  });
}

function selectAnswer(btn, choice) {
  if (answered) return; // if already answered, do nothing
  answered = true; // lock it

  const correct = questions[currentIndex].answer;

  if (choice === correct) {
    btn.classList.add("correct");
    feedback.textContent = "✅ Correct!";
    feedback.style.color = "#2ecc71";
    score++;
  } else {
    btn.classList.add("wrong");
    feedback.textContent = `❌ Wrong! The answer is: ${correct}`;
    feedback.style.color = "#e74c3c";

    // highlight the correct answer in green
    const allChoices = document.querySelectorAll(".choice");
    allChoices.forEach((c) => {
      if (c.textContent === correct) c.classList.add("correct");
    });
  }

  nextBtn.classList.remove("hidden"); // show Next button
}

nextBtn.addEventListener("click", () => {
  currentIndex++; // move to next question

  if (currentIndex < questions.length) {
    showQuestion(); // show next question
  } else {
    showResults(); // no more questions, show results!
  }
});

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  // fill the progress bar to 100%
  progressFill.style.width = "100%";

  resultScore.textContent = `You got ${score} out of ${questions.length}!`;

  // show different message based on score
  if (score === questions.length) {
    resultEmoji.textContent = "🏆";
    resultTitle.textContent = "Perfect Score!";
    resultMessage.textContent = "You're a genius!";
  } else if (score >= 7) {
    resultEmoji.textContent = "🎉";
    resultTitle.textContent = "Great job!";
    resultMessage.textContent = "You really know your stuff!";
  } else if (score >= 5) {
    resultEmoji.textContent = "😊";
    resultTitle.textContent = "Not bad!";
    resultMessage.textContent = "A little more studying and you'll ace it!";
  } else {
    resultEmoji.textContent = "📚";
    resultTitle.textContent = "Keep learning!";
    resultMessage.textContent = "Don't give up — try again!";
  }
}

document.getElementById("startBtn").addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion(); // show first question
});

document.getElementById("retryBtn").addEventListener("click", () => {
  // reset everything
  currentIndex = 0;
  score = 0;
  answered = false;

  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
});

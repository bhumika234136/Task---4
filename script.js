function showProject(type) {
  const output = document.getElementById("project-output");
  if (!output) return;

  if (type === "todo") {
    output.innerHTML = `
      <h3>📝 To-Do List</h3>
      <input type="text" id="todo-input" placeholder="Add a task">
      <button onclick="addTask()">Add</button>
      <ul id="todo-list"></ul>
    `;
  }

  else if (type === "quiz") {
    output.innerHTML = `
      <h3>❓ Quiz</h3>
      <div id="quiz-container"></div>
      <p id="timer">Timer: 30s</p>
      <div id="quiz-result"></div>
      <button onclick="restartQuiz()">Restart Quiz</button>
    `;
    startQuiz();
  }

  else if (type === "contact") {
    output.innerHTML = `
      <h3>📬 Contact Me</h3>
      <form onsubmit="submitContactForm(event)">
        <input type="text" placeholder="Your Name" required>
        <input type="email" placeholder="Your Email" required>
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send</button>
      </form>
    `;
  }

  else if (type === "joke") {
    output.innerHTML = `
      <h3>😂 Joke Generator</h3>
      <button onclick="getJoke()">Get a Joke</button>
      <p id="joke-output"></p>
    `;
  }
}

// ✅ To-Do List
function addTask() {
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");
  if (input.value.trim() !== "") {
    const li = document.createElement("li");
    li.textContent = input.value;
    li.onclick = () => li.remove();
    list.appendChild(li);
    input.value = "";
  }
}

// ✅ Quiz
const quizData = [
  { question: "What does HTML stand for?", answer: "HyperText Markup Language", options: ["HyperText Markup Language", "Home Tool Markup Language", "HyperTool Multi Language"] },
  { question: "What does CSS do?", answer: "Style web pages", options: ["Program logic", "Style web pages", "Fetch data"] },
  { question: "Which tag is used for JavaScript?", answer: "<script>", options: ["<js>", "<javascript>", "<script>"] },
  { question: "What is 2 + 2 * 2?", answer: "6", options: ["8", "4", "6"] }
];
let quizIndex = 0, score = 0, quizTimer;

function startQuiz() {
  quizIndex = 0;
  score = 0;
  startTimer(30);
  loadQuestion();
}

function loadQuestion() {
  const quizContainer = document.getElementById("quiz-container");
  const current = quizData[quizIndex];

  quizContainer.innerHTML = `
    <p><strong>Q${quizIndex + 1}:</strong> ${current.question}</p>
    ${current.options.map(opt => `
      <button onclick="checkAnswer('${opt}')">${opt}</button>
    `).join('')}
  `;
}

function checkAnswer(selected) {
  if (selected === quizData[quizIndex].answer) score++;
  quizIndex++;
  if (quizIndex < quizData.length) {
    loadQuestion();
  } else {
    clearInterval(quizTimer);
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz-container").innerHTML = "";
  document.getElementById("quiz-result").textContent = 'You scored ${score} out of ${quizData.length}';
}

function restartQuiz() {
  startQuiz();
}

// ✅ Timer
function startTimer(seconds) {
  let time = seconds;
  const timerEl = document.getElementById("timer");
  quizTimer = setInterval(() => {
    time--;
    timerEl.textContent = 'Timer: ${time}s';
    if (time <= 0) {
      clearInterval(quizTimer);
      showResult();
    }
  }, 1000);
}

// ✅ Joke API
function getJoke() {
  fetch("https://icanhazdadjoke.com/", {
    headers: { Accept: "application/json" }
  })
  .then(res => res.json())
  .then(data => {
    document.getElementById("joke-output").textContent = data.joke;
  });
}

// ✅ Contact form submission
function submitContactForm(e) {
  e.preventDefault();
  alert("Thanks for contacting me! ✅");
}
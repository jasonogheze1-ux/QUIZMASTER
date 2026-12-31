
/* ==========================================
   QUIZMASTER
   Learn. Play. Level Up.
   Main JavaScript Engine
========================================== */

const $ = (id) => document.getElementById(id);

// ==========================================
// STUDENT DATA
// ==========================================

const STORAGE_KEY = "quizmaster_student_data";

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (saved && typeof saved === "object") {
      return {
        name: saved.name || "Student",
        level: saved.level || "JSS",
        coins: Number.isFinite(saved.coins) ? saved.coins : 100,
        quizzes: Number.isFinite(saved.quizzes) ? saved.quizzes : 0,
        totalCorrect: Number.isFinite(saved.totalCorrect) ? saved.totalCorrect : 0,
        totalQuestions: Number.isFinite(saved.totalQuestions) ? saved.totalQuestions : 0,
        streak: Number.isFinite(saved.streak) ? saved.streak : 0,
        lastPlayed: saved.lastPlayed || "",
        achievements: Array.isArray(saved.achievements) ? saved.achievements : [],
        bestScore: Number.isFinite(saved.bestScore) ? saved.bestScore : 0,
        sound: saved.sound !== false,
        theme: saved.theme === "light" ? "light" : "dark"
      };
    }
  } catch (error) {
    console.warn("Could not load saved progress.", error);
  }

  return {
    name: "Student",
    level: "JSS",
    coins: 100,
    quizzes: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    streak: 0,
    lastPlayed: "",
    achievements: [],
    bestScore: 0,
    sound: true,
    theme: "dark"
  };
}

let student = loadData();

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(student));
}

// ==========================================
// QUESTION BANK
// ==========================================

// Questions are labelled by level.
// Add more questions here as the project grows.

const questionBank = [

  // MATHEMATICS

  {
    subject: "Mathematics",
    level: "JSS",
    difficulty: "easy",
    question: "What is 25 + 37?",
    options: ["52", "62", "72", "60"],
    answer: 1,
    hint: "Add the tens and units separately.",
    explanation: "25 + 37 = 62."
  },
  {
    subject: "Mathematics",
    level: "JSS",
    difficulty: "medium",
    question: "What is the area of a rectangle with length 8 cm and width 5 cm?",
    options: ["13 cm²", "26 cm²", "40 cm²", "45 cm²"],
    answer: 2,
    hint: "Multiply the length by the width.",
    explanation: "Area of a rectangle = length × width = 8 × 5 = 40 cm²."
  },
  {
    subject: "Mathematics",
    level: "SSS",
    difficulty: "medium",
    question: "Solve: 3x + 5 = 20.",
    options: ["3", "5", "7", "10"],
    answer: 1,
    hint: "Subtract 5 from both sides first.",
    explanation: "3x = 15, so x = 5."
  },
  {
    subject: "Mathematics",
    level: "SSS",
    difficulty: "hard",
    question: "What is the derivative of x²?",
    options: ["x", "2x", "x³", "2"],
    answer: 1,
    hint: "Use the power rule of differentiation.",
    explanation: "The power rule gives d(xⁿ)/dx = nxⁿ⁻¹. Therefore, the derivative is 2x."
  },

  // ENGLISH

  {
    subject: "English",
    level: "JSS",
    difficulty: "easy",
    question: "Which word is a noun?",
    options: ["Quickly", "Beautiful", "Teacher", "Running"],
    answer: 2,
    hint: "A noun names a person, place, animal or thing.",
    explanation: "Teacher is a noun because it names a person."
  },
  {
    subject: "English",
    level: "JSS",
    difficulty: "medium",
    question: "What is the opposite of 'ancient'?",
    options: ["Old", "Modern", "Historic", "Traditional"],
    answer: 1,
    hint: "Think of something that is new rather than old.",
    explanation: "Modern is the opposite of ancient."
  },
  {
    subject: "English",
    level: "SSS",
    difficulty: "medium",
    question: "Which figure of speech gives human qualities to non-human things?",
    options: ["Simile", "Irony", "Personification", "Hyperbole"],
    answer: 2,
    hint: "Think of a sentence like 'The wind whispered'.",
    explanation: "Personification gives human qualities or actions to non-human things."
  },
  {
    subject: "English",
    level: "SSS",
    difficulty: "hard",
    question: "What is the grammatical name of the underlined clause in: 'I know that he is honest'?",
    options: ["Noun clause", "Adverbial clause", "Relative clause", "Main clause"],
    answer: 0,
    hint: "The clause functions as the object of the verb 'know'.",
    explanation: "That he is honest is a noun clause functioning as the object of 'know'."
  },

  // CHEMISTRY

  {
    subject: "Chemistry",
    level: "JSS",
    difficulty: "easy",
    question: "What is the chemical symbol for water?",
    options: ["CO₂", "H₂O", "O₂", "NaCl"],
    answer: 1,
    hint: "Water contains hydrogen and oxygen.",
    explanation: "Water is represented by H₂O."
  },
  {
    subject: "Chemistry",
    level: "SSS",
    difficulty: "medium",
    question: "What is the atomic number of carbon?",
    options: ["4", "6", "8", "12"],
    answer: 1,
    hint: "Carbon has six protons.",
    explanation: "The atomic number equals the number of protons. Carbon has 6."
  },
  {
    subject: "Chemistry",
    level: "SSS",
    difficulty: "hard",
    question: "Which gas is produced when an acid reacts with a carbonate?",
    options: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen"],
    answer: 2,
    hint: "This gas is used by plants during photosynthesis.",
    explanation: "Acid + carbonate produces salt, water and carbon dioxide."
  },

  // PHYSICS

  {
    subject: "Physics",
    level: "JSS",
    difficulty: "easy",
    question: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Watt", "Metre"],
    answer: 1,
    hint: "It is named after a famous scientist.",
    explanation: "Force is measured in newtons (N)."
  },
  {
    subject: "Physics",
    level: "SSS",
    difficulty: "medium",
    question: "What is the SI unit of electrical resistance?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    answer: 2,
    hint: "Its symbol is the Greek letter omega.",
    explanation: "Electrical resistance is measured in ohms (Ω)."
  },
  {
    subject: "Physics",
    level: "SSS",
    difficulty: "hard",
    question: "What is the acceleration of a body moving with constant velocity in a straight line?",
    options: ["Zero", "9.8 m/s²", "10 m/s²", "Variable"],
    answer: 0,
    hint: "Its velocity is not changing.",
    explanation: "Acceleration is the rate of change of velocity. Constant velocity means zero acceleration."
  },

  // BIOLOGY

  {
    subject: "Biology",
    level: "JSS",
    difficulty: "easy",
    question: "Which organ pumps blood around the human body?",
    options: ["Lungs", "Kidney", "Heart", "Liver"],
    answer: 2,
    hint: "It beats continuously.",
    explanation: "The heart pumps blood throughout the body."
  },
  {
    subject: "Biology",
    level: "SSS",
    difficulty: "medium",
    question: "Which organelle is responsible for photosynthesis?",
    options: ["Mitochondrion", "Chloroplast", "Ribosome", "Nucleus"],
    answer: 1,
    hint: "It contains chlorophyll.",
    explanation: "Chloroplasts contain chlorophyll and are the main sites of photosynthesis."
  },
  {
    subject: "Biology",
    level: "SSS",
    difficulty: "hard",
    question: "What is the basic unit of heredity?",
    options: ["Cell", "Tissue", "Gene", "Organ"],
    answer: 2,
    hint: "It is a segment of DNA.",
    explanation: "A gene is a unit of heredity that carries information."
  },

  // GEOGRAPHY

  {
    subject: "Geography",
    level: "JSS",
    difficulty: "easy",
    question: "What is the largest continent?",
    options: ["Africa", "Europe", "Asia", "Australia"],
    answer: 2,
    hint: "It contains countries such as China and India.",
    explanation: "Asia is the largest continent by land area."
  },
  {
    subject: "Geography",
    level: "SSS",
    difficulty: "medium",
    question: "What is the imaginary line at 0° latitude called?",
    options: ["Tropic of Cancer", "Equator", "Prime Meridian", "Arctic Circle"],
    answer: 1,
    hint: "It divides Earth into northern and southern hemispheres.",
    explanation: "The Equator is the line at 0° latitude."
  },

  // ECONOMICS

  {
    subject: "Economics",
    level: "JSS",
    difficulty: "easy",
    question: "What is the basic economic problem caused by limited resources?",
    options: ["Abundance", "Scarcity", "Inflation", "Profit"],
    answer: 1,
    hint: "Resources cannot satisfy every human want.",
    explanation: "Scarcity means resources are limited relative to human wants."
  },
  {
    subject: "Economics",
    level: "SSS",
    difficulty: "medium",
    question: "What does demand generally describe?",
    options: [
      "Willingness and ability to buy",
      "Only the production of goods",
      "Government spending",
      "The supply of labour"
    ],
    answer: 0,
    hint: "It involves both wanting a product and being able to pay for it.",
    explanation: "Demand is the willingness and ability to purchase a good or service at different prices."
  },

  // GOVERNMENT

  {
    subject: "Government",
    level: "JSS",
    difficulty: "easy",
    question: "What is democracy commonly described as?",
    options: [
      "Government by one person",
      "Government by the people",
      "Government by the military",
      "Government by a king"
    ],
    answer: 1,
    hint: "The people have a role in choosing their leaders.",
    explanation: "Democracy is a system of government in which the people participate in choosing leaders and making decisions."
  },
  {
    subject: "Government",
    level: "SSS",
    difficulty: "medium",
    question: "Which arm of government interprets laws?",
    options: ["Executive", "Legislature", "Judiciary", "Civil service"],
    answer: 2,
    hint: "It includes the courts.",
    explanation: "The judiciary interprets laws and administers justice."
  },

  // AGRICULTURAL SCIENCE

  {
    subject: "Agricultural Science",
    level: "JSS",
    difficulty: "easy",
    question: "Which of these is a farm animal?",
    options: ["Lion", "Goat", "Eagle", "Tiger"],
    answer: 1,
    hint: "It is commonly raised for meat and milk.",
    explanation: "Goats are commonly kept as livestock."
  },
  {
    subject: "Agricultural Science",
    level: "SSS",
    difficulty: "medium",
    question: "What is crop rotation?",
    options: [
      "Growing the same crop every year",
      "Growing different crops in a planned sequence",
      "Harvesting crops at night",
      "Removing all soil nutrients"
    ],
    answer: 1,
    hint: "Different crops are planted on the same land in a sequence.",
    explanation: "Crop rotation involves growing different crops on the same land in a planned sequence."
  },

  // COMPUTER STUDIES

  {
    subject: "Computer Studies",
    level: "JSS",
    difficulty: "easy",
    question: "Which device is used to type information into a computer?",
    options: ["Monitor", "Printer", "Keyboard", "Speaker"],
    answer: 2,
    hint: "It contains letters and numbers.",
    explanation: "A keyboard is an input device used to enter text and commands."
  },
  {
    subject: "Computer Studies",
    level: "SSS",
    difficulty: "medium",
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Power Utility",
      "Central Program User",
      "Control Processing User"
    ],
    answer: 0,
    hint: "It is commonly called the brain of the computer.",
    explanation: "CPU means Central Processing Unit."
  },

  // HISTORY

  {
    subject: "History",
    level: "JSS",
    difficulty: "easy",
    question: "In which year did Nigeria gain independence?",
    options: ["1957", "1960", "1963", "1970"],
    answer: 1,
    hint: "It happened on October 1.",
    explanation: "Nigeria gained independence on 1 October 1960."
  },
  {
    subject: "History",
    level: "SSS",
    difficulty: "medium",
    question: "Who was the first Prime Minister of independent Nigeria?",
    options: [
      "Nnamdi Azikiwe",
      "Obafemi Awolowo",
      "Abubakar Tafawa Balewa",
      "Ahmadu Bello"
    ],
    answer: 2,
    hint: "He led Nigeria's first federal government.",
    explanation: "Sir Abubakar Tafawa Balewa was Nigeria's first Prime Minister."
  },

  // FURTHER MATHEMATICS

  {
    subject: "Further Mathematics",
    level: "SSS",
    difficulty: "medium",
    question: "What is the value of sin 30°?",
    options: ["0", "1", "1/2", "√3/2"],
    answer: 2,
    hint: "It is one of the standard trigonometric values.",
    explanation: "sin 30° = 1/2."
  },
  {
    subject: "Further Mathematics",
    level: "SSS",
    difficulty: "hard",
    question: "What is the determinant of the matrix [[2, 3], [1, 4]]?",
    options: ["5", "8", "11", "14"],
    answer: 0,
    hint: "Multiply the main diagonal, then subtract the other diagonal.",
    explanation: "Determinant = (2 × 4) - (3 × 1) = 8 - 3 = 5."
  }

];

// ==========================================
// QUIZ STATE
// ==========================================

let currentQuestions = [];
let currentIndex = 0;
let correctCount = 0;
let wrongCount = 0;
let questionAnswered = false;
let quizCoins = 0;
let timer = null;
let timeLeft = 30;
let quizMode = "";
let activeSubject = "";
let activeDifficulty = "medium";
let activeLevel = "JSS";
let currentHintUsed = false;
let fiftyUsed = false;

// ==========================================
// GENERAL HELPERS
// ==========================================

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function notify(message) {
  const container = $("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => toast.remove(), 3000);
}

function today() {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function levelName() {
  if (student.quizzes >= 20) return "Expert";
  if (student.quizzes >= 10) return "Advanced";
  if (student.quizzes >= 5) return "Intermediate";
  return "Beginner";
}

function playSound(frequency = 500) {
  if (!student.sound) return;

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gain.gain.value = 0.045;

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start();
    oscillator.stop(context.currentTime + 0.12);

    oscillator.onended = () => context.close();
  } catch (error) {
    console.warn("Sound unavailable.", error);
  }
}

// ==========================================
// DASHBOARD
// ==========================================

function updateDashboard() {
  $("welcomeName").textContent = student.name;
  $("profileAvatar").textContent =
    student.name.charAt(0).toUpperCase();

  $("coinBalance").textContent = student.coins;
  $("dashboardCoins").textContent = student.coins;
  $("walletBalance").textContent = student.coins;

  $("quizCount").textContent = student.quizzes;
  $("playerLevel").textContent = levelName();
  $("streakCount").textContent =
    student.streak + (student.streak === 1 ? " Day" : " Days");

  $("studentNameInput").value = student.name;
  $("schoolLevel").value = student.level;
  $("settingsLevel").value = student.level;
  $("soundToggle").checked = student.sound;

  updateLeaderboard();
  updateAchievements();
}

function updateLeaderboard() {
  const list = $("leaderboardList");

  if (!list) return;

  list.innerHTML = "";

  const row = document.createElement("div");
  row.className = "leaderboard-header";

  const rank = document.createElement("span");
  rank.textContent = "1";

  const player = document.createElement("span");
  player.textContent = student.name + " (You)";

  const points = document.createElement("span");
  points.textContent = student.totalCorrect + " pts";

  row.append(rank, player, points);

  list.appendChild(row);
}

function updateAchievements() {
  const container = $("achievementsList");
  if (!container) return;

  const all = [
    {
      id: "first",
      icon: "🌟",
      title: "First Steps",
      description: "Complete your first quiz.",
      unlocked: student.quizzes >= 1
    },
    {
      id: "perfect",
      icon: "🎯",
      title: "Perfect Score",
      description: "Get 100% in a quiz.",
      unlocked: student.achievements.includes("perfect")
    },
    {
      id: "five",
      icon: "🔥",
      title: "Quiz Champion",
      description: "Complete five quizzes.",
      unlocked: student.quizzes >= 5
    },
    {
      id: "coins",
      icon: "🪙",
      title: "Coin Collector",
      description: "Collect 200 coins.",
      unlocked: student.coins >= 200
    }
  ];

  container.innerHTML = "";

  all.forEach(item => {
    const card = document.createElement("div");
    card.className = "achievement-card";

    const icon = document.createElement("span");
    icon.textContent = item.unlocked ? item.icon : "🔒";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.unlocked
      ? "Achievement unlocked!"
      : item.description;

    card.append(icon, title, description);

    if (item.unlocked) {
      card.style.borderColor = "var(--green)";
    }

    container.appendChild(card);
  });
}

// ==========================================
// NAVIGATION
// ==========================================

const pageNames = [
  "dashboard",
  "subjects",
  "random",
  "challenge",
  "practice",
  "quiz",
  "results",
  "achievements",
  "leaderboard",
  "wallet",
  "settings"
];

function showPage(name) {
  if (!pageNames.includes(name)) return;

  pageNames.forEach(page => {
    const element = $(page + "Page");
    if (element) element.classList.remove("active");
  });

  const selected = $(name + "Page");
  if (selected) selected.classList.add("active");

  document.querySelectorAll(".nav-item[data-page]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === name
    );
  });

  $("pageTitle").textContent =
    name.charAt(0).toUpperCase() + name.slice(1);

  $("sidebar").classList.remove("open");

  if (name === "wallet") {
    $("walletBalance").textContent = student.coins;
  }

  if (name === "dashboard") {
    updateDashboard();
  }
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

$("menuToggle").addEventListener("click", () => {
  $("sidebar").classList.toggle("open");
});

$("startLearningBtn").addEventListener("click", () => {
  showPage("subjects");
});

// ==========================================
// THEME
// ==========================================

function applyTheme() {
  document.body.classList.toggle(
    "light-mode",
    student.theme === "light"
  );

  $("themeToggle").textContent =
    student.theme === "light" ? "🌙" : "☀️";
}

$("themeToggle").addEventListener("click", () => {
  student.theme =
    student.theme === "dark" ? "light" : "dark";

  applyTheme();
  saveData();
});

// ==========================================
// QUIZ CREATION
// ==========================================

function startQuiz(mode, subject = "", difficulty = "medium", count = 10, level = student.level) {
  stopTimer();

  quizMode = mode;
  activeSubject = subject;
  activeDifficulty = difficulty;
  activeLevel = level;

  let available = questionBank.filter(question => {
    const matchesLevel = question.level === level;

    const matchesSubject =
      !subject || question.subject === subject;

    const matchesDifficulty =
      mode !== "challenge" ||
      question.difficulty === "hard";

    return matchesLevel && matchesSubject && matchesDifficulty;
  });

  // If a subject has no questions at the chosen level,
  // use its available questions rather than showing nothing.
  if (available.length === 0 && subject) {
    available = questionBank.filter(
      question => question.subject === subject
    );
  }

  // If a difficulty filter leaves too few questions,
  // use the remaining questions at the selected level.
  if (available.length === 0) {
    available = questionBank.filter(
      question => question.level === level
    );
  }

  if (available.length === 0) {
    available = [...questionBank];
  }

  if (mode === "challenge") {
    const hardQuestions = available.filter(
      question => question.difficulty === "hard"
    );

    if (hardQuestions.length) {
      available = hardQuestions;
    }
  }

  if (mode === "random") {
    available = shuffle(available);
  } else if (mode !== "challenge") {
    const matching = available.filter(
      question => question.difficulty === difficulty
    );

    if (matching.length) {
      available = matching;
    }
  }

  currentQuestions = shuffle(available).slice(
    0,
    Math.min(count, available.length)
  );

  if (currentQuestions.length === 0) {
    notify("No questions available yet.");
    return;
  }

  currentIndex = 0;
  correctCount = 0;
  wrongCount = 0;
  quizCoins = 0;

  renderQuestion();
  showPage("quiz");
}

// ==========================================
// START QUIZ BUTTONS
// ==========================================

$("startRandomQuiz").addEventListener("click", () => {
  startQuiz(
    "random",
    "",
    $("randomDifficulty").value,
    Number($("randomQuestionCount").value),
    student.level
  );
});

$("startChallenge").addEventListener("click", () => {
  startQuiz("challenge", "", "hard", 10, student.level);
});

$("startExam").addEventListener("click", () => {
  startQuiz(
    "exam",
    $("examSubject").value,
    "medium",
    10,
    $("examLevel").value
  );
});

document.querySelectorAll(".subject-card").forEach(button => {
  button.addEventListener("click", () => {
    const subject = button.dataset.subject;

    startQuiz(
      "subject",
      subject,
      "medium",
      10,
      student.level
    );
  });
});

// ==========================================
// DISPLAY QUESTIONS
// ==========================================

function renderQuestion() {
  if (currentIndex >= currentQuestions.length) {
    finishQuiz();
    return;
  }

  const question = currentQuestions[currentIndex];

  questionAnswered = false;
  currentHintUsed = false;
  fiftyUsed = false;

  $("questionText").textContent = question.question;

  $("quizSubjectLabel").textContent = question.subject;

  $("quizQuestionNumber").textContent =
    `Question ${currentIndex + 1}/${currentQuestions.length}`;

  $("quizDifficulty").textContent =
    question.difficulty.toUpperCase();

  $("quizProgress").style.width =
    (currentIndex / currentQuestions.length * 100) + "%";

  $("answerFeedback").textContent = "";

  $("explanationBox").hidden = true;
  $("nextQuestion").disabled = true;

  $("hintButton").disabled = false;
  $("fiftyFiftyButton").disabled = false;
  $("skipButton").disabled = false;

  const options = $("answerOptions");
  options.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "answer-option";
    button.textContent =
      String.fromCharCode(65 + index) + ". " + option;

    button.dataset.index = index;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    options.appendChild(button);
  });

  startTimer();
}

// ==========================================
// TIMER
// ==========================================

function startTimer() {
  stopTimer();

  timeLeft = 30;
  updateTimer();

  timer = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      stopTimer();

      if (!questionAnswered) {
        timeExpired();
      }
    }
  }, 1000);
}

function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

function updateTimer() {
  $("quizTimer").textContent = "⏱ " + timeLeft + "s";

  $("quizTimer").style.color =
    timeLeft <= 10 ? "var(--red)" : "var(--muted)";
}

// ==========================================
// ANSWER CHECKING
// ==========================================

function selectAnswer(selectedIndex) {
  if (questionAnswered) return;

  questionAnswered = true;
  stopTimer();

  const question = currentQuestions[currentIndex];

  const correct = selectedIndex === question.answer;

  const buttons = document.querySelectorAll(".answer-option");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && !correct) {
      button.classList.add("wrong");
    }
  });

  if (correct) {
    correctCount++;
    quizCoins += 10;

    $("answerFeedback").textContent =
      "✓ Correct! You earned 10 coins.";

    $("answerFeedback").style.color = "var(--green)";

    playSound(700);
  } else {
    wrongCount++;

    $("answerFeedback").textContent =
      "✕ Not quite! The correct answer is " +
      question.options[question.answer] + ".";

    $("answerFeedback").style.color = "var(--red)";

    playSound(220);
  }

  $("explanationText").textContent =
    question.explanation;

  $("explanationBox").hidden = false;
  $("nextQuestion").disabled = false;
}

function timeExpired() {
  if (questionAnswered) return;

  questionAnswered = true;
  wrongCount++;

  const question = currentQuestions[currentIndex];

  document.querySelectorAll(".answer-option").forEach(
    (button, index) => {
      button.disabled = true;

      if (index === question.answer) {
        button.classList.add("correct");
      }
    }
  );

  $("answerFeedback").textContent =
    "⏰ Time is up! The correct answer is " +
    question.options[question.answer] + ".";

  $("answerFeedback").style.color = "var(--red)";

  $("explanationText").textContent =
    question.explanation;

  $("explanationBox").hidden = false;
  $("nextQuestion").disabled = false;
}

// ==========================================
// NEXT QUESTION
// ==========================================

$("nextQuestion").addEventListener("click", () => {
  if (!questionAnswered) return;

  currentIndex++;

  if (currentIndex >= currentQuestions.length) {
    finishQuiz();
  } else {
    renderQuestion();
  }
});

// ==========================================
// HINTS
// ==========================================

function spendCoins(amount) {
  if (student.coins < amount) {
    notify("Not enough coins! Complete quizzes to earn more.");
    return false;
  }

  student.coins -= amount;

  saveData();
  updateDashboard();

  return true;
}

$("hintButton").addEventListener("click", () => {
  if (questionAnswered || currentHintUsed) {
    notify("This hint is unavailable right now.");
    return;
  }

  if (!spendCoins(20)) return;

  currentHintUsed = true;

  const question = currentQuestions[currentIndex];

  $("answerFeedback").textContent =
    "💡 Hint: " + question.hint;

  $("answerFeedback").style.color = "var(--cyan)";

  $("hintButton").disabled = true;

  notify("20 coins spent on a clue!");
});

$("fiftyFiftyButton").addEventListener("click", () => {
  if (questionAnswered || fiftyUsed) {
    notify("50/50 is unavailable right now.");
    return;
  }

  if (!spendCoins(30)) return;

  fiftyUsed = true;

  const question = currentQuestions[currentIndex];

  const wrongOptions = shuffle(
    question.options
      .map((option, index) => index)
      .filter(index => index !== question.answer)
  );

  const removeOptions = wrongOptions.slice(0, 2);

  document.querySelectorAll(".answer-option").forEach(
    (button, index) => {
      if (removeOptions.includes(index)) {
        button.disabled = true;
        button.style.opacity = "0.25";
        button.style.textDecoration = "line-through";
      }
    }
  );

  $("fiftyFiftyButton").disabled = true;

  notify("50/50 activated!");
});

$("skipButton").addEventListener("click", () => {
  if (questionAnswered) return;

  wrongCount++;
  questionAnswered = true;

  stopTimer();

  const question = currentQuestions[currentIndex];

  document.querySelectorAll(".answer-option").forEach(
    (button, index) => {
      button.disabled = true;

      if (index === question.answer) {
        button.classList.add("correct");
      }
    }
  );

  $("answerFeedback").textContent =
    "Question skipped. The correct answer was " +
    question.options[question.answer] + ".";

  $("explanationText").textContent =
    question.explanation;

  $("explanationBox").hidden = false;
  $("nextQuestion").disabled = false;

  notify("Question skipped.");
});

// ==========================================
// HINT SHOP
// ==========================================

document.querySelectorAll(".shop-button").forEach(button => {
  button.addEventListener("click", () => {
    const hint = button.dataset.hint;

    const costs = {
      clue: 20,
      fifty: 30,
      time: 25
    };

    const cost = costs[hint];

    if (!cost) return;

    if (!spendCoins(cost)) return;

    if (hint === "clue") {
      notify("Clue hint purchased! Use it during a quiz.");
    } else if (hint === "fifty") {
      notify("50/50 hint purchased! Use it during a quiz.");
    } else {
      notify("Extra-time hint purchased! Use it during a quiz.");
    }
  });
});

// ==========================================
// EXTRA TIME
// ==========================================

function addExtraTime() {
  if (questionAnswered) {
    notify("Finish this question first.");
    return;
  }

  timeLeft += 20;
  updateTimer();

  notify("20 extra seconds added!");
}

// ==========================================
// FINISH QUIZ
// ==========================================

function finishQuiz() {
  stopTimer();

  const total = currentQuestions.length;

  const percentage = total
    ? Math.round((correctCount / total) * 100)
    : 0;

  const completionBonus = 20;

  quizCoins += completionBonus;

  student.coins += quizCoins;
  student.quizzes++;
  student.totalCorrect += correctCount;
  student.totalQuestions += total;

  student.bestScore = Math.max(
    student.bestScore,
    percentage
  );

  const date = today();

  if (student.lastPlayed !== date) {
    student.streak = student.lastPlayed
      ? student.streak + 1
      : 1;

    student.lastPlayed = date;
  }

  if (
    percentage === 100 &&
    !student.achievements.includes("perfect")
  ) {
    student.achievements.push("perfect");
  }

  saveData();

  $("finalScore").textContent = percentage + "%";
  $("correctAnswers").textContent = correctCount;
  $("wrongAnswers").textContent = wrongCount;
  $("earnedCoins").textContent = "+" + quizCoins;

  $("resultMessage").textContent =
    percentage >= 80
      ? "Excellent work! You're becoming a QUIZMASTER champion! 🏆"
      : percentage >= 50
        ? "Good effort! Keep practising and improving!"
        : "Every attempt helps you learn. Keep going!";

  $("quizProgress").style.width = "100%";

  updateDashboard();
  showPage("results");

  playSound(800);
}

// ==========================================
// EXIT AND REPLAY
// ==========================================

$("exitQuiz").addEventListener("click", () => {
  stopTimer();

  const leave = confirm(
    "Are you sure you want to leave this quiz? Your current quiz score will not be saved."
  );

  if (leave) {
    showPage("dashboard");
  } else {
    if (!questionAnswered && timer === null) {
      startTimer();
    }
  }
});

$("playAgain").addEventListener("click", () => {
  if (quizMode === "subject") {
    startQuiz(
      "subject",
      activeSubject,
      activeDifficulty,
      10,
      activeLevel
    );
  } else if (quizMode === "challenge") {
    startQuiz("challenge", "", "hard", 10, activeLevel);
  } else if (quizMode === "exam") {
    startQuiz(
      "exam",
      activeSubject,
      activeDifficulty,
      10,
      activeLevel
    );
  } else {
    startQuiz(
      "random",
      "",
      activeDifficulty,
      10,
      activeLevel
    );
  }
});

$("backDashboard").addEventListener("click", () => {
  showPage("dashboard");
});

// ==========================================
// SETTINGS
// ==========================================

$("saveSettings").addEventListener("click", () => {
  const name = $("studentNameInput").value.trim();

  student.name = name || "Student";
  student.level = $("settingsLevel").value;
  student.sound = $("soundToggle").checked;

  saveData();
  updateDashboard();

  notify("Your settings have been saved!");
});

// ==========================================
// INITIALISE APPLICATION
// ==========================================

function initialiseApp() {
  applyTheme();
  updateDashboard();
  showPage("dashboard");

  console.log("QUIZMASTER is ready!");
}

initialiseApp();

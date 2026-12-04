// Quiz screen.
// Flow: startQuiz → nextQuestion → (user answers) → checkAnswer → nextQuestion … → showResults
//
// Sections:  1. Session   2. Drawing a question   3. Events   4. Timer   5. Checking

// ───────────── 1. Session ─────────────

let session;    // { lesson, queue, total, correct, missed }
let current;    // question on screen
let selected;   // text of the chosen option
let timerId;

function startQuiz(lesson) {
  const questions = lesson === FINAL_CHALLENGE ? buildFinalQuiz() : buildWeekQuiz(lesson);
  session = { lesson, queue: questions.slice(), total: questions.length, correct: 0, missed: [] };
  nextQuestion();
}

function nextQuestion() {
  if (!session.queue.length) return showResults();
  current = session.queue.shift();
  selected = null;
  renderQuestion(current);
  bindQuestionEvents(current);
  startTimer();
}

// ───────────── 2. Drawing a question ─────────────

// One renderer per question kind. To add a kind: add it here and in CONFIG.questionMix.
const QUESTION_VIEWS = {
  "fr-en": q =>
    `<p class="prompt">What does this mean?</p>` +
    `<div class="headline">${q.fr}<button class="speak">🔊</button></div>` +
    makeOptions(q, 1).map(text => `<button class="option">${text}</button>`).join(""),

  "en-fr": q =>
    `<p class="prompt">How do you say this in French?</p>` +
    `<div class="headline">${q.en}</div>` +
    makeOptions(q, 0).map(text =>
      `<div class="option-row"><button class="option">${text}</button><button class="speak" data-text="${text}">🔊</button></div>`
    ).join(""),

  "type": q =>
    `<p class="prompt">Type this in French</p>` +
    `<div class="headline">${q.en}</div>` +
    answerInput("Écris ici…"),

  "missing-letters": q =>
    `<p class="prompt">Complete the French word</p>` +
    `<div class="headline">${q.fr.replace(/[aeiouyàâéèêëîïôùûœ]/gi, "_")}<button class="speak">🔊</button></div>` +
    `<p class="subtitle">Meaning: ${q.en}</p>` +
    answerInput("Écris le mot…"),
};

// Right answer plus random wrong ones. side: 0 = French, 1 = English.
function makeOptions(q, side) {
  const right = side === 0 ? q.fr : q.en;
  const wrong = shuffle(q.pool.filter(pair => pair[0] !== q.fr))
    .slice(0, CONFIG.optionsPerQuestion - 1)
    .map(pair => pair[side]);
  return shuffle([right, ...wrong]);
}

function answerInput(placeholder) {
  return `<input class="answer-input" id="answer" autocomplete="off" autocapitalize="off" placeholder="${placeholder}">`;
}

function renderQuestion(q) {
  const body = QUESTION_VIEWS[q.kind](q);      // built first, as it uses random numbers
  const number = session.total - session.queue.length;
  const percent = Math.round((number - 1) / session.total * 100);

  $("#app").innerHTML =
    `<div class="quiz-header">` +
      `<button class="quit" id="quit">✕</button>` +
      `<div class="progress"><i style="width:${Math.max(0, percent)}%"></i></div>` +
      `<b>${number}/${session.total}</b>` +
      `<b class="timer" id="timer">⏱ ${CONFIG.secondsPerQuestion}</b>` +
    `</div>` +
    body +
    `<div id="feedback"></div>` +
    `<button class="btn" id="check" disabled>Check</button>`;
}

// ───────────── 3. Events ─────────────

function bindQuestionEvents(q) {
  const check = $("#check");
  const input = $("#answer");

  $("#quit").onclick = showHome;
  check.onclick = () => checkAnswer();

  // Speakers: beside the headline (says the question), or beside each French option
  const headlineSpeaker = $(".headline .speak");
  if (headlineSpeaker) headlineSpeaker.onclick = () => speak(q.fr);
  $$(".speak[data-text]").forEach(b => { b.onclick = () => speak(b.dataset.text); });

  if (input) {
    input.oninput = () => { check.disabled = !input.value.trim(); };
    input.onkeydown = e => { if (e.key === "Enter" && !check.disabled) check.click(); };
    input.focus();
  }

  $$(".option").forEach(option => {
    option.onclick = () => {
      $$(".option").forEach(o => o.classList.remove("selected"));
      option.classList.add("selected");
      selected = option.textContent;
      check.disabled = false;
    };
  });
}

// ───────────── 4. Timer ─────────────

function startTimer() {
  let secondsLeft = CONFIG.secondsPerQuestion;
  stopTimer();
  timerId = setInterval(() => {
    secondsLeft--;
    const label = $("#timer");
    if (label) {
      label.textContent = "⏱ " + secondsLeft;
      label.classList.toggle("low", secondsLeft <= 10);
    }
    if (secondsLeft <= 0) checkAnswer(true);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
}

// ───────────── 5. Checking ─────────────

function checkAnswer(timedOut = false) {
  stopTimer();
  const q = current;
  const input = $("#answer");
  const answer = q.kind === "fr-en" ? q.en : q.fr;
  const isCorrect = !timedOut &&
    (input ? normalize(input.value) === normalize(q.fr) : selected === answer);

  lockAnswers(input, answer);
  speak(q.fr);

  let willRepeat = false;
  if (isCorrect) {
    session.correct++;
    progress.xp += q.retry ? CONFIG.xpCorrectOnRetry : CONFIG.xpCorrect;
  } else {
    if (!session.missed.some(m => m.fr === q.fr)) session.missed.push(q);
    if (!q.retry) willRepeat = scheduleRetry(q);
  }

  showFeedback(q, { isCorrect, timedOut, answer, willRepeat });
}

// Disables the answers and outlines the right one (and a wrong pick).
function lockAnswers(input, answer) {
  if (input) input.disabled = true;
  $$(".option").forEach(option => {
    option.disabled = true;
    if (option.textContent === answer) option.style.borderColor = "var(--green)";
    else if (option.classList.contains("selected")) option.style.borderColor = "var(--red)";
  });
}

// Swaps a missed question into a late slot, so the quiz length stays the same.
function scheduleRetry(q) {
  const queue = session.queue;
  const slots = [];
  for (let i = Math.max(0, queue.length - CONFIG.retryWindow); i < queue.length; i++) {
    if (!queue[i].retry) slots.push(i);
  }
  if (!slots.length) return false;
  queue[slots[Math.floor(Math.random() * slots.length)]] = { ...q, retry: true };
  return true;
}

// Shows the result panel and turns "Check" into "Continue".
function showFeedback(q, { isCorrect, timedOut, answer, willRepeat }) {
  const title = isCorrect ? "✓ Correct!" : timedOut ? "⏰ Time’s up" : "✗ Not quite";
  const repeatNote = willRepeat ? " · you will see this one again before the end" : "";
  const detail = isCorrect
    ? `${q.fr} = ${q.en}`
    : `Answer: ${answer}<br><small>${q.fr} = ${q.en}${repeatNote}</small>`;

  $("#feedback").innerHTML = `<div class="feedback ${isCorrect ? "correct" : "wrong"}"><b>${title}</b>${detail}</div>`;

  const button = $("#check");
  button.textContent = "Continue";
  button.disabled = false;
  button.className = "btn" + (isCorrect ? "" : " wrong");
  button.onclick = nextQuestion;
}

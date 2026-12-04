// Home screen: XP, the 12 weeks, and the final challenge.
// Entry point: showHome()

// Lesson index used for the final challenge (one past the last week).
const FINAL_CHALLENGE = LESSONS.length;

function showHome() {
  stopTimer();

  const weekButtons = LESSONS.map((lesson, i) => {
    const stars = progress.done[i];
    return lessonButton(
      i,
      stars ? "✓" : i + 1,
      `Week ${i + 1}: ${lesson.title}`,
      stars ? `Best: ${"★".repeat(stars)} · tap to practise` : `${CONFIG.questionsPerWeek} questions`
    );
  }).join("");

  const finalButton = lessonButton(
    FINAL_CHALLENGE,
    "🏆",
    "Défi final",
    `${CONFIG.finalChallengeQuestions} mixed questions from all ${LESSONS.length} weeks`
  );

  $("#app").innerHTML =
    `<div class="topbar"><span>🔥 Basic 4 French</span><span>⭐ ${progress.xp} XP</span></div>` +
    `<h1>Term 1 · Weeks 1–${LESSONS.length}</h1>` +
    `<p class="subtitle">${CONFIG.questionsPerWeek} questions per week. Start at any week you like. (version ${CONFIG.appVersion})</p>` +
    weekButtons +
    finalButton;

  $$(".lesson").forEach(button => {
    button.onclick = () => startQuiz(Number(button.dataset.lesson));
  });
}

function lessonButton(index, badge, title, note) {
  return `<button class="lesson" data-lesson="${index}"><span class="badge">${badge}</span><span><b>${title}</b><small>${note}</small></span></button>`;
}

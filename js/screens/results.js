// Results screen: stars, score, message, missed words. Also saves progress.
// Entry point: showResults()

function showResults() {
  stopTimer();
  const { lesson, total, correct, missed } = session;
  const isFinal = lesson === FINAL_CHALLENGE;
  const stars = starsFor(correct, total);

  progress.xp += CONFIG.xpFinishBonus;
  if (!isFinal) progress.done[lesson] = Math.max(progress.done[lesson] || 0, stars);
  saveProgress();

  const missedList = missed.length
    ? `<div class="word-list"><b>📌 Words to master:</b>${missed.map(q => `<div>${q.fr} = ${q.en}</div>`).join("")}</div>`
    : `<div class="word-list">Perfect! You have mastered this topic. 🎉</div>`;

  $("#app").innerHTML =
    `<div class="results">` +
      `<div class="stars">${"⭐".repeat(stars)}</div>` +
      `<h1>${isFinal ? "Défi final complete!" : `Week ${lesson + 1} complete!`}</h1>` +
      `<div class="headline">${correct} / ${total}</div>` +
      `<p class="subtitle">Score: ${Math.round(correct / total * 100)}% · ⭐ ${progress.xp} XP</p>` +
      `<p class="prompt results-message">${messageFor(correct / total)}</p>` +
    `</div>` +
    missedList +
    `<button class="btn" id="again">Practise again</button>` +
    `<button class="btn secondary" id="home">Back to lessons</button>`;

  $("#again").onclick = () => startQuiz(lesson);
  $("#home").onclick = showHome;
}

// 3 stars: no mistakes. 2 stars: at most 20% wrong. Otherwise 1.
function starsFor(correct, total) {
  const wrong = total - correct;
  if (wrong === 0) return 3;
  return wrong <= total / 5 ? 2 : 1;
}

function messageFor(ratio) {
  if (ratio >= 0.9) return "Excellent! Bravo, champion! 🎉";
  if (ratio >= 0.7) return "Très bien! Great job, keep it up! 👏";
  if (ratio >= 0.5) return "Bien! You’re getting there. Practise again and you will do even better! 💪";
  return "Courage! Every mistake helps you learn. Try again, you can do it! 🌟";
}

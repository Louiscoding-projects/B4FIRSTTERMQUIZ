// Saved progress (localStorage). Failures are ignored so the app still runs without it.

// done: { weekIndex: bestStars }, xp: total points
let progress = { done: {}, xp: 0 };

try {
  progress = JSON.parse(localStorage.getItem(CONFIG.storageKey)) || progress;
} catch (e) {}

function saveProgress() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(progress));
  } catch (e) {}
}

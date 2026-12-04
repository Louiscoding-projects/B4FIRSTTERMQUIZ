// Lesson registry. The words themselves are in week-01.js ... week-12.js.
// Basic 4 French – First Term, Weeks 1–12.
const LESSONS = [];

function addWeek(number, title, wordLines) {
  const pairs = wordLines.trim().split("\n").map(line => line.split("="));
  LESSONS[number - 1] = { title, pairs };   // pairs: [[french, english], ...]
}

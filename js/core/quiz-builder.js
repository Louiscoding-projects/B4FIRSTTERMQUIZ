// Turns lesson words into a list of questions.
// A question is { week, fr, en, kind, pool }; pool supplies the wrong options.
// Kinds: "fr-en", "en-fr", "type", "missing-letters"

function buildWeekQuiz(week) {
  const pool = shuffle(LESSONS[week].pairs);
  const rounds = [pool];                       // reshuffled copies, so repeats are spread out
  for (let r = 1; r < 4; r++) rounds.push(shuffle(pool));

  const questions = [];
  for (let i = 0; i < CONFIG.questionsPerWeek; i++) {
    const [fr, en] = rounds[Math.floor(i / pool.length)][i % pool.length];
    questions.push({ week, fr, en, kind: pickKind(fr), pool });
  }
  return questions;
}

function buildFinalQuiz() {
  const all = LESSONS.flatMap((_, week) => buildWeekQuiz(week));
  return shuffle(all).slice(0, CONFIG.finalChallengeQuestions);
}

// Random question type; long phrases are never typed, and only short single words lose letters.
function pickKind(fr) {
  const mix = CONFIG.questionMix;
  let kind = mix[Math.floor(Math.random() * mix.length)];
  if (kind === "type" && fr.split(" ").length > 3) kind = "en-fr";
  if (kind === "missing-letters" && (/[ ?]/.test(fr) || fr.length > 14)) kind = "en-fr";
  return kind;
}

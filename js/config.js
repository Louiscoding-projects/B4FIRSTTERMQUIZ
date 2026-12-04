// All tunable numbers and labels. Change app behaviour here first.
const CONFIG = {
  appVersion: 8,
  storageKey: "b4fr",              // changing this resets every learner's progress

  // Quiz size and timing
  questionsPerWeek: 50,            // needs at least a quarter this many words per week
  finalChallengeQuestions: 100,
  secondsPerQuestion: 30,
  optionsPerQuestion: 4,

  // Points
  xpCorrect: 4,
  xpCorrectOnRetry: 1,
  xpFinishBonus: 10,

  // A missed question comes back in place of one of the last N queued questions
  retryWindow: 8,

  // Relative frequency of question types (see core/quiz-builder.js)
  questionMix: ["fr-en", "fr-en", "en-fr", "en-fr", "type", "missing-letters"],

  // Browser voice, used when a phrase has no recording
  speechLang: "fr-FR",
  speechRate: 0.85,
};

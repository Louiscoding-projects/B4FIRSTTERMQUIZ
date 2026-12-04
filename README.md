# Basic 4 French – Duo Quiz

A browser quiz for French, First Term, Weeks 1–12. No dependencies, no server.

- **Develop:** open `index.html` in a browser.
- **Deploy to Netlify:** connect the repository; `netlify.toml` builds and publishes `dist/index.html` with the audio embedded.
- **Share:** run `python3 build.py`, then send `dist/index.html` (one file, audio included).

## Where do I go to…

| I want to… | Go to |
|---|---|
| Fix or add a word | `js/data/week-NN.js` |
| Rename a week | `addWeek(...)` line in `js/data/week-NN.js` |
| Add or replace a recording | put the `.mp3` in `audio/week-NN/`, list it in `js/data/audio-manifest.js` |
| Change timer, question count, XP, question mix | `js/config.js` |
| Change how questions are generated | `js/core/quiz-builder.js` |
| Change how a question type looks | `QUESTION_VIEWS` in `js/screens/quiz.js` |
| Change answer checking or retries | section 5 of `js/screens/quiz.js` |
| Make typed answers stricter or looser | `normalize()` in `js/core/utils.js` |
| Change the home screen | `js/screens/home.js`, `css/home.css` |
| Change stars or end messages | `js/screens/results.js` |
| Change pronunciation / voice | `js/core/audio.js` |
| Change saved progress | `js/core/storage.js` |
| Change colours or dark mode | top of `css/base.css` |

## Layout

```
index.html          page shell and load order
css/                base (shared), home, quiz, results
js/config.js        settings
js/data/            lesson registry, 12 week files, audio manifest
js/core/            logic: utils, storage, audio, quiz-builder
js/screens/         home, quiz, results
js/main.js          start-up
audio/week-01..04/  recordings
build.py            single-file bundler
netlify.toml        builds and publishes the self-contained site on Netlify
```

## How it runs

```
showHome → startQuiz → nextQuestion ⇄ checkAnswer → showResults
              │
              └ buildWeekQuiz / buildFinalQuiz
```

## Rules to keep

- Scripts are plain (not ES modules) so `index.html` works from disk. They share one
  global scope, and **load order in `index.html` matters**.
- A new script or stylesheet must be added to `index.html`; `build.py` follows it.
- Word lines are `French=English`: one `=` per line.
- Audio is matched by the exact French text. If you edit a phrase, edit its manifest key too.
- Words are inserted into the page as HTML, so avoid `<`, `&` and `"` in them.
- Keep `storageKey` unchanged, or learners lose their progress.

## Adding a new question type

1. Add a renderer to `QUESTION_VIEWS` in `js/screens/quiz.js`.
2. Add its name to `questionMix` in `js/config.js`.
3. If the answer is not the French text, update `answer` in `checkAnswer`.

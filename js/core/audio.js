// Pronunciation: play the recording if there is one, otherwise use the browser voice.
// Entry point: speak(frenchText)

const player = new Audio();

function speak(text) {
  const file = AUDIO_FILES[text];
  if (!file) return speakWithBrowserVoice(text);

  try { speechSynthesis.cancel(); } catch (e) {}
  try {
    player.pause();
    player.src = file;
    player.play().catch(error => {
      if (error.name !== "AbortError") speakWithBrowserVoice(text);
    });
  } catch (e) {}
}

function speakWithBrowserVoice(text) {
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = CONFIG.speechLang;
    const voice = speechSynthesis.getVoices().find(v => /^fr/i.test(v.lang));
    if (voice) utterance.voice = voice;
    utterance.rate = CONFIG.speechRate;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  } catch (e) {}
}

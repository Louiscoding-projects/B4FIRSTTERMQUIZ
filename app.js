const list = document.querySelector('#clip-list');
const player = document.querySelector('#player');
const search = document.querySelector('#search');
const speed = document.querySelector('#speed');
const currentTitle = document.querySelector('#current-title');
const currentNumber = document.querySelector('#current-number');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
let clips = [];

function playClip(clip) {
  player.src = clip.audio;
  player.playbackRate = Number(speed.value);
  currentTitle.textContent = clip.text;
  currentNumber.textContent = `Clip ${clip.number} of ${clips.length}`;
  player.play().catch(() => {});
  document.querySelectorAll('.play-button').forEach(button => {
    button.textContent = button.dataset.number === String(clip.number) ? 'Playing' : 'Play';
  });
}

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const filtered = clips.filter(clip => String(clip.number).includes(query) || clip.text.toLocaleLowerCase().includes(query));
  list.replaceChildren();
  filtered.forEach(clip => {
    const item = document.createElement('li');
    item.className = 'clip';
    const number = document.createElement('span');
    number.className = 'clip-number';
    number.textContent = String(clip.number).padStart(2, '0');
    const text = document.createElement('span');
    text.className = 'clip-text';
    text.textContent = clip.text;
    const filename = document.createElement('small');
    filename.className = 'clip-file';
    filename.textContent = clip.filename;
    text.append(filename);
    const button = document.createElement('button');
    button.className = 'play-button';
    button.type = 'button';
    button.textContent = 'Play';
    button.dataset.number = clip.number;
    button.addEventListener('click', () => playClip(clip));
    item.append(number, text, button);
    list.append(item);
  });
  count.textContent = `${filtered.length} of ${clips.length} clips`;
  empty.hidden = filtered.length !== 0;
}

fetch('data/clips.json')
  .then(response => {
    if (!response.ok) throw new Error('Could not load clip data');
    return response.json();
  })
  .then(data => { clips = data; render(); })
  .catch(error => {
    list.textContent = 'Unable to load the clip list. Open this project through a local web server or GitHub Pages.';
    console.error(error);
  });

search.addEventListener('input', render);
speed.addEventListener('change', () => { player.playbackRate = Number(speed.value); });

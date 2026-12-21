const cards = [...document.querySelectorAll('li')];
const counter = document.querySelector('#counter');
const hint = document.querySelector('#hint');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const listen = document.querySelector('#listen');
const speechStatus = document.querySelector('#speech-status');
const speech = window.speechSynthesis;
let current = 0;

function pronounce() {
  speechStatus.textContent = '';
  if (!speech || !window.SpeechSynthesisUtterance) {
    speechStatus.textContent = 'This browser cannot play the pronunciation.';
    return;
  }
  speech.cancel();
  const word = cards[current].querySelector('figcaption').textContent;
  const utterance = new window.SpeechSynthesisUtterance(word);
  utterance.lang = 'en-US';
  utterance.rate = 0.85;
  const voices = speech.getVoices();
  utterance.voice = voices.find(voice => voice.lang === 'en-US' && /Samantha|Google US|Jenny|Aria/.test(voice.name))
    || voices.find(voice => voice.lang === 'en-US') || null;
  utterance.onerror = event => {
    if (event.error !== 'interrupted' && event.error !== 'canceled') {
      speechStatus.textContent = 'Tap Listen to try again.';
    }
  };
  speech.speak(utterance);
}

function showPicture(card, visible) {
  const flip = card.querySelector('.flip');
  const word = card.querySelector('figcaption').textContent;
  card.querySelector('.illustration').hidden = !visible;
  card.querySelector('.front-mark').hidden = visible;
  flip.setAttribute('aria-expanded', String(visible));
  flip.setAttribute('aria-label', (visible ? 'Hide picture for ' : 'Show picture for ') + word);
  hint.textContent = visible ? 'Tap the card to see the word' : 'Tap the card to see the picture';
}

function moveTo(index) {
  speech?.cancel();
  speechStatus.textContent = '';
  cards[current].hidden = true;
  current = index;
  showPicture(cards[current], false);
  cards[current].hidden = false;
  counter.textContent = (current + 1) + ' / ' + cards.length;
  previous.disabled = current === 0;
  next.textContent = current === cards.length - 1 ? 'Done' : 'Next';
  listen.setAttribute('aria-label', 'Listen to ' + cards[current].querySelector('figcaption').textContent);
}

for (const card of cards) {
  card.querySelector('.flip').addEventListener('click', () => {
    showPicture(card, card.querySelector('.illustration').hidden);
  });
}

previous.addEventListener('click', () => moveTo(current - 1));
listen.addEventListener('click', pronounce);
next.addEventListener('click', () => {
  if (current === cards.length - 1) {
    speech?.cancel();
    window.location.assign(document.querySelector('main > a').href);
  } else {
    moveTo(current + 1);
  }
});

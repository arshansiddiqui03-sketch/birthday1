// script.js

// -- Matrix Rain Setup --
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
const columns = Math.floor(canvas.width / 16);
const rainDrops = Array(columns).fill(0);
const alphabet = 'アァカサタナハマヤャラワガザダバパイィキシ...';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';
const letters = (alphabet + latin + nums).split('');

function drawMatrix() {
  // semi-transparent black background for fade
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#0F0'; // green text
  ctx.font = '16px monospace';

  for (let i = 0; i < rainDrops.length; i++) {
    const text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * 16, rainDrops[i] * 16);
    if (rainDrops[i] * 16 > canvas.height && Math.random() > 0.975) {
      rainDrops[i] = 0;
    }
    rainDrops[i]++;
  }
}
let matrixInterval = setInterval(drawMatrix, 33);

// -- Show words "Happy Birthday To You" sequentially --
const wordsDiv = document.getElementById('words');
const words = ["Happy", "Birthday", "To", "You"];
words.forEach((word, i) => {
  setTimeout(() => {
    const span = document.createElement('span');
    span.textContent = word;
    span.classList.add('word');
    wordsDiv.appendChild(span);
    // fade in via CSS animation
    span.style.animationDelay = (i * 1) + 's';
  }, i * 1000);
});
// After words, show countdown
const countdownDiv = document.getElementById('countdown');
["3","2","1"].forEach((num, idx) => {
  setTimeout(() => {
    countdownDiv.textContent = num;
  }, words.length * 1000 + idx * 800);
});
setTimeout(() => {
  countdownDiv.style.animation = 'fadeIn 0.5s forwards';
}, (words.length + 0.5) * 1000);

// After countdown, show envelope
setTimeout(() => {
  clearInterval(matrixInterval);
  document.getElementById('matrixCanvas').style.display = 'none';
}, (words.length + 2) * 1000);

// -- Envelope / Letter Logic --
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
let step = 0;
document.body.addEventListener('click', () => {
  if (step === 0) {
    // Open envelope, slide letter out
    envelope.classList.remove('closed');
    envelope.classList.add('open');
    letter.classList.remove('folded');
    letter.classList.add('unfolded');
    // show letter content (fade in)
    letter.style.opacity = '1';
    step = 1;
  }
  else if (step === 1) {
    // Hide envelope & letter, show slider
    envelope.style.display = 'none';
    document.getElementById('slider').classList.remove('hidden');
    step = 2;
  }
  else if (step === 2) {
    // Start slider (already visible), maybe auto-first image
    // (we already have .active on first slide)
    step = 3;
  }
  else if (step === 3) {
    // Hide slider, show flip card
    document.getElementById('slider').style.display = 'none';
    document.getElementById('flipContainer').classList.remove('hidden');
    step = 4;
  }
  else if (step === 4) {
    // Flip the card
    document.getElementById('flipInner').classList.toggle('flipped');
    step = 5;
  }
  else if (step === 5) {
    // Show audio player and play
    const audio = document.getElementById('voiceNote');
    audio.classList.remove('hidden');
    audio.play();
    step = 6;
  }
});

// -- Photo Slider Controls --
const slides = document.querySelectorAll('.slide');
let current = 0;
document.getElementById('next').addEventListener('click', () => {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
});
document.getElementById('prev').addEventListener('click', () => {
  slides[current].classList.remove('active');
  current = (current - 1 + slides.length) % slides.length;
  slides[current].classList.add('active');
});

/* ── Stars ── */
const starsEl = document.getElementById('stars');
for (let i = 0; i < 180; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 2.5 + 0.5;
  s.style.cssText = `
    width:${size}px; height:${size}px;
    top:${Math.random()*100}%;
    left:${Math.random()*100}%;
    --dur:${2+Math.random()*4}s;
    --delay:${Math.random()*5}s;
    opacity:${Math.random()*0.6+0.1};
  `;
  starsEl.appendChild(s);
}

/* ── Shooting stars ── */
const shootEl = document.getElementById('shooting');
for (let i = 0; i < 7; i++) {
  const s = document.createElement('div');
  s.className = 'shoot';
  s.style.cssText = `--top:${Math.random()*60}%; --dur:${4+Math.random()*5}s; --delay:${i*2.5+Math.random()*3}s;`;
  shootEl.appendChild(s);
}

/* ── Geometric shapes ── */
const geoLayer = document.getElementById('geoLayer');
const geoPositions = [
  {top:'10%',left:'5%',s:'120px',dur:'35s'},
  {top:'70%',left:'8%',s:'80px',dur:'45s'},
  {top:'25%',left:'88%',s:'100px',dur:'28s'},
  {top:'75%',left:'82%',s:'140px',dur:'50s'},
  {top:'50%',left:'50%',s:'60px',dur:'20s'},
];
geoPositions.forEach(p => {
  const g = document.createElement('div');
  g.className = 'geo geo-star';
  g.style.cssText = `--s:${p.s}; --top:${p.top}; --left:${p.left}; --dur:${p.dur};`;
  g.style.width = p.s; g.style.height = p.s;
  g.style.top = p.top; g.style.left = p.left;
  geoLayer.appendChild(g);
});

/* ── Hero entrance ── */
const heroSequence = ['.bismillah','.subtitle','.name','.arabic-name','.divider-ornament','.tagline','.scroll-hint'];
heroSequence.forEach((sel, i) => {
  const el = document.querySelector(sel);
  if (!el) return;
  setTimeout(() => {
    el.style.transition = 'opacity 1s ease, transform 1s ease';
    el.style.transform = 'translateY(0)';
    el.style.opacity = '1';
  }, 600 + i * 200);
});

/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('[data-reveal]');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = parseInt(e.target.dataset.delay || 0);
      setTimeout(() => e.target.classList.add('revealed'), delay);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObs.observe(el));

/* ── Rotating Quotes ── */
const quotes = [
  { text: "Seek knowledge from the cradle to the grave.", source: "— Prophet Muhammad ﷺ" },
  { text: "Indeed, those who believe and do righteous deeds — for them will be gardens of pleasure.", source: "— Quran 31:8" },
  { text: "The best of people are those who are most beneficial to others.", source: "— Prophet Muhammad ﷺ" },
  { text: "We have honored the children of Adam and carried them on land and sea.", source: "— Quran 17:70" },
  { text: "Knowledge is a treasure whose key is inquiry.", source: "— Islamic Proverb" },
];
const quoteText = document.getElementById('quoteText');
const quoteSource = document.getElementById('quoteSource');
const dotsEl = document.getElementById('quoteDots');
let currentQuote = 0;

quotes.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'qdot' + (i === 0 ? ' active' : '');
  d.addEventListener('click', () => switchQuote(i));
  dotsEl.appendChild(d);
});

function switchQuote(idx) {
  quoteText.style.opacity = '0'; quoteText.style.transform = 'translateY(10px)';
  quoteSource.style.opacity = '0';
  setTimeout(() => {
    quoteText.textContent = quotes[idx].text;
    quoteSource.textContent = quotes[idx].source;
    quoteText.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    quoteText.style.opacity = '1'; quoteText.style.transform = 'translateY(0)';
    quoteSource.style.transition = 'opacity 0.6s ease';
    quoteSource.style.opacity = '1';
    document.querySelectorAll('.qdot').forEach((d,i) => d.classList.toggle('active', i === idx));
    currentQuote = idx;
  }, 400);
}
setInterval(() => switchQuote((currentQuote + 1) % quotes.length), 5000);

/* ── Fireworks ── */
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  const section = canvas.parentElement;
  canvas.width = section.offsetWidth;
  canvas.height = section.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor(x, y, color) {
    this.x = x; this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.color = color;
    this.size = Math.random() * 3 + 1;
    this.gravity = 0.08;
    this.decay = Math.random() * 0.015 + 0.008;
    this.trail = [];
  }
  update() {
    this.trail.push({ x: this.x, y: this.y, alpha: this.alpha });
    if (this.trail.length > 5) this.trail.shift();
    this.vy += this.gravity;
    this.x += this.vx; this.y += this.vy;
    this.alpha -= this.decay;
  }
  draw() {
    this.trail.forEach((t, i) => {
      ctx.beginPath();
      ctx.arc(t.x, t.y, this.size * (i / this.trail.length) * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = this.color.replace('1)', `${t.alpha * 0.3})`);
      ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color.replace('1)', `${this.alpha})`);
    ctx.fill();
  }
}

const fwColors = [
  'rgba(212,168,83,1)', 'rgba(240,201,110,1)', 'rgba(14,184,166,1)',
  'rgba(255,220,150,1)', 'rgba(200,255,220,1)', 'rgba(255,200,200,1)'
];
function burst(x, y) {
  const color = fwColors[Math.floor(Math.random() * fwColors.length)];
  for (let i = 0; i < 80; i++) particles.push(new Particle(x, y, color));
  // sparkle core
  for (let i = 0; i < 20; i++) {
    const p = new Particle(x, y, 'rgba(255,255,255,1)');
    p.size = Math.random() * 2 + 0.5;
    p.decay = 0.03;
    particles.push(p);
  }
}

let fwActive = false;
const finaleSection = document.getElementById('finale');
const finaleObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !fwActive) {
    fwActive = true;
    let count = 0;
    function launch() {
      if (count > 25) return;
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.7 + 20;
      burst(x, y);
      count++;
      setTimeout(launch, 400 + Math.random() * 500);
    }
    launch();
    // periodic after
    setInterval(() => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.6 + 20;
      burst(x, y);
    }, 2200);
  }
}, { threshold: 0.3 });
finaleObs.observe(finaleSection);

// Click to burst
canvas.addEventListener('click', e => {
  const rect = canvas.getBoundingClientRect();
  burst(e.clientX - rect.left, e.clientY - rect.top);
});
canvas.style.cursor = 'crosshair';

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(p => p.alpha > 0);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();

/* ── Parallax on hero ── */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const crescent = document.querySelector('.crescent-container');
  if (crescent) crescent.style.transform = `translateX(-50%) translateY(${y * 0.3}px)`;
});

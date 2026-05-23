// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
  });
});


// ===== ATTENTION HEATMAP =====
function buildHeatmap() {
  const grid = document.getElementById('heatmap');
  if (!grid) return;

  const rows = 8, cols = 12;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Simulate attention: diagonal + first/last token + soft random noise
      const diagProx = 1 - Math.abs(r - (c * rows / cols)) / rows;
      const firstTok = c === 0 ? 0.55 : 0;
      const lastTok  = c === cols - 1 ? 0.35 : 0;
      const noise    = Math.random() * 0.28;

      const v = Math.min(1, Math.max(0, diagProx * 0.68 + firstTok + lastTok + noise));

      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';

      // Indigo palette: near-black at 0, bright #818cf8 at 1
      const ri = Math.round(20  + v * 110);
      const gi = Math.round(20  + v * 100);
      const bi = Math.round(40  + v * 215);
      const a  = 0.15 + v * 0.85;

      cell.style.cssText = `background:rgba(${ri},${gi},${bi},${a});opacity:${0.25 + v * 0.75}`;
      grid.appendChild(cell);
    }
  }
}

buildHeatmap();


// ===== ANIMATED COUNTERS =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const fmt    = el.dataset.format;
  const dur    = 2000;
  const t0     = performance.now();

  function tick(now) {
    const progress = Math.min((now - t0) / dur, 1);
    const eased    = 1 - Math.pow(1 - progress, 4); // ease-out quart
    const current  = Math.round(eased * target);

    if (fmt === 'comma')   el.textContent = current.toLocaleString();
    else if (fmt === 'percent') el.textContent = current + '%';
    else el.textContent = current;

    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.counted) {
      e.target.dataset.counted = '1';
      animateCounter(e.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat-num').forEach(el => counterObs.observe(el));


// ===== SHAP BAR ANIMATION =====
const shapObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.shap-bar-fill').forEach((bar, i) => {
        setTimeout(() => bar.classList.add('animated'), i * 90);
      });
      shapObs.unobserve(e.target);
    }
  });
}, { threshold: 0.25 });

const shapBars = document.getElementById('shapBars');
if (shapBars) shapObs.observe(shapBars);


// ===== SCROLL REVEAL =====
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));


// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

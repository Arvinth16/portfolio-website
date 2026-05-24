// ===== LOADER =====
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
const loaderPct = document.getElementById('loaderPct');

let pct = 0;
const loaderInterval = setInterval(() => {
    pct += Math.random() * 15;
    if (pct >= 100) {
        pct = 100;
        clearInterval(loaderInterval);
        setTimeout(() => loader.classList.add('done'), 400);
    }
    loaderFill.style.width = pct + '%';
    loaderPct.textContent = Math.floor(pct) + '%';
}, 80);

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
});

(function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.transform = `translate(${followerX - 16}px, ${followerY - 16}px)`;
    requestAnimationFrame(animateFollower);
})();

// ===== NAVBAR SCROLL =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
reveals.forEach(el => revealObserver.observe(el));

// Auto-apply reveal to major content blocks
document.querySelectorAll(
    'section > *, .timeline-item, .project-card, .cert-card, .stack-item, .about-card-item'
).forEach((el, i) => {
    el.style.transitionDelay = (i % 5) * 0.08 + 's';
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// ===== EMAIL OBFUSCATION =====
const _e = [97, 114, 118, 105, 110, 116, 104, 115, 114, 105, 110, 105, 118, 97, 115, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109];
const email = _e.map(c => String.fromCharCode(c)).join('');

const emailLink = document.getElementById('contactEmail');
const emailBtn = document.getElementById('emailBtn');
if (emailLink) { emailLink.href = 'mailto:' + email; emailLink.textContent = email; }
if (emailBtn) { emailBtn.href = 'mailto:' + email; }

// ===== SMOOTH SCROLL (for nav links only, not contact links) =====
document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Scroll hint buttons
document.querySelectorAll('a[href^="#"]:not(.nav-links a)').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || !href.startsWith('#') || href.length <= 1) return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== GLOW BORDER INTENSITY ON SCROLL =====
const glowBorder = document.querySelector('.glow-border');
window.addEventListener('scroll', () => {
    const scrollFraction = Math.min(window.scrollY / (document.body.scrollHeight - window.innerHeight), 1);
    const intensity = 0.1 + scrollFraction * 0.25;
    glowBorder.style.borderColor = `rgba(168, 85, 247, ${intensity})`;
    glowBorder.style.boxShadow = `0 0 ${40 + scrollFraction * 60}px rgba(168, 85, 247, ${intensity * 0.3}) inset`;
});

// ===== HERO STATS COUNTER =====
function animateCounter(el, target, suffix = '') {
    let count = 0;
    const step = target / 60;
    const interval = setInterval(() => {
        count += step;
        if (count >= target) { count = target; clearInterval(interval); }
        el.textContent = (Number.isInteger(target) ? Math.floor(count) : count.toFixed(0)) + suffix;
    }, 16);
}

const heroObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
        document.querySelectorAll('.hero-stat span').forEach(el => {
            const text = el.textContent;
            const num = parseFloat(text);
            const suffix = text.replace(num, '');
            el.textContent = '0' + suffix;
            animateCounter(el, num, suffix);
        });
        heroObserver.disconnect();
    }
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats-row');
if (heroStats) heroObserver.observe(heroStats);

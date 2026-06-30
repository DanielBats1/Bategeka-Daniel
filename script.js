
// ─── Navbar scroll behaviour ───────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // add glass when scrolled
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // active nav highlight
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

// ─── Hamburger menu ────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  const isOpen = navLinksEl.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
// close on link click
navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ─── Typewriter Effect ─────────────────────────
const words = [
  'beautiful interfaces.',
  'scalable front ends.',
  'innovative solutions.',
];
let wIdx = 0, cIdx = 0, deleting = false;
const tw = document.getElementById('typewriter');

function typeWriter() {
  const word = words[wIdx];
  if (!deleting) {
    tw.textContent = word.slice(0, ++cIdx);
    if (cIdx === word.length) { deleting = true; setTimeout(typeWriter, 1800); return; }
    setTimeout(typeWriter, 80);
  } else {
    tw.textContent = word.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; wIdx = (wIdx + 1) % words.length; setTimeout(typeWriter, 400); return; }
    setTimeout(typeWriter, 42);
  }
}
typeWriter();

// ─── Animated counters ─────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    let count = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count + (target >= 30 ? '+' : '+');
      if (count >= target) clearInterval(interval);
    }, 28);
  });
}
// Trigger once when hero is in view
const heroObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateCounters(); heroObserver.disconnect(); }
}, { threshold: 0.4 });
heroObserver.observe(document.getElementById('home'));

// ─── Floating particles in hero ────────────────
function createParticle(container) {
  const p = document.createElement('div');
  const size = Math.random() * 4 + 2;
  const x    = Math.random() * 100;
  const dur  = Math.random() * 12 + 8;
  const delay = Math.random() * 6;
  p.style.cssText = `
    position:absolute;
    left:${x}%;
    bottom:-10px;
    width:${size}px;
    height:${size}px;
    border-radius:50%;
    background:rgba(${Math.random()>.5?'124,58,237':'6,182,212'},${Math.random()*.5+.2});
    animation:riseUp ${dur}s linear ${delay}s infinite;
    pointer-events:none;
  `;
  container.appendChild(p);
}
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes riseUp {
    0%   { transform:translateY(0) scale(1);   opacity:1; }
    100% { transform:translateY(-110vh) scale(0); opacity:0; }
  }
`;
document.head.appendChild(particleStyle);
const heroParticles = document.getElementById('heroParticles');
for (let i = 0; i < 30; i++) createParticle(heroParticles);

// ─── Scroll Reveal ─────────────────────────────
const revealEls = document.querySelectorAll('.about-grid, .section-header, .contact-grid, .footer-top');
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ─── Skill bars animated on sight ──────────────
const skillCards = document.querySelectorAll('.skill-card');
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      const delay = parseInt(e.target.dataset.delay || 0, 10);
      setTimeout(() => {
        e.target.classList.add('visible');
        const fill = e.target.querySelector('.skill-fill');
        if (fill) fill.style.width = fill.dataset.pct + '%';
      }, delay);
      skillObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });
skillCards.forEach(c => skillObserver.observe(c));



// ─── Contact form ──────────────────────────────
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('contactSubmitBtn');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name    = document.getElementById('contactName').value.trim();
  const email   = document.getElementById('contactEmail').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if (!name || !email || !message) {
    // shake the button
    submitBtn.style.animation = 'shake .4s ease';
    setTimeout(() => submitBtn.style.animation = '', 400);
    return;
  }

  // Actual sending using FormSubmit AJAX
  submitBtn.querySelector('.btn-text').textContent = 'Sending…';
  submitBtn.disabled = true;

  fetch('https://formsubmit.co/ajax/bategekadaniel@gmail.com', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      name: name,
      email: email,
      subject: document.getElementById('contactSubject').value.trim() || 'New Portfolio Message',
      message: message
    })
  })
  .then(response => {
    if (response.ok) {
      formSuccess.style.display = 'block';
      form.reset();
      setTimeout(() => formSuccess.style.display = 'none', 5000);
    } else {
      alert('Oops! Something went wrong. Please try again.');
    }
  })
  .catch(error => {
    console.error('Error sending message:', error);
    alert('Failed to send message. Please check your internet connection.');
  })
  .finally(() => {
    submitBtn.querySelector('.btn-text').textContent = 'Send Message';
    submitBtn.disabled = false;
  });
});

// shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    20%    {transform:translateX(-8px)}
    40%    {transform:translateX( 8px)}
    60%    {transform:translateX(-5px)}
    80%    {transform:translateX( 5px)}
  }
`;
document.head.appendChild(shakeStyle);



console.log('%c🚀 Bategeka Daniel Portfolio', 'color:#a855f7;font-size:20px;font-weight:bold');
console.log('%cBuild with ❤️ using Vanilla JS & CSS', 'color:#94a3b8;font-size:12px');

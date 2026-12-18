// Navigation

const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavigation() {
  navbar?.classList.toggle('scrolled', window.scrollY > 50);

  let current = 'home';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );
  });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();


// Mobile menu

const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

if (hamburger && navLinksEl) {

  function setMenu(open) {
    navLinksEl.classList.toggle('open', open);

    hamburger.textContent = open ? 'Close Menu' : 'Menu';

    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute(
      'aria-label',
      open ? 'Close menu' : 'Open menu'
    );
  }

  hamburger.addEventListener('click', () => {
    setMenu(!navLinksEl.classList.contains('open'));
  });

  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  setMenu(false);
}


// Typewriter animation

const typewriter = document.getElementById('typewriter');

if (typewriter) {

  const words = [
    'AI & computer vision systems.',
    'full-stack web & desktop apps.',
    'automated data pipelines.',
    'intelligent software solutions.'
  ];

  let word = 0;
  let character = 0;
  let deleting = false;

  function type() {

    const text = words[word];

    character += deleting ? -1 : 1;

    typewriter.textContent = text.slice(0, character);

    if (!deleting && character === text.length) {

      deleting = true;
      setTimeout(type, 1800);

    } else if (deleting && character === 0) {

      deleting = false;
      word = (word + 1) % words.length;

      setTimeout(type, 380);

    } else {

      setTimeout(type, deleting ? 38 : 70);

    }
  }

  type();
}


// Contact form

const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
const submit = document.getElementById('contactSubmitBtn');

if (form && success && submit) {

  form.addEventListener('submit', async event => {

    event.preventDefault();

    if (!form.reportValidity()) return;

    const fields = new FormData(form);

    const name = String(fields.get('name') || '').trim();
    const email = String(fields.get('email') || '').trim();
    const message = String(fields.get('message') || '').trim();

    const subject = String(fields.get('subject') || '').trim()
      || 'New Portfolio Message';

    if (!name || !email || !message) {
      alert('Please complete all required fields.');
      return;
    }

    const buttonText = submit.querySelector('.btn-text');

    buttonText.textContent = 'Sending...';
    submit.disabled = true;
    success.style.display = 'none';

    try {

      const response = await fetch(
        'https://formsubmit.co/ajax/bategekadaniel@gmail.com',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },

          body: JSON.stringify({
            name,
            email,
            subject,
            message
          })
        }
      );

      if (!response.ok) {
        throw new Error('Message submission failed');
      }

      success.style.display = 'block';

      form.reset();

      setTimeout(() => {
        success.style.display = 'none';
      }, 5000);

    } catch (error) {

      console.error(error);

      alert('Failed to send message. Please try again.');

    } finally {

      buttonText.textContent = 'Send Message';
      submit.disabled = false;

    }

  });

}
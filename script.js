/* TechRipple — script.js
   small UI glue: typing effect, mobile nav, contact form stub
*/

document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple typing effect
  const words = ['Build. Iterate. Scale.', 'Open-source tools.', 'Practical tutorials.'];
  const el = document.getElementById('typeword');
  const cursor = document.querySelector('.cursor');
  let w = 0, i = 0, deleting = false;

  function tick() {
    const word = words[w];
    if (!deleting) {
      el.textContent = word.slice(0, i + 1);
      i++;
      if (i === word.length) {
        deleting = true;
        setTimeout(tick, 1100);
        return;
      }
    } else {
      el.textContent = word.slice(0, i - 1);
      i--;
      if (i === 0) {
        deleting = false;
        w = (w + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 80 : 90);
  }
  tick();

  // Cursor blink
  setInterval(() => {
    cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
  }, 600);

  // Mobile nav toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  mobileToggle.addEventListener('click', () => {
    const hidden = mobileNav.getAttribute('aria-hidden') === 'true';
    mobileNav.style.display = hidden ? 'block' : 'none';
    mobileNav.setAttribute('aria-hidden', hidden ? 'false' : 'true');
  });

  // CTA desktop (simple demo)
  const ctaDesktop = document.getElementById('cta-desktop');
  ctaDesktop?.addEventListener('click', () => {
    ctaDesktop.textContent = 'Redirecting...';
    setTimeout(() => {
      ctaDesktop.textContent = 'Get Started';
      window.location.hash = '#contact';
    }, 700);
  });

  // Contact form stub (no backend) - validate and show a message
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(contactForm);
    const name = f.get('name')?.toString().trim();
    const email = f.get('email')?.toString().trim();
    const msg = f.get('message')?.toString().trim();

    if (!name || !email || !msg) {
      formStatus.textContent = 'Please complete all fields.';
      formStatus.style.color = '#ffb703';
      return;
    }

    formStatus.textContent = 'Sending message...';
    formStatus.style.color = '#4cc9f0';

    // fake send
    setTimeout(() => {
      formStatus.textContent = 'Thanks — message received! (Demo)';
      contactForm.reset();
    }, 900);
  });
});
/* TechRipple — script.js
   small UI glue: typing effect, mobile nav, contact form stub
*/

document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple typing effect
  const words = ['Build. Iterate. Scale.', 'Open-source tools.', 'Practical tutorials.'];
  const el = document.getElementById('typeword');
  const cursor = document.querySelector('.cursor');
  let w = 0, i = 0, deleting = false;

  function tick() {
    const word = words[w];
    if (!deleting) {
      el.textContent = word.slice(0, i + 1);
      i++;
      if (i === word.length) {
        deleting = true;
        setTimeout(tick, 1100);
        return;
      }
    } else {
      el.textContent = word.slice(0, i - 1);
      i--;
      if (i === 0) {
        deleting = false;
        w = (w + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 80 : 90);
  }
  tick();

  // Cursor blink
  setInterval(() => {
    cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
  }, 600);

  // Mobile nav toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  mobileToggle.addEventListener('click', () => {
    const hidden = mobileNav.getAttribute('aria-hidden') === 'true';
    mobileNav.style.display = hidden ? 'block' : 'none';
    mobileNav.setAttribute('aria-hidden', hidden ? 'false' : 'true');
  });

  // CTA desktop (simple demo)
  const ctaDesktop = document.getElementById('cta-desktop');
  ctaDesktop?.addEventListener('click', () => {
    ctaDesktop.textContent = 'Redirecting...';
    setTimeout(() => {
      ctaDesktop.textContent = 'Get Started';
      window.location.hash = '#contact';
    }, 700);
  });

  // Contact form stub (no backend) - validate and show a message
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(contactForm);
    const name = f.get('name')?.toString().trim();
    const email = f.get('email')?.toString().trim();
    const msg = f.get('message')?.toString().trim();

    if (!name || !email || !msg) {
      formStatus.textContent = 'Please complete all fields.';
      formStatus.style.color = '#ffb703';
      return;
    }

    formStatus.textContent = 'Sending message...';
    formStatus.style.color = '#4cc9f0';

    // fake send
    setTimeout(() => {
      formStatus.textContent = 'Thanks — message received! (Demo)';
      contactForm.reset();
    }, 900);
  });
});

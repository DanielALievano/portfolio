/* ===================================
   MAIN.JS
   Core site interactions
=================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initThemeToggle();
  initSmoothScroll();
  initActiveNavLinks();
  initExperienceTabs();
  initContactForm();
  initBackToTop();
  setFooterYear();
});

/* ========================
   NAVBAR — scroll effect
======================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ========================
   MOBILE MENU
======================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  const toggle = () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  };

  const close = () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.classList.remove('menu-open');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', toggle);

  // Close when a nav link is clicked
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', close);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* ========================
   THEME TOGGLE (dark / light)
======================== */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  if (!btn) return;

  const STORAGE_KEY = 'portfolio-theme';
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    if (icon) {
      icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  };

  // Apply stored or system preference
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* ========================
   SMOOTH SCROLL
======================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navHeight = document.getElementById('navbar')?.offsetHeight ?? 70;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ========================
   ACTIVE NAV LINKS (Intersection Observer)
======================== */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ========================
   EXPERIENCE TABS
======================== */
function initExperienceTabs() {
  const tabs = document.querySelectorAll('.exp-tab');
  const panels = document.querySelectorAll('.exp-panel');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Deactivate all
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach((p) => p.classList.remove('active'));

      // Activate selected
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });
}

/* ========================
   CONTACT FORM
======================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  const showStatus = (type, message) => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = `form-status ${type}`;
  };

  const setLoading = (loading) => {
    if (!submitBtn) return;
    const text = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.btn-loader');
    const icon = submitBtn.querySelector('.fa-paper-plane');

    submitBtn.disabled = loading;
    loader?.classList.toggle('hidden', !loading);
    text?.classList.toggle('hidden', loading);
    icon?.classList.toggle('hidden', loading);
  };

  const validate = () => {
    let valid = true;

    const fields = [
      { id: 'name', errId: 'name-error', message: 'Name is required.' },
      { id: 'email', errId: 'email-error', message: 'A valid email is required.' },
      { id: 'message', errId: 'message-error', message: 'Message cannot be empty.' },
    ];

    fields.forEach(({ id, errId, message }) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(errId);
      if (!input) return;

      const isEmpty = !input.value.trim();
      const isInvalidEmail =
        id === 'email' && !isEmpty && !/^\S+@\S+\.\S+$/.test(input.value);

      const hasError = isEmpty || isInvalidEmail;
      if (errEl) errEl.textContent = hasError ? message : '';
      input.style.borderColor = hasError ? 'var(--color-error)' : '';
      if (hasError) valid = false;
    });

    return valid;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    statusEl?.classList.remove('success', 'error');

    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      // TODO: replace this URL with your form handler endpoint
      // Options: Formspree, EmailJS, Netlify Forms, or your own API
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        showStatus('success', 'Message sent! I\'ll get back to you soon.');
        form.reset();
      } else {
        throw new Error('Server error');
      }
    } catch {
      showStatus('error', 'Something went wrong. Please email me directly.');
    } finally {
      setLoading(false);
    }
  });

  // Clear field errors on input
  form.querySelectorAll('.form-input').forEach((input) => {
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      const errEl = document.getElementById(`${input.id}-error`);
      if (errEl) errEl.textContent = '';
    });
  });
}

/* ========================
   BACK TO TOP
======================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const toggle = () => btn.classList.toggle('visible', window.scrollY > 400);
  window.addEventListener('scroll', toggle, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ========================
   FOOTER YEAR
======================== */
function setFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

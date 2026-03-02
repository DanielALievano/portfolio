/* ===================================
   ANIMATIONS.JS
   Scroll-triggered reveal animations
   via IntersectionObserver
=================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initProjectCardHover();
  initSkillBars();
  initTypewriter();
});

/* ========================
   SCROLL REVEAL
   Triggers .in-view on elements with
   .animate-fade-up / .animate-fade-left / etc.
======================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.animate-fade-up, .animate-fade-left, .animate-fade-right, .animate-scale'
  );
  if (!targets.length) return;

  // Trigger hero elements immediately (they're in the viewport on load)
  const heroEls = document.querySelectorAll('.hero .animate-fade-up, .hero .animate-fade-left');
  // Small delay so CSS transition has something to animate against
  requestAnimationFrame(() => {
    setTimeout(() => {
      heroEls.forEach((el) => el.classList.add('in-view'));
    }, 100);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          // Stop observing after first trigger (one-shot animation)
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  targets.forEach((el) => {
    // Skip hero elements — already handled above
    if (!el.closest('.hero')) {
      observer.observe(el);
    }
  });
}

/* ========================
   PROJECT CARD HOVER (tilt effect)
======================== */
function initProjectCardHover() {
  const cards = document.querySelectorAll('.project-card-small');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) * 6;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ========================
   SKILL BARS (optional — activate if you add
   skill bars to your HTML with .skill-bar elements)
======================== */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const percent = bar.dataset.percent ?? '80';
          bar.style.width = `${percent}%`;
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 }
  );

  bars.forEach((bar) => observer.observe(bar));
}

/* ========================
   TYPEWRITER EFFECT
   Usage: add class .typewriter to any element
   and a data-words='["word1","word2"]' attribute
======================== */
function initTypewriter() {
  const el = document.querySelector('.typewriter');
  if (!el) return;

  let words;
  try {
    words = JSON.parse(el.dataset.words || '[]');
  } catch {
    return;
  }

  if (!words.length) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 120;
  const deletingSpeed = 60;
  const pauseAfterWord = 1800;
  const pauseBeforeDelete = 400;

  const tick = () => {
    const currentWord = words[wordIndex % words.length];

    if (!isDeleting) {
      charIndex++;
      el.textContent = currentWord.slice(0, charIndex);

      if (charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(tick, pauseAfterWord);
        return;
      }
    } else {
      charIndex--;
      el.textContent = currentWord.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        wordIndex++;
        setTimeout(tick, pauseBeforeDelete);
        return;
      }
    }

    setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
  };

  tick();
}

/* ========================
   UTILITY: debounce
======================== */
function debounce(fn, delay = 150) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ========================
   PARTICLE BACKGROUND (optional)
   Uncomment and call initParticles() to enable.
======================== */
// function initParticles() {
//   const canvas = document.getElementById('particle-canvas');
//   if (!canvas) return;
//   const ctx = canvas.getContext('2d');
//   // ... particle implementation here
// }

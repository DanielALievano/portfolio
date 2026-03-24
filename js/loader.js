// Dramatic loading screen
(function () {
  const overlay = document.getElementById('loader-overlay');
  const fill    = document.getElementById('loader-bar-fill');
  const pct     = document.getElementById('loader-percent');

  if (!overlay) return;

  // Prevent scroll while loading
  document.body.style.overflow = 'hidden';

  let progress = 0;
  const duration = 2200; // ms total
  const interval = 30;   // tick every 30ms
  const steps = duration / interval;
  let tick = 0;

  const timer = setInterval(() => {
    tick++;
    // Ease-out curve: fast at start, slow near end
    const t = tick / steps;
    progress = Math.min(100, Math.round((1 - Math.pow(1 - t, 2.5)) * 100));

    fill.style.width = progress + '%';
    pct.textContent  = progress + '%';

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(dismiss, 300);
    }
  }, interval);

  function dismiss() {
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
    setTimeout(() => overlay.remove(), 700);
  }

  // Safety net — dismiss even if something hangs
  setTimeout(dismiss, duration + 1200);
})();

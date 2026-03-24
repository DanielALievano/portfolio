/* ===================================
   INTRO OVERLAY
   Muscular deadlift → burst lines → crack → shatter
=================================== */

(function () {
  const overlay    = document.getElementById('intro-overlay');
  if (!overlay) return;

  document.body.style.overflow = 'hidden';

  const lifterSvg   = document.getElementById('lifter-svg');
  const burstGroup  = document.getElementById('bg-burst');
  const energyRings = document.getElementById('energy-rings');
  const crackLines  = document.getElementById('crack-lines');
  const flash       = document.getElementById('intro-flash');

  const seq = (fn, ms) => setTimeout(fn, ms);

  /* ---- Build radial burst lines ---- */
  function buildBurstLines() {
    if (!burstGroup) return;

    const count       = 28;
    const innerRadius = 108;
    const outerRadius = 520;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const cos   = Math.cos(angle);
      const sin   = Math.sin(angle);

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', cos * innerRadius);
      line.setAttribute('y1', sin * innerRadius);
      line.setAttribute('x2', cos * outerRadius);
      line.setAttribute('y2', sin * outerRadius);

      // Alternate thick / medium / thin lines for depth
      const mod = i % 4;
      const strokeWidth = mod === 0 ? '3.5' : mod === 2 ? '1.8' : '0.9';
      const strokeColor = i % 2 === 0 ? '#64ffda' : '#0ea5e9';
      const opacity     = mod === 0 ? '0.65' : mod === 2 ? '0.4' : '0.22';
      const dashLen     = outerRadius - innerRadius;

      line.setAttribute('stroke', strokeColor);
      line.setAttribute('stroke-width', strokeWidth);
      line.setAttribute('opacity', opacity);
      line.setAttribute('stroke-dasharray', dashLen);
      line.setAttribute('stroke-dashoffset', dashLen);  // hidden
      line.setAttribute('stroke-linecap', 'round');
      line.style.setProperty('--dash-len', dashLen);
      line.classList.add('burst-line');

      burstGroup.appendChild(line);
    }
  }

  /* ---- Fire the burst lines outward ---- */
  function fireBurst() {
    const lines = burstGroup ? burstGroup.querySelectorAll('.burst-line') : [];
    lines.forEach((line, i) => {
      line.style.transition = `stroke-dashoffset 0.65s cubic-bezier(0.2,0.8,0.4,1) ${i * 0.012}s`;
      line.style.strokeDashoffset = '0';
    });
  }

  // --- Build lines before animation starts ---
  buildBurstLines();

  // Phase 1: lift animation is CSS-driven (delay 0.7s, duration 1.35s → done ~2.05s)

  // Phase 2: burst lines shoot out at peak of lift
  seq(fireBurst, 1900);

  // Phase 3: energy rings pop
  seq(() => {
    energyRings && energyRings.classList.add('active');
  }, 2000);

  // Phase 4: SVG glow burst
  seq(() => {
    lifterSvg && lifterSvg.classList.add('powered');
  }, 2050);

  // Phase 5: screen shake
  seq(() => {
    overlay.classList.add('shaking');
    seq(() => overlay.classList.remove('shaking'), 500);
  }, 2300);

  // Phase 6: crack lines draw in
  seq(() => {
    crackLines && crackLines.classList.add('visible');
  }, 2600);

  // Phase 7: white flash
  seq(() => {
    flash && flash.classList.add('active');
  }, 2900);

  // Phase 8: shatter
  seq(() => {
    overlay.classList.add('shattering');
  }, 3000);

  // Phase 9: remove overlay
  seq(() => {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
  }, 3950);
})();

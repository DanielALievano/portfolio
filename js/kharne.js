// Kharne the Betrayer — Konami code Easter egg
(function () {

  // ── Hint — injected into a random paragraph on the page ──────────────────
  function injectHint() {
    const paras = Array.from(document.querySelectorAll('p, .section-description, .about-text'));
    if (!paras.length) return;
    const target = paras[Math.floor(Math.random() * paras.length)];
    const hint = document.createElement('span');
    hint.textContent = ' ↑↑↓↓←→←→';
    hint.title = 'there is something here...';
    hint.style.cssText = [
      'opacity:0.30',
      'font-family:"Fira Code",monospace',
      'font-size:0.75em',
      'letter-spacing:0.05em',
      'user-select:none',
      'pointer-events:none',
    ].join(';');
    target.appendChild(hint);
  }

  // ── Konami code listener ──────────────────────────────────────────────────
  const KONAMI = [
    'ArrowUp','ArrowUp',
    'ArrowDown','ArrowDown',
    'ArrowLeft','ArrowRight',
    'ArrowLeft','ArrowRight',
    'b','a',
  ];
  let idx = 0;

  document.addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === KONAMI[idx]) {
      idx++;
      if (idx === KONAMI.length) {
        idx = 0;
        if (!document.getElementById('kharne-sprite')) initKharne();
      }
    } else {
      idx = key === KONAMI[0] ? 1 : 0;
    }
  });

  // ── Main init — called after Konami ──────────────────────────────────────
  function initKharne() {
    const W = 124;
    const H = 64;

    // Sprite
    const sprite = document.createElement('div');
    sprite.id = 'kharne-sprite';
    sprite.style.cssText = [
      'position:fixed',
      'z-index:99999',
      'cursor:grab',
      'user-select:none',
      'pointer-events:auto',
      'width:'  + W + 'px',
      'height:' + H + 'px',
      'filter:drop-shadow(0 0 8px rgba(255,60,0,0.85))',
      'transition:filter 0.12s',
      'will-change:transform',
    ].join(';');

    const img = document.createElement('img');
    img.src = './assets/images/kharne.png';
    img.alt = 'Kharne the Betrayer';
    img.style.cssText = [
      'width:100%',
      'height:100%',
      'image-rendering:pixelated',
      'image-rendering:crisp-edges',
      'pointer-events:none',
      'display:block',
    ].join(';');
    sprite.appendChild(img);

    // Speech bubble
    const bubble = document.createElement('div');
    bubble.style.cssText = [
      'position:absolute',
      'bottom:102%',
      'left:50%',
      'transform:translateX(-50%)',
      'background:#110000',
      'color:#ff2200',
      'border:2px solid #8b0000',
      'border-radius:6px',
      'padding:5px 12px',
      'font-family:"Fira Code",monospace',
      'font-size:13px',
      'font-weight:bold',
      'white-space:nowrap',
      'opacity:0',
      'transition:opacity 0.2s',
      'pointer-events:none',
      'letter-spacing:0.05em',
    ].join(';');
    bubble.textContent = 'BLOOD FOR THE BLOOD GOD!';
    sprite.appendChild(bubble);

    // Dismiss bar
    const dismissBar = document.createElement('div');
    dismissBar.style.cssText = [
      'position:fixed',
      'top:0',
      'left:0',
      'right:0',
      'z-index:100000',
      'background:#110000',
      'border-bottom:1px solid #8b0000',
      'display:flex',
      'align-items:center',
      'justify-content:center',
      'padding:6px 0',
    ].join(';');

    const dismissBtn = document.createElement('button');
    dismissBtn.textContent = 'dismiss kharne';
    dismissBtn.style.cssText = [
      'background:none',
      'border:1px solid #8b0000',
      'color:#ff2200',
      'font-family:"Fira Code",monospace',
      'font-size:11px',
      'letter-spacing:0.06em',
      'padding:3px 14px',
      'border-radius:3px',
      'cursor:pointer',
    ].join(';');

    dismissBtn.addEventListener('click', () => {
      sprite.remove();
      dismissBar.remove();
    });

    dismissBar.appendChild(dismissBtn);
    document.body.appendChild(dismissBar);
    document.body.appendChild(sprite);

    // Position
    let x = Math.max(0, (window.innerWidth  - W) * 0.3);
    let y = Math.max(0, (window.innerHeight - H) * 0.3);
    const baseSpeed = 2.2;
    const angle = Math.random() * Math.PI * 2;
    let vx = Math.cos(angle) * baseSpeed;
    let vy = Math.sin(angle) * baseSpeed;
    sprite.style.left = x + 'px';
    sprite.style.top  = y + 'px';

    // Drag-to-throw
    let isDragging = false;
    let dragOffsetX, dragOffsetY;
    let hist = [];

    sprite.addEventListener('mousedown', (e) => {
      isDragging = true;
      dragOffsetX = e.clientX - x;
      dragOffsetY = e.clientY - y;
      hist = [{ x: e.clientX, y: e.clientY, t: Date.now() }];
      sprite.style.cursor = 'grabbing';
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      x = e.clientX - dragOffsetX;
      y = e.clientY - dragOffsetY;
      sprite.style.left = x + 'px';
      sprite.style.top  = y + 'px';
      hist.push({ x: e.clientX, y: e.clientY, t: Date.now() });
      if (hist.length > 8) hist.shift();
    });

    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      sprite.style.cursor = 'grab';
      if (hist.length >= 2) {
        const a = hist[0];
        const b = hist[hist.length - 1];
        const dt = b.t - a.t;
        if (dt > 0) {
          const scale = 16 / dt;
          vx = (b.x - a.x) * scale;
          vy = (b.y - a.y) * scale;
          const spd = Math.sqrt(vx * vx + vy * vy);
          const maxSpd = 18;
          if (spd > maxSpd) { vx = vx / spd * maxSpd; vy = vy / spd * maxSpd; }
          if (spd < baseSpeed) { vx = vx / spd * baseSpeed; vy = vy / spd * baseSpeed; }
        }
      }
    });

    // Wall flash
    let flashTimer;
    function flash() {
      sprite.style.filter = 'drop-shadow(0 0 20px rgba(255,80,0,1)) brightness(1.6)';
      clearTimeout(flashTimer);
      flashTimer = setTimeout(() => {
        sprite.style.filter = 'drop-shadow(0 0 8px rgba(255,60,0,0.85))';
      }, 130);
    }

    // Quote bubble
    let quoteTimer;
    function showQuote() {
      bubble.style.opacity = '1';
      clearTimeout(quoteTimer);
      quoteTimer = setTimeout(() => { bubble.style.opacity = '0'; }, 2000);
    }

    // Animation loop
    function tick() {
      if (!isDragging) {
        const maxX = window.innerWidth  - W;
        const maxY = window.innerHeight - H;
        let bounced = false;

        x += vx;
        y += vy;

        if (x <= 0)    { x = 0;    vx =  Math.abs(vx); bounced = true; }
        if (x >= maxX) { x = maxX; vx = -Math.abs(vx); bounced = true; }
        if (y <= 0)    { y = 0;    vy =  Math.abs(vy); bounced = true; }
        if (y >= maxY) { y = maxY; vy = -Math.abs(vy); bounced = true; }

        if (bounced) flash();

        sprite.style.left = x + 'px';
        sprite.style.top  = y + 'px';
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);

    // Click (no drag) → quote + speed burst
    let mouseDownX, mouseDownY;
    sprite.addEventListener('mousedown', (e) => { mouseDownX = e.clientX; mouseDownY = e.clientY; });
    sprite.addEventListener('mouseup', (e) => {
      const dx = e.clientX - mouseDownX;
      const dy = e.clientY - mouseDownY;
      if (Math.sqrt(dx * dx + dy * dy) < 5) {
        showQuote();
        const boost = 1.7;
        vx *= boost; vy *= boost;
        setTimeout(() => { vx /= boost; vy /= boost; }, 900);
      }
    });

    // Contact form popup
    document.addEventListener('kharne:contact-sent', function onSent() {
      buildPopup();
    });
  }

  // ── Contact popup ─────────────────────────────────────────────────────────
  function buildPopup() {
    const overlay = document.createElement('div');
    overlay.style.cssText = [
      'position:fixed',
      'inset:0',
      'z-index:999999',
      'background:rgba(0,0,0,0.75)',
      'display:flex',
      'align-items:center',
      'justify-content:center',
      'opacity:0',
      'transition:opacity 0.3s',
    ].join(';');

    const box = document.createElement('div');
    box.style.cssText = [
      'background:#0f0000',
      'border:3px solid #8b0000',
      'border-radius:10px',
      'padding:36px 48px',
      'text-align:center',
      'transform:scale(0.85)',
      'transition:transform 0.3s',
      'max-width:420px',
    ].join(';');

    const khImg = document.createElement('img');
    khImg.src = './assets/images/kharne.png';
    khImg.style.cssText = [
      'width:248px',
      'height:128px',
      'image-rendering:pixelated',
      'image-rendering:crisp-edges',
      'display:block',
      'margin:0 auto 20px',
    ].join(';');

    const msg = document.createElement('p');
    msg.textContent = 'enjoy the kharn';
    msg.style.cssText = [
      'color:#ff2200',
      'font-family:"Fira Code",monospace',
      'font-size:22px',
      'font-weight:bold',
      'letter-spacing:0.08em',
      'margin:0 0 8px',
    ].join(';');

    const sub = document.createElement('p');
    sub.textContent = 'BLOOD FOR THE BLOOD GOD!';
    sub.style.cssText = [
      'color:#8b0000',
      'font-family:"Fira Code",monospace',
      'font-size:11px',
      'letter-spacing:0.12em',
      'margin:0 0 24px',
    ].join(';');

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '[ dismiss ]';
    closeBtn.style.cssText = [
      'background:none',
      'border:2px solid #8b0000',
      'color:#ff2200',
      'font-family:"Fira Code",monospace',
      'font-size:13px',
      'padding:8px 20px',
      'border-radius:4px',
      'cursor:pointer',
      'letter-spacing:0.05em',
    ].join(';');

    const dismiss = () => {
      overlay.style.opacity = '0';
      box.style.transform = 'scale(0.85)';
      setTimeout(() => overlay.remove(), 300);
    };

    closeBtn.addEventListener('click', dismiss);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) dismiss(); });

    box.appendChild(khImg);
    box.appendChild(msg);
    box.appendChild(sub);
    box.appendChild(closeBtn);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    requestAnimationFrame(() => requestAnimationFrame(() => {
      overlay.style.opacity = '1';
      box.style.transform = 'scale(1)';
    }));
  }

  // Inject hint after DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectHint);
  } else {
    injectHint();
  }

})();

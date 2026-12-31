/* =========================================================
   Happy New Year 2027 — Sunflower Proposal Interactivity
   - Ambient drifting petals & golden sparkles
   - Interactive Polaroid photo preview & caption editor
   - Playful escaping "No" button + glowing "Yes" button
   - Fullscreen sunflower & golden confetti celebration
   ========================================================= */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- 1. Scroll Reveal Choreography ----------
  const revealSections = document.querySelectorAll('.section-reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealSections.forEach((el) => observer.observe(el));
  } else {
    revealSections.forEach((el) => el.classList.add('is-visible'));
  }

  // ---------- 2. Ambient Floating Sunflower Petals ----------
  const petalCanvas = document.getElementById('petal-canvas');
  const pCtx = petalCanvas.getContext('2d');
  let pWidth = 0;
  let pHeight = 0;
  let petals = [];
  let sparkles = [];

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    pWidth = window.innerWidth;
    pHeight = window.innerHeight;

    petalCanvas.width = pWidth * dpr;
    petalCanvas.height = pHeight * dpr;
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    celebrationCanvas.width = pWidth * dpr;
    celebrationCanvas.height = pHeight * dpr;
    cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createPetal(randomY = false) {
    const palette = ['#FACC15', '#FBBF24', '#FDE047', '#F59E0B', '#FDE68A'];
    return {
      x: Math.random() * pWidth,
      y: randomY ? Math.random() * pHeight : -24 - Math.random() * 80,
      size: 6 + Math.random() * 10,
      speedY: 0.45 + Math.random() * 0.85,
      speedX: -0.35 + Math.random() * 0.7,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.015,
      angle: Math.random() * Math.PI * 2,
      spin: -0.02 + Math.random() * 0.04,
      opacity: 0.35 + Math.random() * 0.42,
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  function initPetals() {
    const count = Math.min(26, Math.max(12, Math.floor(window.innerWidth / 55)));
    petals = Array.from({ length: count }, () => createPetal(true));
  }

  function drawPetal(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.quadraticCurveTo(p.size * 0.55, 0, 0, p.size);
    ctx.quadraticCurveTo(-p.size * 0.55, 0, 0, -p.size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  let tick = 0;
  function animateAmbient() {
    pCtx.clearRect(0, 0, pWidth, pHeight);
    tick += 1;

    for (let i = 0; i < petals.length; i += 1) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(tick * p.swaySpeed + p.swayOffset) * 0.45;
      p.angle += p.spin;

      if (p.y > pHeight + 30 || p.x < -40 || p.x > pWidth + 40) {
        petals[i] = createPetal(false);
      }
      drawPetal(pCtx, petals[i]);
    }

    // Mouse/tap golden sparkles
    for (let i = sparkles.length - 1; i >= 0; i -= 1) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.025;
      if (s.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      pCtx.save();
      pCtx.globalAlpha = s.life;
      pCtx.fillStyle = s.color;
      pCtx.beginPath();
      pCtx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.restore();
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(animateAmbient);
    }
  }

  let lastSparkle = 0;
  window.addEventListener('pointermove', (e) => {
    if (prefersReducedMotion) return;
    const now = performance.now();
    if (now - lastSparkle < 55) return;
    lastSparkle = now;
    sparkles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -0.4 - Math.random() * 0.8,
      r: 2.2 + Math.random() * 2.8,
      life: 0.9,
      color: Math.random() > 0.5 ? '#FACC15' : '#F59E0B',
    });
  });

  // ---------- 3. Celebration Canvas (Confetti + Sunflowers) ----------
  const celebrationCanvas = document.getElementById('celebration-canvas');
  const cCtx = celebrationCanvas.getContext('2d');
  let bursts = [];
  let celebrationRunning = false;

  function drawMiniSunflower(ctx, x, y, r, rotation, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;

    const petalCount = 10;
    for (let i = 0; i < petalCount; i += 1) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / petalCount);
      ctx.fillStyle = i % 2 === 0 ? '#FACC15' : '#F59E0B';
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.72, r * 0.24, r * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = '#4A2E14';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawHeart(ctx, x, y, size, color, alpha, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size;
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(s, -s * 0.4, s * 1.1, s * 0.8, 0, s * 1.45);
    ctx.bezierCurveTo(-s * 1.1, s * 0.8, -s, -s * 0.4, 0, s * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function launchCelebration(originX = pWidth / 2, originY = pHeight * 0.52, intensity = 1) {
    const count = Math.round(95 * intensity);
    const colors = ['#FACC15', '#F59E0B', '#FDE047', '#FCD34D', '#D97706', '#FEF08A', '#FB7185'];

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (3 + Math.random() * 9.5) * (intensity > 1 ? 1.1 : 0.92);
      const roll = Math.random();
      const type = roll < 0.2 ? 'sunflower' : roll < 0.38 ? 'heart' : roll < 0.72 ? 'petal' : 'ribbon';

      bursts.push({
        type,
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.8,
        gravity: type === 'petal' ? 0.09 : 0.14,
        drag: 0.985,
        size: type === 'sunflower' ? 12 + Math.random() * 10 : 6 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.16,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.0055 + Math.random() * 0.007,
      });
    }

    if (!celebrationRunning) {
      celebrationRunning = true;
      animateCelebration();
    }
  }

  function animateCelebration() {
    cCtx.clearRect(0, 0, pWidth, pHeight);

    for (let i = bursts.length - 1; i >= 0; i -= 1) {
      const b = bursts[i];
      b.vx *= b.drag;
      b.vy = b.vy * b.drag + b.gravity;
      b.x += b.vx;
      b.y += b.vy;
      b.rotation += b.spin;
      b.life -= b.decay;

      if (b.life <= 0 || b.y > pHeight + 60) {
        bursts.splice(i, 1);
        continue;
      }

      if (b.type === 'sunflower') {
        drawMiniSunflower(cCtx, b.x, b.y, b.size, b.rotation, b.life);
      } else if (b.type === 'heart') {
        drawHeart(cCtx, b.x, b.y, b.size * 0.72, b.color, b.life, b.rotation);
      } else if (b.type === 'petal') {
        drawPetal(cCtx, {
          x: b.x,
          y: b.y,
          size: b.size,
          angle: b.rotation,
          opacity: b.life,
          color: b.color,
        });
      } else {
        cCtx.save();
        cCtx.translate(b.x, b.y);
        cCtx.rotate(b.rotation);
        cCtx.globalAlpha = b.life;
        cCtx.fillStyle = b.color;
        cCtx.fillRect(-b.size * 0.65, -b.size * 0.25, b.size * 1.3, b.size * 0.5);
        cCtx.restore();
      }
    }

    if (bursts.length > 0) {
      requestAnimationFrame(animateCelebration);
    } else {
      celebrationRunning = false;
      cCtx.clearRect(0, 0, pWidth, pHeight);
    }
  }

  // Initialize canvases
  resizeCanvases();
  initPetals();
  animateAmbient();
  window.addEventListener('resize', () => {
    resizeCanvases();
    initPetals();
  });

  // Header "Scatter Petals" button
  const scatterBtn = document.getElementById('sparkle-burst-btn');
  scatterBtn.addEventListener('click', () => {
    launchCelebration(pWidth * 0.5, 90, 0.7);
  });

  // ---------- 4. Special Polaroid Photo Preview & Caption ----------
  const photoInput = document.getElementById('photo-upload-input');
  const keepsakePhoto = document.getElementById('keepsake-photo');
  const polaroidCard = document.getElementById('polaroid-card');
  const resetPhotoBtn = document.getElementById('reset-photo-btn');
  const captionInput = document.getElementById('caption-input');
  const polaroidCaption = document.getElementById('polaroid-caption');
  const defaultPhotoSrc = keepsakePhoto.getAttribute('src');

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      polaroidCard.classList.remove('is-developing');
      // Force reflow so the develop animation replays cleanly
      void polaroidCard.offsetWidth;
      keepsakePhoto.src = event.target.result;
      keepsakePhoto.alt = 'Our special photo framed in golden sunlight';
      polaroidCard.classList.add('is-developing');
      resetPhotoBtn.hidden = false;
      launchCelebration(pWidth * 0.35, pHeight * 0.5, 0.5);
    };
    reader.readAsDataURL(file);
  });

  resetPhotoBtn.addEventListener('click', () => {
    keepsakePhoto.src = defaultPhotoSrc;
    keepsakePhoto.alt = 'Golden hour field of sunflowers waiting for our favorite photo';
    photoInput.value = '';
    resetPhotoBtn.hidden = true;
  });

  captionInput.addEventListener('input', () => {
    const val = captionInput.value.trim();
    polaroidCaption.textContent = val || 'My favorite sunshine, right here.';
  });

  // ---------- 5. Playful Yes / No Proposal Buttons ----------
  const playground = document.getElementById('button-playground');
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const playfulHint = document.getElementById('playful-hint');
  const questionView = document.getElementById('question-view');
  const celebrationView = document.getElementById('celebration-view');
  const bloomAgainBtn = document.getElementById('bloom-again-btn');
  const replayBtn = document.getElementById('replay-question-btn');

  const noMessages = [
    'No',
    'Are you sure?',
    'Think again!',
    'Pretty please?',
    'Don\u2019t break my heart!',
    'You can\u2019t catch me!',
    'Wrong button!',
    'Try the yellow one!',
    'Okay, say Yes now!'
  ];

  const hints = [
    'Go ahead, choose honestly\u2026 (though the \u201cNo\u201d button is a little shy).',
    'Oops! It slipped away. Maybe the golden button feels safer?',
    'Nice try! This sunflower really wants to keep you every year.',
    'The \u201cYes\u201d button is growing happier with every attempt.',
    'Still trying \u201cNo\u201d? You know your heart already picked Yes!',
    'Okay, the \u201cNo\u201d button has officially surrendered. Press Yes!'
  ];

  let dodgeCount = 0;

  function moveNoButton() {
    dodgeCount += 1;

    // Update playful label & hint
    const labelIndex = Math.min(dodgeCount, noMessages.length - 1);
    noBtn.textContent = noMessages[labelIndex];

    const hintIndex = Math.min(dodgeCount, hints.length - 1);
    playfulHint.textContent = hints[hintIndex];

    // Gently grow the Yes button (capped for clean layout)
    const yesScale = Math.min(1 + dodgeCount * 0.055, 1.32);
    yesBtn.style.setProperty('--yes-scale', yesScale.toFixed(3));

    // Shrink the No button subtly after several dodges
    const noScale = Math.max(1 - dodgeCount * 0.035, 0.78);

    // Compute safe bounds inside the playground so it never escapes or overlaps Yes
    const arenaRect = playground.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();

    // Switch to absolute positioning inside the arena
    noBtn.classList.add('is-floating');
    const btnW = noBtn.offsetWidth * noScale;
    const btnH = noBtn.offsetHeight * noScale;
    const pad = 10;

    const maxX = Math.max(pad, arenaRect.width - btnW - pad);
    const maxY = Math.max(pad, arenaRect.height - btnH - pad);

    const yesRel = {
      left: yesRect.left - arenaRect.left - 16,
      right: yesRect.right - arenaRect.left + 16,
      top: yesRect.top - arenaRect.top - 16,
      bottom: yesRect.bottom - arenaRect.top + 16,
    };

    let targetX = pad;
    let targetY = pad;

    for (let attempt = 0; attempt < 24; attempt += 1) {
      const rx = pad + Math.random() * Math.max(0, maxX - pad);
      const ry = pad + Math.random() * Math.max(0, maxY - pad);

      const overlapsYes =
        rx < yesRel.right &&
        rx + btnW > yesRel.left &&
        ry < yesRel.bottom &&
        ry + btnH > yesRel.top;

      targetX = rx;
      targetY = ry;
      if (!overlapsYes) break;
    }

    noBtn.style.left = `${targetX}px`;
    noBtn.style.top = `${targetY}px`;
    noBtn.style.transform = `scale(${noScale.toFixed(3)})`;
  }

  // Dodge on desktop hover, keyboard focus, mobile touch, and click
  noBtn.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') {
      moveNoButton();
    }
  });

  noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });

  noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
  });

  // Clicking YES -> Grand Celebration!
  yesBtn.addEventListener('click', () => {
    const rect = yesBtn.getBoundingClientRect();
    launchCelebration(rect.left + rect.width / 2, rect.top + rect.height / 2, 1.45);

    setTimeout(() => {
      launchCelebration(pWidth * 0.25, pHeight * 0.38, 0.85);
      launchCelebration(pWidth * 0.75, pHeight * 0.38, 0.85);
    }, 360);

    questionView.hidden = true;
    celebrationView.hidden = false;
  });

  bloomAgainBtn.addEventListener('click', () => {
    launchCelebration(pWidth * 0.5, pHeight * 0.45, 1.35);
    setTimeout(() => {
      launchCelebration(pWidth * 0.3, pHeight * 0.35, 0.75);
      launchCelebration(pWidth * 0.7, pHeight * 0.35, 0.75);
    }, 280);
  });

  replayBtn.addEventListener('click', () => {
    dodgeCount = 0;
    noBtn.classList.remove('is-floating');
    noBtn.style.left = '';
    noBtn.style.top = '';
    noBtn.style.transform = '';
    noBtn.textContent = noMessages[0];
    yesBtn.style.setProperty('--yes-scale', '1');
    playfulHint.textContent = hints[0];
    celebrationView.hidden = true;
    questionView.hidden = false;
  });
})();

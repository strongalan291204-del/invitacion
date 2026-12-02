(() => {
  const form = document.querySelector('.rsvp-form-container');
  const btn = form.querySelector('.rsvp-submit-btn');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  canvas.className = 'confetti';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let parts = [], raf = 0, w = 0, h = 0;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener('resize', resize);

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    parts = parts.filter(p => p.life > 0 && p.y < h + 40);
    for (const p of parts) {
      p.vy += .28; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= .008;
      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.283); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    raf = parts.length ? requestAnimationFrame(tick) : (ctx.clearRect(0, 0, w, h), 0);
  };

  const burst = (x, y) => {
    const colors = ['#0b0b0b', '#0b0b0b', '#8d8a83', '#c9c5bb', '#ffffff', '#e8e2d2'];
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * 6.283, v = 4 + Math.random() * 9;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, w: 6 + Math.random() * 7, h: 4 + Math.random() * 5,
        r: Math.random() * 6.28, vr: (Math.random() - .5) * .4, c: colors[i % colors.length], life: 1, round: Math.random() < .3 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  };

  // El nombre no puede ir vacío ni solo con espacios.
  const nombre = form.querySelector('#nombre');
  nombre.addEventListener('input', () => nombre.setCustomValidity(nombre.value.trim() ? '' : 'Escribe tu nombre completo'));

  form.addEventListener('submit', e => {
    if (reduce || form.dataset.sent) return;
    e.preventDefault();
    form.dataset.sent = '1';
    const r = btn.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2);
    btn.textContent = 'Enviando…';
    btn.disabled = true;
    setTimeout(() => form.submit(), 900);
  });
})();

// Música de fondo: suena siempre, sin botón para apagarla.
// Los navegadores bloquean el sonido automático, así que se intenta al abrir
// y, si lo bloquean, arranca con el primer toque o clic en cualquier parte.
(() => {
  const audio = document.getElementById('bgm');
  if (!audio) return;
  audio.loop = true;
  audio.volume = 0.85;
  let started = false;
  const events = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];

  const off = () => events.forEach(ev => removeEventListener(ev, unlock, true));
  const start = () => audio.play().then(() => { started = true; off(); }).catch(() => {});
  function unlock() { if (!started) start(); }

  events.forEach(ev => addEventListener(ev, unlock, true));
  start();

  // Si la pestaña vuelve a primer plano y la música quedó pausada, se reanuda.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && started && audio.paused) audio.play().catch(() => {});
  });
  // Por si algo la pausa (llamada, otra app), se vuelve a poner.
  audio.addEventListener('pause', () => {
    if (started && !document.hidden && !audio.ended) setTimeout(() => audio.play().catch(() => {}), 300);
  });
})();

// Dress Code: aparece suavemente al llegar con el scroll.
(() => {
  const items = document.querySelectorAll('[data-r]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!items.length || reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  items.forEach(el => io.observe(el));
})();

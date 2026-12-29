/* ============================================================
   Dayana Sanchez — Portfolio interactions (no libraries)
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Scroll progress bar ---------- */
  const progress = document.getElementById('progress');
  function onScrollProgress() {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progress.style.width = (scrolled * 100) + '%';
  }
  window.addEventListener('scroll', onScrollProgress, { passive: true });
  onScrollProgress();

  /* ============================================================
     CUSTOM CURSOR
     ============================================================ */
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (hasHover && dot && ring) {
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    function ringLoop() {
      rx += (mx - rx) * 0.18; // ~60ms lag
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(ringLoop);
    }
    ringLoop();

    // accent + click states via delegation
    document.addEventListener('mouseover', e => {
      const accentEl = e.target.closest('[data-accent]');
      ring.classList.remove('green', 'blue', 'purple');
      if (accentEl) ring.classList.add(accentEl.getAttribute('data-accent'));
      const clickable = e.target.closest('a, button, .card, [role="button"]');
      ring.classList.toggle('click', !!clickable);
    });
  }

  /* ============================================================
     HERO HEADLINE — staggered words
     ============================================================ */
  document.querySelectorAll('.hero .word').forEach((w, i) => {
    w.style.animationDelay = (0.1 + i * 0.08) + 's';
  });

  /* ============================================================
     PARTICLE CANVAS
     ============================================================ */
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, dots = [];
    const COUNT = 90, LINK = 120, MOUSE_R = 120;
    let mouse = { x: -9999, y: -9999 };

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    function init() {
      dots = [];
      for (let i = 0; i < COUNT; i++) {
        dots.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35
        });
      }
    }
    resize(); init();
    window.addEventListener('resize', () => { resize(); init(); });

    if (hasHover) {
      window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
      window.addEventListener('mouseout', () => { mouse.x = -9999; mouse.y = -9999; });
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        // wrap
        if (d.x < 0) d.x = W; if (d.x > W) d.x = 0;
        if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;
        // mouse repulsion
        if (hasHover) {
          const dx = d.x - mouse.x, dy = d.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_R && dist > 0) {
            const force = (MOUSE_R - dist) / MOUSE_R;
            d.x += (dx / dist) * force * 2.2;
            d.y += (dy / dist) * force * 2.2;
          }
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.fill();
      }
      // links
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(123,92,255,${0.12 * (1 - dist / LINK)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    if (!reduceMotion) frame();
    else { // static single render
      frame.length; ctx.clearRect(0,0,W,H);
      for (const d of dots) { ctx.beginPath(); ctx.arc(d.x,d.y,2,0,Math.PI*2); ctx.fillStyle='rgba(255,255,255,0.15)'; ctx.fill(); }
    }
  }

  /* ============================================================
     STAT COUNTERS
     ============================================================ */
  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const dur = 1200, start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      el.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }
  const statObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) { animateCount(en.target); obs.unobserve(en.target); }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('[data-count]').forEach(el => statObs.observe(el));

  /* ============================================================
     SCROLL REVEAL (with grid stagger)
     ============================================================ */
  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const delay = parseFloat(en.target.getAttribute('data-delay') || 0);
        en.target.style.transitionDelay = delay + 'ms';
        en.target.classList.add('in');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
  // stagger cards within any grid
  document.querySelectorAll('[data-stagger]').forEach(grid => {
    grid.querySelectorAll('.reveal').forEach((c, i) => c.setAttribute('data-delay', i * 80));
  });

  /* ============================================================
     3D TILT + specular highlight
     ============================================================ */
  if (hasHover) {
    document.querySelectorAll('.card.tilt').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 16; // ±8
        const ry = (px - 0.5) * 16;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        card.style.setProperty('--mx', (px * 100) + '%');
        card.style.setProperty('--my', (py * 100) + '%');
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ============================================================
     TERMINAL TYPEWRITER LOOP
     ============================================================ */
  const termOut = document.getElementById('term-out');
  if (termOut) {
    const lines = [
      '$ curl -X POST https://your-hsip.app/v1/identity \\',
      '  -H "Authorization: Bearer hsip_..."',
      '✅ Identity created',
      '✅ Ed25519 keypair generated',
      '✅ Key saved to ~/.hsip/admin.key',
      '$ hsip agent register claude',
      '✅ AI agent "claude" registered',
      '   Monitoring: 0 req/min  [NORMAL]',
      '⚠  Agent velocity: 847 req/min',
      '🚫 Agent "claude" auto-revoked',
      '   Audit entry written. Consent required to restore.'
    ];
    const full = lines.join('\n');
    let i = 0;
    function type() {
      if (i <= full.length) {
        termOut.textContent = full.slice(0, i);
        i++;
        setTimeout(type, full[i - 1] === '\n' ? 90 : 18 + Math.random() * 22);
      } else {
        setTimeout(() => {
          termOut.style.transition = 'opacity .5s';
          termOut.style.opacity = '0';
          setTimeout(() => { i = 0; termOut.style.opacity = '1'; type(); }, 600);
        }, 2500);
      }
    }
    if (!reduceMotion) {
      // start when in view
      const tObs = new IntersectionObserver((e, o) => {
        if (e[0].isIntersecting) { type(); o.disconnect(); }
      }, { threshold: 0.3 });
      tObs.observe(termOut);
    } else {
      termOut.textContent = full;
    }
  }

  /* ============================================================
     GUIDE CARD DEAL
     ============================================================ */
  const guideGrid = document.getElementById('guide-grid');
  if (guideGrid) {
    const cards = [...guideGrid.querySelectorAll('.deal')];
    cards.forEach(c => {
      c.style.setProperty('--rot', ((Math.random() - 0.5) * 24).toFixed(1) + 'deg');
      const r = c.getBoundingClientRect();
    });
    const dealObs = new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting) {
        cards.forEach((c, i) => {
          setTimeout(() => c.classList.add('dealt'), i * 60);
        });
        obs.disconnect();
      }
    }, { threshold: 0.15 });
    dealObs.observe(guideGrid);
  }

  /* ============================================================
     CODEMAP — expand + copy
     ============================================================ */
  const codeToggle = document.querySelector('.code-toggle');
  const codeBody = document.querySelector('.code-body');
  if (codeToggle && codeBody) {
    codeToggle.addEventListener('click', () => {
      const open = codeBody.classList.toggle('open');
      codeToggle.classList.toggle('open', open);
      codeToggle.querySelector('.lbl').textContent = open ? 'Hide prompt' : 'Show prompt';
    });
  }
  const copyBtn = document.getElementById('copy-codemap');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const text = document.getElementById('codemap-text').textContent;
      navigator.clipboard.writeText(text).then(() => {
        const orig = copyBtn.querySelector('.lbl').textContent;
        copyBtn.querySelector('.lbl').textContent = 'Copied!';
        setTimeout(() => { copyBtn.querySelector('.lbl').textContent = orig; }, 1800);
      });
    });
  }

  /* ============================================================
     PARALLAX decorative glows
     ============================================================ */
  const paras = [...document.querySelectorAll('.para-glow')];
  if (paras.length && !reduceMotion) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      paras.forEach(p => {
        const base = p.offsetTop;
        p.style.transform = `translateY(${(y - base) * 0.15}px)`;
      });
    }, { passive: true });
  }

  /* ============================================================
     NAV active state
     ============================================================ */
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const sectionMap = {};
  navLinks.forEach(l => {
    const id = l.getAttribute('href').slice(1);
    const sec = document.getElementById(id);
    if (sec) sectionMap[id] = l;
  });
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const l = sectionMap[en.target.id];
        if (l) l.classList.add('active');
      }
    });
  }, { threshold: 0.4, rootMargin: '-20% 0px -50% 0px' });
  Object.keys(sectionMap).forEach(id => navObs.observe(document.getElementById(id)));

  /* ---------- mobile nav toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksEl = document.querySelector('.nav-links');
  if (navToggle && navLinksEl) {
    navToggle.addEventListener('click', () => navLinksEl.classList.toggle('open'));
    navLinksEl.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => navLinksEl.classList.remove('open')));
  }
})();

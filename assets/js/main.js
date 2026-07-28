/* ==========================================================================
   Future Readiness — page behaviour
   ========================================================================== */
window.FR = (function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- brand social icons ---- */
  const ICONS = {
    Instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.23 1 .5 1.4.94.44.44.71.84.94 1.4.17.44.36 1.05.42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2-.23.6-.5 1-.94 1.4-.44.44-.84.71-1.4.94-.44.17-1.05.36-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42-.6-.23-1-.5-1.4-.94a3.9 3.9 0 0 1-.94-1.4c-.17-.44-.36-1.05-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.23-.6.5-1 .94-1.4.44-.44.84-.71 1.4-.94.44-.17 1.05-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.07-.9.04-1.4.2-1.7.32-.4.16-.7.35-1 .65-.3.3-.5.6-.65 1-.12.3-.28.8-.32 1.7C3.56 8.9 3.55 9.3 3.55 12s0 3.1.07 4.3c.04.9.2 1.4.32 1.7.16.4.35.7.65 1 .3.3.6.5 1 .65.3.12.8.28 1.7.32 1.2.06 1.6.07 4.7.07s3.5 0 4.7-.07c.9-.04 1.4-.2 1.7-.32.4-.16.7-.35 1-.65.3-.3.5-.6.65-1 .12-.3.28-.8.32-1.7.06-1.2.07-1.6.07-4.3s0-3.1-.07-4.3c-.04-.9-.2-1.4-.32-1.7a2.7 2.7 0 0 0-.65-1c-.3-.3-.6-.5-1-.65-.3-.12-.8-.28-1.7-.32-1.2-.06-1.6-.07-4.7-.07Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 8.14a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Zm6.3-8.34a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z"/>',
    LinkedIn:  '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.32-.02-3.02-1.84-3.02-1.85 0-2.13 1.44-2.13 2.92V21h-4V9Z"/>',
    Twitter:   '<path d="M17.7 3h3.3l-7.2 8.24L22 21h-6.5l-4.6-6.02L5.6 21H2.3l7.5-8.6L2 3h6.6l4.3 5.7L17.7 3Zm-1.15 16h1.83L7.5 4.9H5.55L16.55 19Z"/>',
    Facebook:  '<path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.25 10.44 22v-7.02H7.9v-2.92h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.92h-2.33V22C18.34 21.25 22 17.08 22 12.06Z"/>',
    YouTube:   '<path d="M21.6 7.2s-.2-1.38-.8-1.99c-.76-.8-1.61-.8-2-.85C15.4 4.1 12 4.1 12 4.1h-.01s-3.4 0-6.8.26c-.39.05-1.24.05-2 .85-.6.61-.79 1.99-.79 1.99S2.2 8.82 2.2 10.45v1.53c0 1.62.2 3.24.2 3.24s.19 1.38.79 1.99c.76.8 1.76.77 2.21.86 1.94.18 6.6.24 6.6.24s3.4 0 6.8-.26c.39-.05 1.24-.05 2-.85.6-.61.8-1.99.8-1.99s.2-1.62.2-3.24v-1.53c0-1.63-.2-3.25-.2-3.25ZM9.94 14.2V8.63l5.36 2.8-5.36 2.77Z"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* ---- form links ---- */
  $$('[data-form]').forEach(a => { a.href = SHARE_FORM_URL; a.target = '_blank'; a.rel = 'noopener'; });

  /* ---- year ---- */
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---- nav ---- */
  const nav = $('#nav'), navLinks = $('#navLinks'), navToggle = $('#navToggle');
  window.addEventListener('scroll', () => nav.classList.toggle('is-stuck', window.scrollY > 18), { passive: true });
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  navLinks.addEventListener('click', e => {
    if (e.target.tagName === 'A') { navLinks.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); }
  });

  /* ---- marquee: every theme across all domains ---- */
  const track = $('#marqueeTrack');
  if (track) {
    const all = DOMAINS.flatMap(d => d.themes);
    const line = all.map(w => `<span>${w}</span>`).join('');
    track.innerHTML = line + line;
  }

  /* ---- reveal ---- */
  const rev = $$('.reveal');
  if (reduced || !('IntersectionObserver' in window)) rev.forEach(e => e.classList.add('is-in'));
  else {
    const io = new IntersectionObserver((en, o) => en.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('is-in'); o.unobserve(x.target); }
    }), { threshold: .1, rootMargin: '0px 0px -50px' });
    rev.forEach(e => io.observe(e));
  }

  /* ---- counters ---- */
  const nums = $$('[data-count]');
  const count = el => {
    const target = parseFloat(el.dataset.count), sfx = el.dataset.suffix || '', t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / 1500, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(1) + sfx;
      if (p < 1) requestAnimationFrame(step); else el.textContent = target.toFixed(1) + sfx;
    };
    requestAnimationFrame(step);
  };
  if (reduced || !('IntersectionObserver' in window)) {
    nums.forEach(e => e.textContent = parseFloat(e.dataset.count).toFixed(1) + (e.dataset.suffix || ''));
  } else {
    const nio = new IntersectionObserver((en, o) => en.forEach(x => {
      if (x.isIntersecting) { count(x.target); o.unobserve(x.target); }
    }), { threshold: .5 });
    nums.forEach(e => nio.observe(e));
  }

  /* ---- hero parallax ---- */
  const layer = $('[data-parallax]');
  if (layer && !reduced && window.matchMedia('(hover: hover)').matches) {
    const imgs = $$('img', layer); let raf = null, mx = 0, my = 0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX / window.innerWidth - .5; my = e.clientY / window.innerHeight - .5;
      if (!raf) raf = requestAnimationFrame(() => {
        imgs.forEach(i => {
          const d = parseFloat(i.dataset.depth) || 20;
          i.style.translate = `${-mx * d}px ${-my * d}px`;
        });
        raf = null;
      });
    }, { passive: true });
  }

  /* ---- five domains: alternating rows ---- */
  const domRows = $('#domRows');
  if (domRows) {
    domRows.innerHTML = DOMAINS.map((d, i) => `
      <div class="dom-row ${i % 2 ? 'dom-row--flip' : ''}" style="--c:${d.color}">
        <div class="dom-art">
          <div class="icon-card"><img src="${d.icon}" alt="" loading="lazy"></div>
        </div>
        <div class="dom-copy">
          <h3>${d.name}</h3>
          <p class="dom-blurb">${d.blurb}</p>
          <p class="dom-full">${d.full}</p>
          <div class="dom-themes">${d.themes.map(t => `<span>${t}</span>`).join('')}</div>
        </div>
      </div>`).join('');
  }

  /* ---- pick a domain to reflect on ---- */
  const pick = $('#pickGrid');
  if (pick) {
    pick.innerHTML = DOMAINS.map(d => `
      <a class="pick" style="--c:${d.color}" href="${SHARE_FORM_URL}" target="_blank" rel="noopener">
        <img src="${d.icon}" alt="" loading="lazy">
        <span class="pname">${d.name}</span>
        <span class="pq">${d.blurb}</span>
        <span class="pgo">Reflect on this →</span>
      </a>`).join('');
  }

  /* ---- socials ---- */
  const srow = $('#socialRow');
  if (srow) {
    srow.innerHTML = SOCIALS.map(s => `
      <a class="social" href="${s.url}" target="_blank" rel="noopener">
        ${svg(s.name)}<span>${s.name}<small>${s.handle}</small></span>
      </a>`).join('');
  }
  const fs = $('#footSocial');
  if (fs) fs.innerHTML = SOCIALS.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join('');

  /* ---- stories ---- */
  const sg = $('#storyGrid');
  if (sg) {
    sg.innerHTML = STORIES.map(s => `
      <article class="story">
        <div class="story-art"><img src="${s.art}" alt="" loading="lazy"></div>
        <div class="story-body">
          <span class="story-tag">${s.tag}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
          <p class="story-by">${s.by}</p>
        </div>
      </article>`).join('');
  }

  /* ---- shared confetti ---- */
  function confetti(n) {
    if (reduced) return;
    const colors = DOMAINS.map(d => d.color).concat(['#FFFFFF']);
    const box = document.createElement('div');
    box.className = 'confetti';
    document.body.appendChild(box);
    for (let i = 0; i < (n || 90); i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.top = -20 - Math.random() * 120 + 'px';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = 2.4 + Math.random() * 2 + 's';
      p.style.animationDelay = Math.random() * .6 + 's';
      box.appendChild(p);
    }
    setTimeout(() => box.remove(), 5200);
  }

  return { $, $$, reduced, confetti };
})();

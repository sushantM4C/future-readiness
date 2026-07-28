/* ==========================================================================
   Future Readiness — page behaviour
   ========================================================================== */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Share links ------------------------------------------------ */
  const shareCta = $('#shareCta');
  if (shareCta) shareCta.href = SHARE_FORM_URL;

  /* ---------- Nav -------------------------------------------------------- */
  const nav = $('#nav');
  const navLinks = $('#navLinks');
  const navToggle = $('#navToggle');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-stuck', window.scrollY > 20);
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  navLinks.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- Marquee ---------------------------------------------------- */
  const track = $('#marqueeTrack');
  if (track) {
    const words = THEMES.map(t => t.name);
    const line = words.map(w => `<span>${w}</span>`).join('');
    track.innerHTML = line + line; // duplicated for a seamless loop
  }

  /* ---------- Scroll reveal --------------------------------------------- */
  const revealables = $$('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    revealables.forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px' });
    revealables.forEach(el => io.observe(el));
  }

  /* ---------- Counting stats -------------------------------------------- */
  const nums = $$('[data-count]');
  const runCount = el => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1500;
    const start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(1) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(1) + suffix;
    };
    requestAnimationFrame(step);
  };

  if (reduced || !('IntersectionObserver' in window)) {
    nums.forEach(el => { el.textContent = parseFloat(el.dataset.count).toFixed(1) + (el.dataset.suffix || ''); });
  } else {
    const nio = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => { if (en.isIntersecting) { runCount(en.target); obs.unobserve(en.target); } });
    }, { threshold: 0.5 });
    nums.forEach(el => nio.observe(el));
  }

  /* ---------- Hero parallax --------------------------------------------- */
  const layer = $('[data-parallax]');
  if (layer && !reduced && window.matchMedia('(hover: hover)').matches) {
    const imgs = $$('img', layer);
    let raf = null, mx = 0, my = 0;
    window.addEventListener('mousemove', e => {
      mx = (e.clientX / window.innerWidth - 0.5);
      my = (e.clientY / window.innerHeight - 0.5);
      if (!raf) raf = requestAnimationFrame(() => {
        imgs.forEach(img => {
          const d = parseFloat(img.dataset.depth) || 20;
          img.style.translate = `${-mx * d}px ${-my * d}px`;
        });
        raf = null;
      });
    }, { passive: true });
  }

  /* ---------- Five domains ---------------------------------------------- */
  const list  = $('#domainList');
  const panel = $('#domainPanel');

  if (list && panel) {
    DOMAINS.forEach((d, i) => {
      const b = document.createElement('button');
      b.className = 'domain-btn';
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(i === 0));
      b.style.setProperty('--c', d.color);
      b.innerHTML = `<span class="swatch"></span>${d.name}`;
      b.addEventListener('click', () => select(i));
      list.appendChild(b);
    });

    const buttons = $$('.domain-btn', list);

    function select(i) {
      const d = DOMAINS[i];
      buttons.forEach((b, n) => b.setAttribute('aria-selected', String(n === i)));
      panel.style.setProperty('--c', d.color);
      panel.innerHTML = `
        <p class="kicker">Domain 0${i + 1} of 05</p>
        <h3>${d.name}</h3>
        <p>${d.blurb}</p>
        <p style="margin-top:.9rem">${d.full}</p>
        <div class="tags">${d.tags.map(t => `<i>${t}</i>`).join('')}</div>`;
    }

    select(0);

    // arrow-key navigation between tabs
    list.addEventListener('keydown', e => {
      const idx = buttons.indexOf(document.activeElement);
      if (idx < 0) return;
      let next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % buttons.length;
      if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')  next = (idx - 1 + buttons.length) % buttons.length;
      if (next !== null) { e.preventDefault(); buttons[next].focus(); select(next); }
    });
  }

  /* ---------- Theme grid ------------------------------------------------- */
  const themeGrid = $('#themeGrid');
  if (themeGrid) {
    themeGrid.innerHTML = THEMES.map(t => `
      <a class="theme-card" href="${SHARE_FORM_URL}" target="_blank" rel="noopener"
         style="text-decoration:none;color:inherit;display:block">
        <span class="ico" aria-hidden="true">${t.icon}</span>
        <span class="lbl">${t.name}</span>
      </a>`).join('');
  }

  /* ---------- Stories ---------------------------------------------------- */
  const storyGrid = $('#storyGrid');
  if (storyGrid) {
    storyGrid.innerHTML = STORIES.map(s => `
      <article class="story">
        <div class="story-art" style="background:linear-gradient(160deg,#E4ECF7,#C1EBF4)">
          <img src="${s.art}" alt="" loading="lazy">
        </div>
        <div class="story-body">
          <span class="story-tag">${s.tag}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
          <p class="story-by">${s.by}</p>
        </div>
      </article>`).join('');
  }
})();

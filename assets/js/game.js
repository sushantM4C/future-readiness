/* ==========================================================================
   Future Readiness — "Pack a future-ready backpack"
   Sort 12 campaign themes into the 5 domains. Click-to-place and drag both work.
   ========================================================================== */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const tray     = $('#chipTray');
  const slotList = $('#slotList');
  if (!tray || !slotList) return;

  const msgEl   = $('#gameMsg');
  const fillEl  = $('#meterFill');
  const countEl = $('#meterCount');
  const winEl   = $('#winPanel');
  const hintBtn = $('#hintBtn');
  const resetBtn = $('#resetBtn');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byId = id => DOMAINS.find(d => d.id === id);

  let selected = null;   // currently picked chip name
  let placed   = 0;

  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function say(text, tone) {
    msgEl.textContent = text;
    msgEl.classList.remove('is-good', 'is-bad');
    if (tone) msgEl.classList.add(tone);
  }

  /* ---------- Build the board ------------------------------------------- */
  function build() {
    placed = 0;
    selected = null;
    winEl.classList.remove('is-open');
    updateMeter();
    say('Start with any one. There are no penalties \u2014 a wrong guess just explains the domain.');

    tray.innerHTML = shuffle(THEMES).map(t => `
      <button class="chip" type="button" draggable="true"
              data-theme="${t.name}" data-domain="${t.domain}"
              aria-pressed="false"
              aria-label="${t.name}. Choose a domain to place it in.">
        <span aria-hidden="true">${t.icon}</span> ${t.name}
      </button>`).join('');

    slotList.innerHTML = DOMAINS.map(d => {
      const total = THEMES.filter(t => t.domain === d.id).length;
      return `
        <div class="slot" data-domain="${d.id}" style="--c:${d.color}"
             role="button" tabindex="0"
             aria-label="${d.name}. ${d.blurb} Place the selected item here.">
          <span class="dot"></span>
          <span>
            <span class="name">${d.name}</span>
            <span class="desc">${d.blurb}</span>
          </span>
          <span class="tally">0/${total}</span>
          <span class="placed"></span>
        </div>`;
    }).join('');

    wire();
  }

  /* ---------- Interaction ----------------------------------------------- */
  function wire() {
    $$('.chip', tray).forEach(chip => {
      chip.addEventListener('click', () => pick(chip));
      chip.addEventListener('dragstart', e => {
        pick(chip, true);
        chip.classList.add('is-dragging');
        e.dataTransfer.setData('text/plain', chip.dataset.theme);
        e.dataTransfer.effectAllowed = 'move';
      });
      chip.addEventListener('dragend', () => chip.classList.remove('is-dragging'));
    });

    $$('.slot', slotList).forEach(slot => {
      slot.addEventListener('click', () => drop(slot));
      slot.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(slot); }
      });
      slot.addEventListener('dragover', e => { e.preventDefault(); slot.classList.add('is-over'); });
      slot.addEventListener('dragleave', () => slot.classList.remove('is-over'));
      slot.addEventListener('drop', e => {
        e.preventDefault();
        slot.classList.remove('is-over');
        const name = e.dataTransfer.getData('text/plain');
        const chip = $(`.chip[data-theme="${CSS.escape(name)}"]`, tray);
        if (chip) { pick(chip, true); drop(slot); }
      });
    });
  }

  function pick(chip, silent) {
    $$('.chip', tray).forEach(c => c.setAttribute('aria-pressed', 'false'));
    chip.setAttribute('aria-pressed', 'true');
    selected = chip;
    if (!silent) say(`"${chip.dataset.theme}" is in hand. Which domain does it belong to?`);
  }

  function drop(slot) {
    if (!selected) {
      say('Pick something from the backpack first, then choose a domain.', 'is-bad');
      return;
    }

    const target = slot.dataset.domain;
    const theme  = selected.dataset.theme;
    const domain = byId(target);

    if (selected.dataset.domain === target) {
      // correct
      const box = $('.placed', slot);
      const b = document.createElement('b');
      b.textContent = theme;
      box.appendChild(b);

      selected.remove();
      selected = null;
      placed++;

      const total = THEMES.filter(t => t.domain === target).length;
      const have  = box.children.length;
      $('.tally', slot).textContent = `${have}/${total}`;
      if (have === total) slot.classList.add('is-full');

      updateMeter();
      say(`${theme} sits in ${domain.name}. ${domain.full}`, 'is-good');

      if (placed === THEMES.length) finish();
    } else {
      // wrong — teach rather than punish
      selected.classList.add('is-wrong');
      setTimeout(() => selected && selected.classList.remove('is-wrong'), 420);
      say(`Not quite. ${domain.name} is about: ${domain.blurb} Try another domain for "${theme}".`, 'is-bad');
    }
  }

  function updateMeter() {
    const pct = (placed / THEMES.length) * 100;
    fillEl.style.width = pct + '%';
    countEl.textContent = `${placed} / ${THEMES.length}`;
  }

  /* ---------- Win -------------------------------------------------------- */
  function finish() {
    winEl.classList.add('is-open');
    say('All twelve packed. Every domain is full.', 'is-good');
    if (!reduced) confetti();
    winEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }

  function confetti() {
    const colors = DOMAINS.map(d => d.color).concat(['#FFFFFF']);
    const box = document.createElement('div');
    box.className = 'confetti';
    document.body.appendChild(box);

    for (let i = 0; i < 90; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.top = -20 - Math.random() * 120 + 'px';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = 2.4 + Math.random() * 2 + 's';
      p.style.animationDelay = Math.random() * 0.6 + 's';
      box.appendChild(p);
    }
    setTimeout(() => box.remove(), 5200);
  }

  /* ---------- Hint + reset ----------------------------------------------- */
  hintBtn.addEventListener('click', () => {
    const chip = selected || $('.chip', tray);
    if (!chip) { say('Nothing left to place \u2014 the backpack is full.', 'is-good'); return; }
    pick(chip, true);
    const d = byId(chip.dataset.domain);
    say(`Hint for "${chip.dataset.theme}": look for the domain about ${d.blurb.charAt(0).toLowerCase() + d.blurb.slice(1)}`);
  });

  resetBtn.addEventListener('click', () => {
    build();
    tray.closest('.tray').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  });

  build();
})();

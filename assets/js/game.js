/* ==========================================================================
   GAMES
   Mode 1 — Pack the backpack : sort themes into their domain, scored
   Mode 2 — What would you do?: eight scenarios feeding five domain meters
   ========================================================================== */
(function () {
  'use strict';
  const { $, $$, reduced, confetti } = window.FR;

  const byId = id => DOMAINS.find(d => d.id === id);

  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const bump = el => {
    if (!el || reduced) return;
    el.classList.remove('is-bump');
    void el.offsetWidth;
    el.classList.add('is-bump');
  };

  /* ======================================================================
     Tabs
     ====================================================================== */
  const tabs = $$('.tab');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      const panel = document.getElementById(x.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
  }));

  /* ======================================================================
     MODE 1 — Pack the backpack
     ====================================================================== */
  const tray     = $('#chipTray');
  const slotList = $('#slotList');

  if (tray && slotList) {
    const ROUND = 12;                     // themes drawn per round
    const msgEl    = $('#packMsg');
    const fillEl   = $('#packFill');
    const scoreEl  = $('#packScore');
    const streakEl = $('#packStreak');
    const countEl  = $('#packCount');
    const resultEl = $('#packResult');

    let picked = null, placed = 0, score = 0, streak = 0, best = 0, round = [];

    /* draw a fresh set: at least one from every domain, then fill at random */
    function drawRound() {
      const set = [];
      DOMAINS.forEach(d => {
        const t = shuffle(d.themes)[0];
        set.push({ name: t, domain: d.id });
      });
      const rest = [];
      DOMAINS.forEach(d => d.themes.forEach(t => {
        if (!set.some(s => s.name === t)) rest.push({ name: t, domain: d.id });
      }));
      return shuffle(set.concat(shuffle(rest).slice(0, ROUND - set.length)));
    }

    function say(text, tone) {
      msgEl.innerHTML = text;
      msgEl.classList.remove('is-good', 'is-bad');
      if (tone) msgEl.classList.add(tone);
    }

    function build() {
      picked = null; placed = 0; score = 0; streak = 0; best = 0;
      round = drawRound();
      resultEl.classList.remove('is-on');
      resultEl.innerHTML = '';

      tray.innerHTML = round.map(t => `
        <button class="chip" type="button" draggable="true"
                data-theme="${t.name}" data-domain="${t.domain}" aria-pressed="false"
                aria-label="${t.name}. Then choose a domain.">${t.name}</button>`).join('');

      slotList.innerHTML = DOMAINS.map(d => {
        const total = round.filter(t => t.domain === d.id).length;
        return `
          <div class="slot" data-domain="${d.id}" style="--c:${d.color}"
               role="button" tabindex="0" aria-label="${d.name}. ${d.blurb}">
            <img class="sicon" src="${d.icon}" alt="" loading="lazy">
            <span>
              <span class="sname">${d.name}</span>
              <span class="sdesc">${d.blurb}</span>
            </span>
            <span class="stally">0/${total}</span>
            <span class="splaced"></span>
          </div>`;
      }).join('');

      paint();
      say('Twelve themes, five domains. A wrong guess costs nothing \u2014 it just explains the domain.');
      wire();
    }

    function paint() {
      scoreEl.textContent = score;
      streakEl.textContent = streak;
      countEl.textContent = `${placed} / ${round.length}`;
      fillEl.style.width = (placed / round.length) * 100 + '%';
    }

    function wire() {
      $$('.chip', tray).forEach(chip => {
        chip.addEventListener('click', () => pick(chip));
        chip.addEventListener('dragstart', e => {
          pick(chip, true); chip.classList.add('is-dragging');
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
          e.preventDefault(); slot.classList.remove('is-over');
          const name = e.dataTransfer.getData('text/plain');
          const chip = tray.querySelector(`.chip[data-theme="${CSS.escape(name)}"]`);
          if (chip) { pick(chip, true); drop(slot); }
        });
      });
    }

    function pick(chip, silent) {
      $$('.chip', tray).forEach(c => c.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', 'true');
      picked = chip;
      if (!silent) say(`<b>${chip.dataset.theme}</b> in hand. Which domain does it belong to?`);
    }

    function drop(slot) {
      if (!picked) { say('Pick a theme from the backpack first.', 'is-bad'); return; }

      const target = slot.dataset.domain;
      const theme  = picked.dataset.theme;
      const d      = byId(target);

      if (picked.dataset.domain === target) {
        const box = slot.querySelector('.splaced');
        const b = document.createElement('b');
        b.textContent = theme;
        box.appendChild(b);

        picked.remove(); picked = null; placed++;
        streak++; best = Math.max(best, streak);
        const bonus = (streak - 1) * 5;
        score += 10 + bonus;

        const total = round.filter(t => t.domain === target).length;
        const have  = box.children.length;
        slot.querySelector('.stally').textContent = `${have}/${total}`;
        if (have === total) slot.classList.add('is-full');

        paint(); bump(scoreEl); if (streak > 1) bump(streakEl);

        say(`<b>${theme} \u2192 ${d.name}.</b> ${d.full}${bonus ? ` <b>+${10 + bonus}</b> (streak \u00d7${streak})` : ' <b>+10</b>'}`, 'is-good');

        if (placed === round.length) finish();
      } else {
        picked.classList.add('is-wrong');
        setTimeout(() => picked && picked.classList.remove('is-wrong'), 420);
        streak = 0; paint();
        say(`Not <b>${d.name}</b> \u2014 that one is about ${d.blurb.charAt(0).toLowerCase() + d.blurb.slice(1)} Try another domain for <b>${theme}</b>.`, 'is-bad');
      }
    }

    function finish() {
      const perfect = best === round.length;
      resultEl.innerHTML = `
        <span class="badge">Backpack packed</span>
        <h3>${perfect ? 'A perfect run.' : `${score} points`}</h3>
        <p>${perfect
          ? `All twelve in the right place, first time, every time. That is a ${score}-point round \u2014 nobody beats that.`
          : `Longest streak: ${best} in a row. Every domain is full, which is the part that actually matters.`}</p>
        <div class="pack-actions" style="justify-content:center;margin-top:1.2rem">
          <button class="btn btn--navy" id="packAgain">Play another round</button>
          <a class="btn btn--outline" href="#quiz">Try the quiz</a>
        </div>`;
      resultEl.classList.add('is-on');
      $('#packAgain').addEventListener('click', () => {
        build();
        tray.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      });
      confetti(70);
      say('All twelve packed. New round for a different twelve.', 'is-good');
    }

    $('#packHint').addEventListener('click', () => {
      const chip = picked || tray.querySelector('.chip');
      if (!chip) { say('Backpack is empty \u2014 start a new round.', 'is-good'); return; }
      pick(chip, true);
      const d = byId(chip.dataset.domain);
      say(`Hint for <b>${chip.dataset.theme}</b>: look for the domain about ${d.blurb.charAt(0).toLowerCase() + d.blurb.slice(1)}`);
    });

    $('#packNew').addEventListener('click', build);

    build();
  }

  /* ======================================================================
     MODE 2 — What would you do?
     ====================================================================== */
  const sceneEl  = $('#scene');
  const rowsEl   = $('#meterRows');
  const resEl    = $('#result');

  if (sceneEl && rowsEl) {
    const KEYS = ['A', 'B', 'C', 'D'];
    const MAXPER = 3;
    let idx = 0, answered = false, score = {};

    function reset() {
      idx = 0; answered = false;
      score = {}; DOMAINS.forEach(d => score[d.id] = 0);
      resEl.classList.remove('is-on');
      rowsEl.innerHTML = DOMAINS.map(d => `
        <div class="mrow" style="--c:${d.color}">
          <div class="mrow-top">
            <span class="mrow-name">${d.name}</span>
            <span class="mrow-val" data-val="${d.id}">0</span>
          </div>
          <div class="mtrack"><i data-bar="${d.id}"></i></div>
        </div>`).join('');
      render();
    }

    function paint() {
      const cap = SCENARIOS.length * MAXPER;
      DOMAINS.forEach(d => {
        const v = Math.max(0, score[d.id]);
        const bar = rowsEl.querySelector(`[data-bar="${d.id}"]`);
        const val = rowsEl.querySelector(`[data-val="${d.id}"]`);
        if (bar) bar.style.width = Math.min(100, (v / cap) * 100 * 2.2) + '%';
        if (val) val.textContent = v;
      });
    }

    function render() {
      const s = SCENARIOS[idx];
      answered = false;
      sceneEl.innerHTML = `
        <div class="scene-top">
          <span class="scene-tag">${s.tag}</span>
          <span class="scene-step">${idx + 1} of ${SCENARIOS.length}</span>
        </div>
        <p class="scene-q">${s.q}</p>
        <div class="choices">
          ${s.options.map((o, i) => `
            <button class="choice" type="button" data-i="${i}">
              <span class="key">${KEYS[i]}</span><span>${o.t}</span>
            </button>`).join('')}
        </div>
        <div class="scene-fb" id="fb" aria-live="polite"></div>
        <div class="scene-nav">
          <span class="scene-bar"><i style="width:${(idx / SCENARIOS.length) * 100}%"></i></span>
          <button class="btn btn--navy btn--sm" id="nextBtn" disabled>
            ${idx === SCENARIOS.length - 1 ? 'See my profile' : 'Next situation'}
          </button>
        </div>`;
      $$('.choice', sceneEl).forEach(b =>
        b.addEventListener('click', () => choose(parseInt(b.dataset.i, 10), b)));
      $('#nextBtn').addEventListener('click', next);
      paint();
    }

    function choose(i, btn) {
      if (answered) return;
      answered = true;
      const o = SCENARIOS[idx].options[i];
      Object.entries(o.gain).forEach(([k, v]) => { score[k] = (score[k] || 0) + v; });

      $$('.choice', sceneEl).forEach(b => { b.disabled = true; if (b !== btn) b.classList.add('is-dim'); });
      btn.classList.add('is-picked');

      const names = Object.keys(o.gain).filter(k => o.gain[k] > 0).map(k => byId(k).name);
      const fb = $('#fb');
      fb.innerHTML = names.length ? `${o.fb} <b>+ ${names.join(' \u00b7 ')}</b>` : o.fb;
      fb.classList.add('is-on');

      paint();
      $('#nextBtn').disabled = false;
      $('#nextBtn').focus();
    }

    function next() { if (idx < SCENARIOS.length - 1) { idx++; render(); } else finish(); }

    function finish() {
      const ranked = DOMAINS.map(d => ({ d, v: Math.max(0, score[d.id]) })).sort((a, b) => b.v - a.v);
      const top = ranked[0], low = ranked[ranked.length - 1];
      const spread = top.v - low.v;

      const headline = spread <= 3 ? 'Balanced across all five' : `You lean on ${top.d.name}`;
      const note = spread <= 3
        ? 'Your choices spread evenly across the domains. That balance is exactly what future readiness looks like in practice \u2014 no single strength carrying everything.'
        : `${top.d.blurb} Your lightest domain was ${low.d.name} \u2014 not a weakness, just the one with the most room to grow. None of the five develops on its own.`;

      sceneEl.innerHTML = `
        <div class="scene-top">
          <span class="scene-tag">Complete</span>
          <span class="scene-step">${SCENARIOS.length} of ${SCENARIOS.length}</span>
        </div>
        <p class="scene-q">That\u2019s all eight. Your profile is alongside.</p>
        <div class="scene-nav" style="margin-top:1.4rem">
          <span class="scene-bar"><i style="width:100%"></i></span>
          <button class="btn btn--outline btn--sm" id="againBtn">Play again</button>
        </div>`;
      $('#againBtn').addEventListener('click', () => {
        reset(); sceneEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      });

      resEl.innerHTML = `
        <span class="badge">Your profile</span>
        <h3>${headline}</h3>
        <p>${note}</p>
        <div class="dom-themes" style="margin-top:1.1rem">
          ${ranked.map(r => `<span style="--c:${r.d.color}">${r.d.name} \u00b7 ${r.v}</span>`).join('')}
        </div>
        <div class="result-actions">
          <a class="btn btn--navy" href="${SHARE_FORM_URL}" target="_blank" rel="noopener">Share your story</a>
          <a class="btn btn--outline" href="#quiz">Try the quiz</a>
        </div>`;
      resEl.classList.add('is-on');
      confetti(70);
      resEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }

    document.addEventListener('keydown', e => {
      if (answered) return;
      const panel = $('#mode-scene');
      if (!panel || panel.hidden) return;
      const r = sceneEl.getBoundingClientRect();
      if (r.top > window.innerHeight || r.bottom < 0) return;
      const i = KEYS.indexOf(e.key.toUpperCase());
      if (i > -1) { const b = sceneEl.querySelector(`.choice[data-i="${i}"]`); if (b) { e.preventDefault(); b.click(); } }
    });

    reset();
  }
})();

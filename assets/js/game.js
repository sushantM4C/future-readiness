/* ==========================================================================
   GAME — "What would you do?"
   Eight scenarios. Each choice feeds the five domain meters.
   ========================================================================== */
(function () {
  'use strict';
  const { $, reduced, confetti } = window.FR;

  const sceneEl  = $('#scene');
  const resultEl = $('#result');
  const rowsEl   = $('#meterRows');
  if (!sceneEl || !rowsEl) return;

  const KEYS = ['A', 'B', 'C', 'D'];
  const MAXPER = 3;                       // best possible gain per domain per scenario
  let idx = 0, answered = false;
  let score = {};

  function reset() {
    idx = 0; answered = false;
    score = {}; DOMAINS.forEach(d => score[d.id] = 0);
    resultEl.classList.remove('is-on');
    buildMeters();
    render();
  }

  /* ---------- meters ---------- */
  function buildMeters() {
    rowsEl.innerHTML = DOMAINS.map(d => `
      <div class="mrow" style="--c:${d.color}">
        <div class="mrow-top">
          <span class="mrow-name">${d.name}</span>
          <span class="mrow-val" data-val="${d.id}">0</span>
        </div>
        <div class="mtrack"><i data-bar="${d.id}"></i></div>
      </div>`).join('');
  }

  function paintMeters() {
    const cap = SCENARIOS.length * MAXPER;
    DOMAINS.forEach(d => {
      const v = Math.max(0, score[d.id]);
      const bar = rowsEl.querySelector(`[data-bar="${d.id}"]`);
      const val = rowsEl.querySelector(`[data-val="${d.id}"]`);
      if (bar) bar.style.width = Math.min(100, (v / cap) * 100 * 2.2) + '%';
      if (val) val.textContent = v;
    });
  }

  /* ---------- render a scenario ---------- */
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

    sceneEl.querySelectorAll('.choice').forEach(b =>
      b.addEventListener('click', () => choose(parseInt(b.dataset.i, 10), b)));
    $('#nextBtn').addEventListener('click', next);
    paintMeters();
  }

  function choose(i, btn) {
    if (answered) return;
    answered = true;

    const s = SCENARIOS[idx];
    const o = s.options[i];

    Object.entries(o.gain).forEach(([k, v]) => { score[k] = (score[k] || 0) + v; });

    sceneEl.querySelectorAll('.choice').forEach(b => {
      b.disabled = true;
      if (b !== btn) b.classList.add('is-dim');
    });
    btn.classList.add('is-picked');

    const names = Object.keys(o.gain)
      .filter(k => o.gain[k] > 0)
      .map(k => DOMAINS.find(d => d.id === k).name);

    const fb = $('#fb');
    fb.innerHTML = names.length
      ? `${o.fb} <b>+ ${names.join(' · ')}</b>`
      : o.fb;
    fb.classList.add('is-on');

    paintMeters();
    $('#nextBtn').disabled = false;
    $('#nextBtn').focus();
  }

  function next() {
    if (idx < SCENARIOS.length - 1) { idx++; render(); }
    else finish();
  }

  /* ---------- result ---------- */
  function finish() {
    const ranked = DOMAINS
      .map(d => ({ d, v: Math.max(0, score[d.id]) }))
      .sort((a, b) => b.v - a.v);

    const top = ranked[0], low = ranked[ranked.length - 1];
    const spread = top.v - low.v;

    let headline, note;
    if (spread <= 3) {
      headline = 'Balanced across all five';
      note = 'Your choices spread evenly across the domains. That balance is exactly what future readiness looks like in practice — no single strength carrying everything.';
    } else {
      headline = `You lean on ${top.d.name}`;
      note = `${top.d.blurb} Your lightest domain was ${low.d.name} — not a weakness, just the one with the most room to grow. None of the five develops on its own.`;
    }

    sceneEl.innerHTML = `
      <div class="scene-top">
        <span class="scene-tag">Complete</span>
        <span class="scene-step">${SCENARIOS.length} of ${SCENARIOS.length}</span>
      </div>
      <p class="scene-q">That\u2019s all eight. Your profile is on the right.</p>
      <div class="scene-nav" style="margin-top:1.4rem">
        <span class="scene-bar"><i style="width:100%"></i></span>
        <button class="btn btn--outline btn--sm" id="againBtn">Play again</button>
      </div>`;
    $('#againBtn').addEventListener('click', () => { reset(); sceneEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); });

    resultEl.innerHTML = `
      <span class="badge">Your profile</span>
      <h3>${headline}</h3>
      <p>${note}</p>
      <div class="dom-themes" style="margin-top:1.1rem">
        ${ranked.map(r => `<span style="--c:${r.d.color}">${r.d.name} · ${r.v}</span>`).join('')}
      </div>
      <div class="result-actions">
        <a class="btn btn--navy" data-form href="${SHARE_FORM_URL}" target="_blank" rel="noopener">Share your story</a>
        <a class="btn btn--outline" href="#quiz">Try the quiz</a>
      </div>`;
    resultEl.classList.add('is-on');

    confetti(70);
    resultEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }

  /* keyboard: A-D to pick */
  document.addEventListener('keydown', e => {
    if (answered) return;
    const r = sceneEl.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) return;
    const i = KEYS.indexOf(e.key.toUpperCase());
    if (i > -1) {
      const b = sceneEl.querySelector(`.choice[data-i="${i}"]`);
      if (b) { e.preventDefault(); b.click(); }
    }
  });

  reset();
})();

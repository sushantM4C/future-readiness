/* ==========================================================================
   QUIZ — How well do you know Future Readiness?
   ========================================================================== */
(function () {
  'use strict';
  const { $, reduced, confetti } = window.FR;

  const card = $('#qcard');
  const res  = $('#qresult');
  if (!card || !res) return;

  const KEYS = ['A', 'B', 'C', 'D'];
  let i = 0, score = 0, locked = false;

  function reset() {
    i = 0; score = 0; locked = false;
    res.classList.remove('is-on');
    card.style.display = '';
    render();
  }

  function render() {
    const q = QUIZ[i];
    locked = false;
    card.innerHTML = `
      <div class="qtop">
        <span class="qcount">Question ${i + 1} of ${QUIZ.length}</span>
        <span class="qscore">Score ${score}</span>
      </div>
      <p class="qq">${q.q}</p>
      <div class="qopts">
        ${q.options.map((o, n) => `
          <button class="qopt" type="button" data-n="${n}">
            <span class="key">${KEYS[n]}</span><span>${o}</span>
          </button>`).join('')}
      </div>
      <div class="qwhy" id="qwhy" aria-live="polite"></div>
      <div class="qbar"><i style="width:${(i / QUIZ.length) * 100}%"></i></div>
      <div class="qnav">
        <button class="btn btn--navy btn--sm" id="qnext" disabled>
          ${i === QUIZ.length - 1 ? 'See my score' : 'Next question'}
        </button>
      </div>`;

    card.querySelectorAll('.qopt').forEach(b =>
      b.addEventListener('click', () => answer(parseInt(b.dataset.n, 10))));
    $('#qnext').addEventListener('click', next);
  }

  function answer(n) {
    if (locked) return;
    locked = true;

    const q = QUIZ[i];
    const right = n === q.answer;
    if (right) score++;

    card.querySelectorAll('.qopt').forEach(b => {
      const bn = parseInt(b.dataset.n, 10);
      b.disabled = true;
      if (bn === q.answer) b.classList.add('is-right');
      else if (bn === n) b.classList.add('is-wrong');
      else b.classList.add('is-mute');
    });

    const why = $('#qwhy');
    why.innerHTML = `<b>${right ? 'Correct.' : 'Not this time.'}</b> ${q.why}`;
    why.classList.add('is-on');

    card.querySelector('.qscore').textContent = 'Score ' + score;
    $('#qnext').disabled = false;
    $('#qnext').focus();
  }

  function next() {
    if (i < QUIZ.length - 1) { i++; render(); }
    else finish();
  }

  function finish() {
    const rank = QUIZ_RANKS.find(r => score >= r.min) || QUIZ_RANKS[QUIZ_RANKS.length - 1];
    card.style.display = 'none';
    res.innerHTML = `
      <p class="qcount">Your result</p>
      <p class="qdial">${score}<small>/${QUIZ.length}</small></p>
      <h3>${rank.title}</h3>
      <p>${rank.note}</p>
      <div class="qresult-actions">
        <button class="btn btn--outline" id="qagain">Try again</button>
        <a class="btn btn--navy" href="${SHARE_FORM_URL}" target="_blank" rel="noopener">Share your story</a>
      </div>`;
    res.classList.add('is-on');
    $('#qagain').addEventListener('click', () => { reset(); res.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); });
    if (score >= 6) confetti(55);
    res.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }

  /* keyboard A-D within view */
  document.addEventListener('keydown', e => {
    if (locked) return;
    const r = card.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) return;
    const n = KEYS.indexOf(e.key.toUpperCase());
    if (n > -1) {
      const b = card.querySelector(`.qopt[data-n="${n}"]`);
      if (b) { e.preventDefault(); b.click(); }
    }
  });

  reset();
})();

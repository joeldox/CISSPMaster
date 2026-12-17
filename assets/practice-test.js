// CISSP Master practice test. Runs entirely in the browser. Results are kept in localStorage on this device only.
(function () {
  const root = document.getElementById('practice-test');
  const dataEl = document.getElementById('pt-data');
  if (!root || !dataEl) return;
  const { questions, domains } = JSON.parse(dataEl.textContent);
  const byId = Object.fromEntries(questions.map((q) => [q.id, q]));
  const dom = Object.fromEntries(domains.map((d) => [d.n, d]));
  const KEY = 'cisspmaster-practice-test';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const PACE = (3 * 60 * 60) / 150; // seconds per item on the real exam at its longest

  const store = {
    load() { try { return JSON.parse(localStorage.getItem(KEY)) || { history: [], missed: [] }; } catch (e) { return { history: [], missed: [] }; } },
    save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private mode: results just aren't kept */ } },
  };

  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const escHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmtTime = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

  // Pick n questions across domains in proportion to exam weight (largest remainder method).
  function weightedPick(n) {
    const total = domains.reduce((t, d) => t + d.weight, 0);
    const alloc = domains.map((d) => { const exact = (d.weight / total) * n; return { d: d.n, k: Math.floor(exact), r: exact - Math.floor(exact) }; });
    let left = n - alloc.reduce((t, a) => t + a.k, 0);
    alloc.slice().sort((a, b) => b.r - a.r).forEach((a) => { if (left > 0) { a.k++; left--; } });
    return shuffle(alloc.flatMap((a) => shuffle(questions.filter((q) => q.d === a.d)).slice(0, a.k)));
  }

  let state = null;
  let timer = null;

  function setup() {
    clearInterval(timer);
    const s = store.load();
    const params = new URLSearchParams(location.search);
    const preDomain = Number(params.get('domain')) || 0;
    const counts = Object.fromEntries(domains.map((d) => [d.n, questions.filter((q) => q.d === d.n).length]));
    const missed = s.missed.filter((id) => byId[id]);
    root.innerHTML = '';
    const form = el(`<form class="pt-setup">
      <fieldset><legend>Choose a test</legend>
        <label class="pt-choice"><input type="radio" name="kind" value="quick" ${preDomain ? '' : 'checked'}><span><strong>Quick test</strong><small>25 questions from all eight domains, weighted like the exam</small></span></label>
        <label class="pt-choice"><input type="radio" name="kind" value="domain" ${preDomain ? 'checked' : ''}><span><strong>One domain</strong><small>Every question from the domain you pick</small></span></label>
        <label class="pt-choice"><input type="radio" name="kind" value="full"><span><strong>Full test</strong><small>All ${questions.length} questions, shuffled</small></span></label>
        ${missed.length ? `<label class="pt-choice"><input type="radio" name="kind" value="missed"><span><strong>Questions I missed</strong><small>${missed.length} saved from your earlier tests</small></span></label>` : ''}
        <label class="pt-domain">Domain <select name="domain">${domains.map((d) => `<option value="${d.n}" ${d.n === preDomain ? 'selected' : ''}>Domain ${d.n}: ${escHtml(d.name)} (${counts[d.n]})</option>`).join('')}</select></label>
      </fieldset>
      <fieldset><legend>Choose a mode</legend>
        <label class="pt-choice"><input type="radio" name="mode" value="study" checked><span><strong>Study mode</strong><small>See the answer and explanation after each question</small></span></label>
        <label class="pt-choice"><input type="radio" name="mode" value="exam"><span><strong>Exam mode</strong><small>No going back, no feedback until the end, with a pace clock</small></span></label>
      </fieldset>
      <button class="btn" type="submit">Start the test</button>
    </form>`);
    const domSel = form.querySelector('.pt-domain');
    const syncDomain = () => { domSel.hidden = form.kind.value !== 'domain'; };
    form.addEventListener('change', syncDomain);
    syncDomain();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const kind = form.kind.value;
      let qs;
      if (kind === 'quick') qs = weightedPick(25);
      else if (kind === 'domain') qs = shuffle(questions.filter((q) => q.d === Number(form.domain.value)));
      else if (kind === 'missed') qs = shuffle(missed.map((id) => byId[id]));
      else qs = shuffle(questions);
      start(qs, form.mode.value, kind);
    });
    root.appendChild(form);
    if (s.history.length) {
      root.appendChild(el(`<div class="pt-history"><h3>Your recent results</h3><ul>${s.history.slice(0, 5).map((h) => `<li>${new Date(h.at).toLocaleDateString()} · ${escHtml(h.label)} · ${h.mode === 'exam' ? 'exam mode' : 'study mode'} · <strong>${h.pct}%</strong> (${h.correct} of ${h.total})</li>`).join('')}</ul><button type="button" class="pt-link pt-clear">Clear my saved results</button></div>`));
      root.querySelector('.pt-clear').addEventListener('click', () => { store.save({ history: [], missed: [] }); setup(); });
    }
  }

  function start(qs, mode, kind) {
    const label = kind === 'quick' ? 'Quick test' : kind === 'domain' ? `Domain ${qs[0].d} test` : kind === 'missed' ? 'Missed questions' : 'Full test';
    state = { qs, mode, label, i: 0, answers: [], started: Date.now() };
    if (mode === 'exam') timer = setInterval(updateClock, 1000);
    show();
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function updateClock() {
    const c = root.querySelector('.pt-clock');
    if (!c || !state) return;
    const used = (Date.now() - state.started) / 1000;
    const target = state.i * PACE;
    c.textContent = `${fmtTime(used)} used · target ${fmtTime(target)} at this point`;
    c.classList.toggle('behind', used > target + PACE);
  }

  function show() {
    const q = state.qs[state.i];
    const d = dom[q.d];
    root.innerHTML = '';
    const card = el(`<div class="pt-card">
      <div class="pt-top"><span>Question ${state.i + 1} of ${state.qs.length}</span><span class="pt-chip">Domain ${d.n}</span>${state.mode === 'exam' ? '<span class="pt-clock"></span>' : ''}</div>
      <div class="pt-progress" aria-hidden="true"><span style="width:${(state.i / state.qs.length) * 100}%"></span></div>
      <div class="pt-stem">${q.stem}</div>
      <div class="pt-options" role="radiogroup" aria-label="Answer options">${q.opts.map((o, k) => `<button type="button" class="pt-opt" role="radio" aria-checked="false" data-k="${k}"><span class="pt-letter">${LETTERS[k]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="pt-feedback" hidden></div>
      <div class="pt-actions"><button type="button" class="btn pt-submit" disabled>${state.mode === 'exam' ? (state.i + 1 === state.qs.length ? 'Finish the test' : 'Next question') : 'Check answer'}</button><button type="button" class="pt-link pt-quit">End test</button></div>
      <p class="pt-hint">Tip: press A, B, C or D to choose, then Enter.</p>
    </div>`);
    root.appendChild(card);
    if (state.mode === 'exam') updateClock();
    let choice = -1;
    let checked = false;
    const opts = [...card.querySelectorAll('.pt-opt')];
    const submit = card.querySelector('.pt-submit');
    const pick = (k) => { if (checked) return; choice = k; opts.forEach((b, j) => { b.classList.toggle('picked', j === k); b.setAttribute('aria-checked', String(j === k)); }); submit.disabled = false; };
    opts.forEach((b) => b.addEventListener('click', () => pick(Number(b.dataset.k))));
    const next = () => {
      state.i++;
      if (state.i < state.qs.length) show(); else finish();
    };
    submit.addEventListener('click', () => {
      if (choice < 0) return;
      if (state.mode === 'exam') { state.answers.push(choice); return next(); }
      if (!checked) {
        checked = true;
        state.answers.push(choice);
        const right = choice === q.a;
        opts.forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('correct'); else if (j === choice) b.classList.add('wrong'); });
        const fb = card.querySelector('.pt-feedback');
        fb.hidden = false;
        fb.className = 'pt-feedback ' + (right ? 'is-right' : 'is-wrong');
        fb.innerHTML = `<p class="pt-verdict">${right ? 'Correct.' : `Not quite. The best answer is ${LETTERS[q.a]}.`}</p>${q.ex}<p class="pt-more">Learn more in the <a href="/${d.slug}/#practice">Domain ${d.n} lesson</a>.</p>`;
        submit.textContent = state.i + 1 === state.qs.length ? 'See my results' : 'Next question';
        submit.focus();
      } else next();
    });
    card.querySelector('.pt-quit').addEventListener('click', () => { if (state.answers.length) finish(); else setup(); });
    keyHandler = (e) => {
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      const k = 'abcd'.indexOf(e.key.toLowerCase());
      if (k >= 0 && !e.metaKey && !e.ctrlKey) { pick(k); opts[k].focus(); }
      else if (e.key === 'Enter' && !submit.disabled && document.activeElement && !document.activeElement.classList.contains('pt-quit')) { e.preventDefault(); submit.click(); }
    };
  }

  let keyHandler = null;
  document.addEventListener('keydown', (e) => { if (keyHandler && state && root.querySelector('.pt-card')) keyHandler(e); });

  function finish() {
    clearInterval(timer);
    const done = state.qs.slice(0, state.answers.length);
    const results = done.map((q, i) => ({ q, pick: state.answers[i], right: state.answers[i] === q.a }));
    const correct = results.filter((r) => r.right).length;
    const pct = results.length ? Math.round((correct / results.length) * 100) : 0;
    const secs = (Date.now() - state.started) / 1000;
    const per = {};
    results.forEach((r) => { per[r.q.d] = per[r.q.d] || { c: 0, t: 0 }; per[r.q.d].t++; if (r.right) per[r.q.d].c++; });
    const s = store.load();
    const missedNow = results.filter((r) => !r.right).map((r) => r.q.id);
    const rightNow = new Set(results.filter((r) => r.right).map((r) => r.q.id));
    s.missed = [...new Set([...s.missed.filter((id) => !rightNow.has(id)), ...missedNow])];
    s.history.unshift({ at: Date.now(), label: state.label, mode: state.mode, correct, total: results.length, pct });
    s.history = s.history.slice(0, 10);
    store.save(s);
    keyHandler = null;
    root.innerHTML = '';
    const weak = Object.keys(per).map(Number).filter((n) => per[n].c / per[n].t < 0.7);
    const out = el(`<div class="pt-results">
      <h3>Your result: ${pct}%</h3>
      <p class="pt-score">${correct} of ${results.length} correct in ${fmtTime(secs)}${results.length < state.qs.length ? ` (you answered ${results.length} of ${state.qs.length})` : ''}.</p>
      <table class="pt-table"><thead><tr><th>Domain</th><th>Score</th><th></th></tr></thead><tbody>
      ${Object.keys(per).map(Number).sort((a, b) => a - b).map((n) => { const p = Math.round((per[n].c / per[n].t) * 100); return `<tr><td><a href="/${dom[n].slug}/">Domain ${n}: ${escHtml(dom[n].name)}</a></td><td>${per[n].c}/${per[n].t}</td><td><span class="pt-bar ${p < 70 ? 'low' : ''}"><span style="width:${p}%"></span></span> ${p}%</td></tr>`; }).join('')}
      </tbody></table>
      ${weak.length ? `<p>Focus next on ${weak.map((n) => `<a href="/${dom[n].slug}/">Domain ${n}</a>`).join(', ')}. Read the lesson, then the <a href="/cissp-mind-maps/#domain-${weak[0]}">mind maps</a>, and retake the questions you missed in a few days.</p>` : '<p>Every domain you answered is at 70% or above. Keep testing with new questions, and switch to exam mode to practice pacing.</p>'}
      <p class="pt-note">A practice score isn’t a pass prediction. The real CISSP is adaptive and scored from 100 to 1000, with 700 needed to pass.</p>
      <div class="pt-actions"><button type="button" class="btn pt-new">Take another test</button>${missedNow.length ? '<button type="button" class="pt-link pt-review-btn">Review the questions I missed</button>' : ''}</div>
      <div class="pt-review" hidden><h3>Questions you missed</h3>${results.filter((r) => !r.right).map((r) => `<div class="pt-review-item"><p class="pt-chip">Domain ${r.q.d}</p>${r.q.stem}<p>Your answer: <strong>${r.pick >= 0 ? LETTERS[r.pick] + '. ' : ''}</strong>${r.pick >= 0 ? r.q.opts[r.pick] : 'none'}</p><p>Best answer: <strong>${LETTERS[r.q.a]}.</strong> ${r.q.opts[r.q.a]}</p>${r.q.ex}</div>`).join('')}</div>
    </div>`);
    root.appendChild(out);
    out.querySelector('.pt-new').addEventListener('click', setup);
    const rb = out.querySelector('.pt-review-btn');
    if (rb) rb.addEventListener('click', () => { out.querySelector('.pt-review').hidden = false; rb.remove(); });
    state = null;
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  setup();
})();

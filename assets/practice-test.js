// CISSP Master practice test. One continuous test drawn at random from the question pool, with a running score
// and an option to end and see results at any point. Runs in the browser only. localStorage remembers which
// questions you've already seen on this device so new ones come first. Nothing is sent anywhere.
(function () {
  const root = document.getElementById('practice-test');
  const dataEl = document.getElementById('pt-data');
  if (!root || !dataEl) return;
  const { questions, domains } = JSON.parse(dataEl.textContent);
  const dom = Object.fromEntries(domains.map((d) => [d.n, d]));
  const KEY = 'cisspmaster-practice-test-seen';
  const L = ['A', 'B', 'C', 'D'];
  const DEBATE = 'That’s part of the CISSP. Several answers can be defensible, and the exam asks for the BEST one by ISC2’s reasoning. Every exam also includes 25 unscored pretest items that ISC2 is still evaluating, so a question where two answers both look right may be one of those.';
  const only = Number(new URLSearchParams(location.search).get('domain')) || 0;
  const pool = only && dom[only] ? questions.filter((q) => q.d === only) : questions;

  const loadSeen = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) { return new Set(); } };
  const saveSeen = (set) => { try { localStorage.setItem(KEY, JSON.stringify([...set])); } catch (e) { /* private mode */ } };
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // Questions not yet seen on this device come first, each group shuffled.
  function order() {
    const seen = loadSeen();
    const fresh = pool.filter((q) => !seen.has(q.id));
    if (!fresh.length) { pool.forEach((q) => seen.delete(q.id)); saveSeen(seen); return shuffle(pool); }
    return shuffle(fresh).concat(shuffle(pool.filter((q) => seen.has(q.id))));
  }

  let run = null;
  let onKey = null;
  document.addEventListener('keydown', (e) => { if (onKey) onKey(e); });

  function intro() {
    onKey = null;
    const title = only && dom[only] ? `Domain ${only}: ${esc(dom[only].name)}` : 'All eight domains';
    root.innerHTML = '';
    const box = el(`<div class="pt-intro">
      <p class="pt-scope">${title} · ${pool.length} questions in the pool</p>
      <p>Questions come one at a time in random order, with a running score at the top. After each answer you’ll see why the best answer wins, why the others lose and why ISC2 asks that kind of question. Stop whenever you like to see your score by domain.</p>
      <button type="button" class="btn pt-start">Start the practice test</button>
      ${only ? '<p class="pt-small"><a href="/cissp-practice-test/">Practice all eight domains instead</a></p>' : ''}
    </div>`);
    root.appendChild(box);
    box.querySelector('.pt-start').addEventListener('click', () => { run = { list: order(), i: 0, done: [] }; show(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }

  function scoreBar() {
    const right = run.done.filter((r) => r.right).length;
    const n = run.done.length;
    return `<div class="pt-scorebar"><span>Score: <strong>${right} of ${n}</strong>${n ? ` (${Math.round((right / n) * 100)}%)` : ''}</span><button type="button" class="pt-link pt-end">End test and see my score</button></div>`;
  }

  function show() {
    if (run.i >= run.list.length) return finish(true);
    const q = run.list[run.i];
    const d = dom[q.d];
    root.innerHTML = '';
    const card = el(`<div class="pt-card">
      ${scoreBar()}
      <div class="pt-top"><span>Question ${run.i + 1}</span><span class="pt-chip">Domain ${d.n}</span>${q.topic ? `<span class="pt-chip pt-topic">${esc(q.topic)}</span>` : ''}<span class="pt-chip pt-${q.level}">${q.level === 'hard' ? 'Hard' : 'Medium'}</span></div>
      <div class="pt-stem">${q.stem}</div>
      <div class="pt-options" role="radiogroup" aria-label="Answer options">${q.options.map((o, k) => `<button type="button" class="pt-opt" role="radio" aria-checked="false" data-k="${k}"><span class="pt-letter">${L[k]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="pt-feedback" hidden></div>
      <div class="pt-actions"><button type="button" class="btn pt-submit" disabled>Check answer</button></div>
    </div>`);
    root.appendChild(card);
    card.querySelector('.pt-end').addEventListener('click', () => finish(false));
    const opts = [...card.querySelectorAll('.pt-opt')];
    const submit = card.querySelector('.pt-submit');
    let choice = -1;
    let checked = false;
    const pick = (k) => { if (checked) return; choice = k; opts.forEach((b, j) => { b.classList.toggle('picked', j === k); b.setAttribute('aria-checked', String(j === k)); }); submit.disabled = false; };
    opts.forEach((b) => b.addEventListener('click', () => pick(Number(b.dataset.k))));
    submit.addEventListener('click', () => {
      if (choice < 0) return;
      if (checked) { run.i++; return show(); }
      checked = true;
      const right = choice === q.answer;
      run.done.push({ q, pick: choice, right });
      const seen = loadSeen(); seen.add(q.id); saveSeen(seen);
      opts.forEach((b, j) => { b.disabled = true; if (j === q.answer) b.classList.add('correct'); else if (j === choice) b.classList.add('wrong'); });
      card.querySelector('.pt-scorebar').outerHTML = scoreBar();
      card.querySelector('.pt-end').addEventListener('click', () => finish(false));
      const fb = card.querySelector('.pt-feedback');
      fb.hidden = false;
      fb.className = 'pt-feedback ' + (right ? 'is-right' : 'is-wrong');
      const wrongList = (q.wrong || []).map((w, k) => (w ? `<li><strong>${L[k]}.</strong> ${w}</li>` : '')).join('');
      fb.innerHTML = `<p class="pt-verdict">${right ? 'Correct.' : `Not quite. The best answer is ${L[q.answer]}.`}</p>
        <p>${q.why}</p>
        ${wrongList ? `<p class="pt-sub">Why the other options are wrong</p><ul>${wrongList}</ul>` : ''}
        ${q.tests ? `<p class="pt-sub">Why this is on the exam</p><p>${q.tests}</p>` : ''}
        ${q.debate ? `<p class="pt-sub">Could another answer be argued?</p><p>${q.debate} ${DEBATE}</p>` : ''}
        <p class="pt-more"><a href="/${d.slug}/#${q.lesson || 'practice'}">Read the Domain ${d.n} lesson on this</a></p>`;
      submit.textContent = 'Next question';
      submit.focus();
    });
    onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = 'abcd'.indexOf(e.key.toLowerCase());
      if (k >= 0) { pick(k); opts[k].focus(); }
      else if (e.key === 'Enter' && !submit.disabled && document.activeElement && document.activeElement.classList.contains('pt-opt')) { e.preventDefault(); submit.click(); }
    };
  }

  function finish(all) {
    onKey = null;
    const res = run.done;
    if (!res.length) return intro();
    const right = res.filter((r) => r.right).length;
    const pct = Math.round((right / res.length) * 100);
    const per = {};
    res.forEach((r) => { per[r.q.d] = per[r.q.d] || { c: 0, t: 0 }; per[r.q.d].t++; if (r.right) per[r.q.d].c++; });
    const ds = Object.keys(per).map(Number).sort((a, b) => a - b);
    const weak = ds.filter((n) => per[n].c / per[n].t < 0.7);
    const missed = res.filter((r) => !r.right);
    const remaining = run.list.length - res.length;
    root.innerHTML = '';
    const out = el(`<div class="pt-results">
      <h3>Your score: ${pct}%</h3>
      <p class="pt-score">${right} of ${res.length} questions correct${all ? ', and you’ve answered every question in the pool' : ''}.</p>
      <table class="pt-table"><thead><tr><th>Domain</th><th>Correct</th><th>Score</th></tr></thead><tbody>
      ${ds.map((n) => { const p = Math.round((per[n].c / per[n].t) * 100); return `<tr><td><a href="/${dom[n].slug}/">Domain ${n}: ${esc(dom[n].name)}</a></td><td>${per[n].c} of ${per[n].t}</td><td><span class="pt-bar ${p < 70 ? 'low' : ''}"><span style="width:${p}%"></span></span> ${p}%</td></tr>`; }).join('')}
      </tbody></table>
      ${weak.length ? `<p>Spend your next study session on ${weak.map((n) => `<a href="/${dom[n].slug}/">Domain ${n}</a>`).join(', ')}. Read the lesson, then its <a href="/cissp-mind-maps/#domain-${weak[0]}">mind maps</a>, and come back for fresh questions.</p>` : '<p>Every domain you answered is at 70% or above. Keep going with fresh questions until every domain has at least ten answers behind it.</p>'}
      <p class="pt-small">A practice score isn’t a pass prediction. The real CISSP is adaptive and scored from 100 to 1000, with 700 needed to pass.</p>
      <div class="pt-actions">${!all && remaining > 0 ? '<button type="button" class="btn pt-continue">Keep going</button>' : ''}<button type="button" class="${!all && remaining > 0 ? 'pt-link' : 'btn'} pt-restart">Start a new test</button>${missed.length ? '<button type="button" class="pt-link pt-review-btn">Review the questions I missed</button>' : ''}</div>
      <div class="pt-review" hidden><h3>Questions you missed</h3>${missed.map((r) => `<div class="pt-review-item"><p><span class="pt-chip">Domain ${r.q.d}</span></p>${r.q.stem}<p>Your answer: <strong>${L[r.pick]}.</strong> ${r.q.options[r.pick]}</p><p>Best answer: <strong>${L[r.q.answer]}.</strong> ${r.q.options[r.q.answer]}</p><p>${r.q.why}</p>${r.q.tests ? `<p class="pt-sub">Why this is on the exam</p><p>${r.q.tests}</p>` : ''}</div>`).join('')}</div>
    </div>`);
    root.appendChild(out);
    const cont = out.querySelector('.pt-continue');
    if (cont) cont.addEventListener('click', () => { run.i = run.done.length; show(); });
    out.querySelector('.pt-restart').addEventListener('click', () => { run = { list: order(), i: 0, done: [] }; show(); });
    const rb = out.querySelector('.pt-review-btn');
    if (rb) rb.addEventListener('click', () => { out.querySelector('.pt-review').hidden = false; rb.remove(); });
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  intro();
})();

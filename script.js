/* AAI-E-MC2-S03-EVAL01 · Section Check · Transfer to Two Others
   20-question mastery check. Pass at 70%. Unlimited tries.
   Every retry shows the other version (A or B) of each slot. Concepts stay in order, items shuffle inside a concept.
   Nothing is sent anywhere. Progress lives in this tab only (sessionStorage). English only. */
(function () {
  'use strict';
  var B = window.BANK;
  var stage = document.getElementById('stage');
  var act = document.getElementById('act');
  var gate = document.getElementById('gate');
  var barfill = document.getElementById('barfill');
  var count = document.getElementById('count');
  var KEY = 'aai_eval03_v1';
  var ARENA = { work: 'Work', study: 'Study', life: 'Life', general: 'General' };
  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  var S = { view: 'start', attempt: 1, forms: {}, plan: [], i: 0, results: [], q: null };

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function range(n) { var a = []; for (var k = 0; k < n; k++) a.push(k); return a; }
  function shuffle(a) {
    a = a.slice();
    for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; }
    return a;
  }
  var byId = {};
  B.items.forEach(function (it) { byId[it.id] = it; });
  var TOTAL = 0;
  (function () { var seen = {}; B.items.forEach(function (it) { if (!seen[it.slot]) { seen[it.slot] = 1; TOTAL++; } }); })();
  var NEED = Math.ceil(TOTAL * B.passPct / 100 - 1e-9);

  function save() {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        view: S.view, attempt: S.attempt, forms: S.forms, plan: S.plan, i: S.i, results: S.results
      }));
    } catch (e) {}
  }
  function load() {
    try {
      var r = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (r && r.plan && r.plan.every(function (id) { return byId[id]; })) return r;
    } catch (e) {}
    return null;
  }

  /* ---------- plan: one item per slot, other version than last time, items shuffled inside each concept ---------- */
  function buildPlan() {
    var plan = [], next = {};
    B.order.forEach(function (cl) {
      var slots = [];
      B.items.forEach(function (it) { if (it.cl === cl && slots.indexOf(it.slot) < 0) slots.push(it.slot); });
      shuffle(slots).forEach(function (sl) {
        var last = S.forms[sl];
        var form = last ? (last === 'A' ? 'B' : 'A') : (Math.random() < 0.5 ? 'A' : 'B');
        next[sl] = form;
        plan.push(sl + form);
      });
    });
    S.forms = next;
    return plan;
  }

  function newRun() {
    S.plan = buildPlan();
    S.i = 0; S.results = []; S.q = null; S.view = 'q';
    save();
    show();
  }

  /* ---------- question state ---------- */
  function mkQ(item) {
    var q = { item: item, sel: null, checked: false, ok: null };
    if (item.steps) {
      var ord;
      do { ord = shuffle(range(item.steps.length)); } while (ord.every(function (v, p) { return v === p; }));
      q.ord = ord;
    } else {
      q.perm = range(item.opts.length);
      var fixed = item.fmt === 'error-spotting' || /^(AI may help|Line |Step )/.test(item.opts[0]);
      if (!fixed) q.perm = shuffle(q.perm);
    }
    return q;
  }

  function whyHtml(it) {
    return '<p><b>The method:</b> ' + esc(it.m) + '</p>' + (it.k ? '<p><b>What this area needed:</b> ' + esc(it.k) + '</p>' : '');
  }
  function reviewHtml(cl) {
    var as = B.clusters[cl].a.map(function (k) {
      var a = B.assets[k];
      return a.u ? '<a href="' + esc(a.u) + '" target="_blank" rel="noopener">' + esc(a.t) + '</a>' : '<b>' + esc(a.t) + '</b>';
    });
    return '<p class="rv">Go back to: ' + as.join(' · ') + '</p>';
  }
  function reviewText(cl) {
    return B.clusters[cl].a.map(function (k) { var a = B.assets[k]; return a.t + (a.u ? ' (' + a.u + ')' : ''); }).join('; ');
  }
  function rightText(it) {
    return it.steps ? null : it.opts[it.ans];
  }

  /* ---------- views ---------- */
  function setFoot(label, disabled, countText, pct) {
    act.style.display = '';
    act.textContent = label;
    act.setAttribute('aria-disabled', disabled ? 'true' : 'false');
    count.textContent = countText || '';
    barfill.style.width = (pct || 0) + '%';
    setGate('');
  }
  function setGate(msg, bad) {
    gate.textContent = msg || '';
    gate.classList.toggle('is-bad', !!bad);
  }
  function shake(msg) {
    setGate(msg, true);
    gate.classList.remove('shake'); void gate.offsetWidth; gate.classList.add('shake');
  }
  function swap(html, anim) {
    stage.innerHTML = '<div class="view">' + html + '</div>';
    if (anim) { stage.classList.remove('pop'); void stage.offsetWidth; stage.classList.add('pop'); stage.scrollTop = 0; }
  }

  function show() {
    if (S.view === 'start') return renderStart();
    if (S.view === 'result') return renderResult();
    if (!S.q) S.q = mkQ(byId[S.plan[S.i]]);
    renderQ(true);
  }

  function renderStart() {
    S.view = 'start';
    var tries = S.attempt > 1 ? '<p class="again">Try number ' + S.attempt + '. You will see a different version of each question.</p>' : '';
    swap(
      '<div class="saa-eyebrow">Section Check · Section 2.3</div>' +
      '<h1>Section Check · Transfer to Two Others</h1>' +
      '<p class="subtitle">Show that you can start a new task safely, find what you do not know, adapt your method and check the result.</p>' +
      '<ul class="facts"><li><b>' + TOTAL + '</b><span>questions</span></li><li><b>' + B.passPct + '%</b><span>to pass (' + NEED + ' of ' + TOTAL + ')</span></li><li><b>No limit</b><span>on tries</span></li></ul>' +
      '<div class="tagrow">' +
      ['work', 'study', 'life'].map(function (a) { return '<span class="tag"><img src="assets/icons/arena-' + a + '.svg" alt="">' + ARENA[a] + '</span>'; }).join('') +
      '</div>' +
      '<p>Pick the best answer. If you miss one, you will see why, and where to go back and review.</p>' +
      '<p class="again">Do both cold tasks before this check. You must pass this check on its own: other work cannot make up for it.</p>' + tries +
      '<span class="schema">AAI-E-MC2-S03-EVAL01 · ' + esc(B.pc) + '</span>', true);
    setFoot(S.attempt > 1 ? 'Start try ' + S.attempt : 'Start', false, '', 0);
  }

  function renderQ(anim, focusSel) {
    var q = S.q, it = q.item, n = S.i + 1;
    var h = '<div class="saa-eyebrow">Question ' + n + ' of ' + TOTAL + '</div>';
    h += '<div class="qmeta"><span class="chip">' + esc(B.clusters[it.cl].n) + '</span><span class="chip arena">' +
      (it.arena !== 'general' ? '<img src="assets/icons/arena-' + it.arena + '.svg" alt="">' : '') + ARENA[it.arena] + '</span></div>';
    h += '<h2 class="stem">' + esc(it.stem) + '</h2>';
    if (it.lines) h += '<ol class="lines" aria-label="Lines">' + it.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol>';
    if (it.steps) {
      h += '<ol class="ord" aria-label="Steps. Use the arrows to move a step.">' + q.ord.map(function (si, p) {
        var cls = q.checked ? (si === p ? ' class="is-right"' : ' class="is-wrong"') : '';
        return '<li' + cls + '><span class="n">' + (p + 1) + '</span><span class="t">' + esc(it.steps[si]) + '</span>' +
          (q.checked ? '' : '<span class="mvs">' +
            '<button type="button" class="mv" data-mv="up" data-p="' + p + '" aria-label="Move up: ' + esc(it.steps[si]) + '"' + (p === 0 ? ' disabled' : '') + '>&#9650;</button>' +
            '<button type="button" class="mv" data-mv="down" data-p="' + p + '" aria-label="Move down: ' + esc(it.steps[si]) + '"' + (p === q.ord.length - 1 ? ' disabled' : '') + '>&#9660;</button></span>') + '</li>';
      }).join('') + '</ol>';
    } else {
      h += '<div class="opts" role="group" aria-label="Answers">' + q.perm.map(function (oi, p) {
        var cls = 'opt';
        if (q.checked) { if (oi === it.ans) cls += ' is-right'; else if (q.sel === p) cls += ' is-wrong'; }
        return '<button type="button" class="' + cls + '" data-opt="' + p + '" aria-pressed="' + (q.sel === p ? 'true' : 'false') + '"' + (q.checked ? ' disabled' : '') + '><span class="k">' + LETTERS[p] + '</span><span>' + esc(it.opts[oi]) + '</span></button>';
      }).join('') + '</div>';
    }
    if (q.checked) h += feedbackHtml(q);
    swap(h, anim);
    var last = S.i === TOTAL - 1;
    var cnt = 'Question ' + n + ' of ' + TOTAL;
    if (q.checked) setFoot(last ? 'See result' : 'Next', false, cnt, (n / TOTAL) * 100);
    else setFoot('Check', !it.steps && q.sel === null, cnt, ((n - 1) / TOTAL) * 100);
    if (focusSel) { var f = stage.querySelector(focusSel); if (f) f.focus(); }
    if (q.checked && anim === false) { var fbx = stage.querySelector('.fb'); if (fbx) fbx.scrollIntoView({ block: 'nearest' }); }
  }

  function feedbackHtml(q) {
    var it = q.item;
    if (q.ok) return '<div class="fb ok" role="status"><p class="h">Right.</p></div>';
    var h = '<div class="fb no" role="status"><p class="h">Not quite.</p>';
    if (it.steps) {
      h += '<div class="ans"><p><b>Best order:</b></p><ol class="ansord">' + it.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>';
    } else {
      h += '<p class="ans"><b>Best answer:</b> ' + esc(rightText(it)) + '</p>';
    }
    h += whyHtml(it);
    if (it.trap) h += '<p class="watch"><b>Watch out:</b> ' + esc(it.trap) + '</p>';
    h += reviewHtml(it.cl) + '</div>';
    return h;
  }

  /* ---------- actions ---------- */
  function onOpt(p) {
    var q = S.q; if (!q || q.checked) return;
    q.sel = p; renderQ(false, '[data-opt="' + p + '"]');
  }
  function onMove(dir, p) {
    var q = S.q; if (!q || q.checked) return;
    var np = dir === 'up' ? p - 1 : p + 1;
    if (np < 0 || np >= q.ord.length) return;
    var t = q.ord[p]; q.ord[p] = q.ord[np]; q.ord[np] = t;
    q.sel = 1;
    var want = '[data-mv="' + dir + '"][data-p="' + np + '"]:not(:disabled)';
    renderQ(false, null);
    var f = stage.querySelector(want) || stage.querySelector('[data-mv][data-p="' + np + '"]:not(:disabled)');
    if (f) f.focus();
  }
  function check() {
    var q = S.q, it = q.item;
    if (it.steps) q.ok = q.ord.every(function (v, p) { return v === p; });
    else q.ok = q.perm[q.sel] === it.ans;
    q.checked = true;
    S.results[S.i] = { id: it.id, ok: q.ok };
    save();
    renderQ(false);
  }
  function next() {
    if (S.i >= TOTAL - 1) { S.view = 'result'; save(); renderResult(); return; }
    S.i++; S.q = null; save(); show();
  }

  act.addEventListener('click', function () {
    if (S.view === 'start') { return newRun(); }
    if (S.view === 'result') { return; }
    var q = S.q;
    if (!q.checked) {
      if (act.getAttribute('aria-disabled') === 'true') return shake('Pick an answer first.');
      return check();
    }
    next();
  });
  stage.addEventListener('click', function (e) {
    var o = e.target.closest('[data-opt]'); if (o) return onOpt(+o.getAttribute('data-opt'));
    var m = e.target.closest('[data-mv]'); if (m) return onMove(m.getAttribute('data-mv'), +m.getAttribute('data-p'));
    var a = e.target.closest('[data-do]');
    if (a) {
      var d = a.getAttribute('data-do');
      if (d === 'retry') { S.attempt++; newRun(); }
      else if (d === 'download') download();
    }
  });

  /* ---------- result ---------- */
  function tally() {
    var score = 0, per = {};
    B.order.forEach(function (c) { per[c] = { ok: 0, n: 0 }; });
    S.plan.forEach(function (id, k) {
      var it = byId[id], r = S.results[k];
      per[it.cl].n++;
      if (r && r.ok) { per[it.cl].ok++; score++; }
    });
    return { score: score, per: per };
  }
  function renderResult() {
    S.view = 'result';
    var t = tally(), pass = t.score >= NEED, pct = Math.round(t.score / TOTAL * 100);
    var h = '<div class="saa-eyebrow">Your result · Try ' + S.attempt + '</div>';
    h += '<div class="score"><span class="big">' + t.score + '</span><span class="of">of ' + TOTAL + '</span><span class="pct">' + pct + '%</span></div>';
    h += pass
      ? '<span class="verdict pass">Passed. Well done.</span>'
      : '<span class="verdict fail">Not yet. You need ' + NEED + ' of ' + TOTAL + ' (' + B.passPct + '%).</span>';
    h += '<h3>By topic</h3><div class="cl">' + B.order.map(function (c) {
      var p = t.per[c], w = p.n ? Math.round(p.ok / p.n * 100) : 0;
      return '<div class="row"><span class="nm">' + esc(B.clusters[c].n) + '</span><span class="track"><i class="' + (p.ok === p.n ? 'full' : '') + '" style="width:' + w + '%"></i></span><span class="sc">' + p.ok + '/' + p.n + '</span></div>';
    }).join('') + '</div>';
    var miss = [];
    S.plan.forEach(function (id, k) { if (!(S.results[k] && S.results[k].ok)) miss.push(byId[id]); });
    if (miss.length) {
      h += '<h3>What to look at again</h3><div class="miss">' + miss.map(function (it) {
        var right = it.steps ? 'Best order: ' + it.steps.join(' → ') : 'Best answer: ' + rightText(it);
        return '<div class="fb no"><p class="q">' + esc(it.stem) + '</p><p class="ans"><b>' + esc(right.split(': ')[0]) + ':</b> ' + esc(right.slice(right.indexOf(': ') + 2)) + '</p>' + whyHtml(it) + reviewHtml(it.cl) + '</div>';
      }).join('') + '</div>';
    }
    h += '<div class="btnrow"><button type="button" class="saa-btn-primary" data-do="retry">' + (pass ? 'Try again with new versions' : 'Try again with new versions') + '</button><button type="button" class="saa-btn-secondary" data-do="download">Download my result</button></div>';
    h += '<p class="again">Your answers are not saved or sent anywhere. The download is a plain text file on your device.</p>';
    swap(h, true);
    act.textContent = pass ? 'Passed' : 'Not yet';
    act.setAttribute('aria-disabled', 'true');
    act.style.display = 'none';
    count.textContent = 'Result · ' + t.score + ' of ' + TOTAL;
    barfill.style.width = '100%';
    setGate('');
  }

  function download() {
    var t = tally(), pass = t.score >= NEED;
    var L = [];
    L.push('Section Check · Transfer to Two Others (AAI-E-MC2-S03-EVAL01)');
    L.push('Mapped criteria: ' + B.pc);
    L.push('Try: ' + S.attempt + ' · Date: ' + new Date().toISOString().slice(0, 10));
    L.push('Score: ' + t.score + ' of ' + TOTAL + ' (' + Math.round(t.score / TOTAL * 100) + '%) · Pass mark: ' + NEED + ' of ' + TOTAL + ' (' + B.passPct + '%)');
    L.push('Result: ' + (pass ? 'Passed' : 'Not yet'));
    L.push('This check is non-compensatory (Element 4): it must be passed on its own.');
    L.push('');
    L.push('By topic');
    B.order.forEach(function (c) { L.push('- ' + B.clusters[c].n + ': ' + t.per[c].ok + ' of ' + t.per[c].n); });
    var miss = [];
    S.plan.forEach(function (id, k) { if (!(S.results[k] && S.results[k].ok)) miss.push(byId[id]); });
    if (miss.length) {
      L.push(''); L.push('To look at again');
      miss.forEach(function (it) { L.push('- ' + B.clusters[it.cl].n + ' (' + it.id + '): go back to ' + reviewText(it.cl)); });
    }
    L.push(''); L.push('This file has no name or personal details. Nothing was sent anywhere.');
    var blob = new Blob(['﻿' + L.join('\r\n') + '\r\n'], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'section-check-transfer-result.txt';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- start ---------- */
  var saved = load();
  if (saved) {
    S.attempt = saved.attempt || 1; S.forms = saved.forms || {}; S.plan = saved.plan; S.i = saved.i || 0; S.results = saved.results || []; S.view = saved.view || 'start';
    if (S.view === 'q' && S.i >= S.plan.length) S.view = 'result';
    /* a question that was already checked cannot be answered again after a reload */
    if (S.view === 'q' && S.results[S.i]) { if (S.i >= TOTAL - 1) S.view = 'result'; else S.i++; save(); }
  }
  show();

  /* hook for automated checks */
  window.__sc = {
    S: S, B: B, TOTAL: TOTAL, NEED: NEED,
    cur: function () { var q = S.q; if (!q) return null; return { item: q.item, correct: q.item.steps ? null : q.perm.indexOf(q.item.ans), ord: q.ord }; }
  };
})();

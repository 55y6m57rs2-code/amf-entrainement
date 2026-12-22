/* Entraînement Certification AMF — application statique (aucun backend).
   Données : config.json (programme officiel) + questions.json (banque).
   Sauvegarde : localStorage du navigateur. */
(function () {
  'use strict';

  const STORE_KEY = 'amfEntrainement.v1';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const app = document.getElementById('app');

  let CFG = null;        // config.json
  let Q = [];            // liste des questions
  let BY_ID = {};        // id -> question
  let PARA = {};         // id paragraphe -> paragraphe
  let THEME = {};        // id thème -> thème
  let COURS = { chapitres: {}, paragraphes: {} };  // cours.json (synthèses rédigées)
  let timerHandle = null;

  /* ---------- Utilitaires ---------- */
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const need = (n, rate) => Math.ceil(n * rate - 1e-9);
  const fmtDate = (t) => new Date(t).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
  const fmtDur = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ' h ' : '') + String(m).padStart(h ? 2 : 1, '0') + ' min ' + String(x).padStart(2, '0') + ' s'; };
  const fmtClock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h + ':' + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };
  const bar = (p, cls) => `<div class="bar ${cls || ''}"><span style="width:${Math.max(0, Math.min(100, p))}%"></span></div>`;
  const themeTitle = (id) => (THEME[id] ? THEME[id].titre : 'Thème ' + id);
  const diffLabel = (d) => ({ 1: 'Facile', 2: 'Moyen', 3: 'Difficile' }[d] || d || '');

  /* ---------- Stockage ---------- */
  function emptyStore() { return { version: 1, stats: {}, errors: {}, history: [], current: null, last: null, lus: {} }; }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(STORE_KEY)); return s && s.version === 1 ? Object.assign(emptyStore(), s) : emptyStore(); }
    catch (e) { return emptyStore(); }
  }
  let S = load();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
    catch (e) { alert('Impossible de sauvegarder la progression (stockage du navigateur plein ou désactivé).'); }
  }

  /* Enregistre une réponse dans les statistiques et la liste d'erreurs. */
  function record(id, correct) {
    const st = S.stats[id] || (S.stats[id] = { vues: 0, justes: 0, derniere: null });
    st.vues++; if (correct) st.justes++; st.derniere = correct ? 1 : 0; st.date = Date.now();
    if (!correct) {
      S.errors[id] = { serie: 0, depuis: (S.errors[id] && S.errors[id].depuis) || Date.now() };
    } else if (S.errors[id]) {
      S.errors[id].serie++;
      if (S.errors[id].serie >= 2) delete S.errors[id];   // maîtrisée après 2 bonnes réponses consécutives
    }
  }

  /* ---------- Chargement des données ---------- */
  async function init() {
    try {
      const [c, q] = await Promise.all([
        fetch('config.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('config.json'); return r.json(); }),
        fetch('questions.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('questions.json'); return r.json(); })
      ]);
      CFG = c;
      try { const r = await fetch('cours.json', { cache: 'no-cache' }); if (r.ok) COURS = Object.assign(COURS, await r.json()); } catch (e) { /* cours facultatif */ }
      Q = Array.isArray(q) ? q : q.questions;
      CFG.themes.forEach((t) => (THEME[t.id] = t));
      CFG.paragraphes.forEach((p) => (PARA[p.id] = p));
      Q.forEach((x) => (BY_ID[x.id] = x));
      // Nettoyage : questions supprimées de la banque
      Object.keys(S.errors).forEach((id) => { if (!BY_ID[id]) delete S.errors[id]; });
      if (S.current && S.current.ids.some((id) => !BY_ID[id])) S.current = null;
      save();
    } catch (e) {
      app.innerHTML = `<div class="card alert ko"><h3>Impossible de charger les questions</h3>
        <p>Le fichier <code>${esc(e.message)}</code> n'a pas pu être lu.</p>
        <p>Si vous avez ouvert <code>index.html</code> directement (adresse commençant par <code>file://</code>),
        le navigateur bloque la lecture des fichiers JSON. Lancez un petit serveur local dans le dossier du site :</p>
        <pre>python3 -m http.server 8000</pre><p>puis ouvrez <a href="http://localhost:8000">http://localhost:8000</a>.</p></div>`;
      return;
    }
    window.addEventListener('hashchange', route);
    document.addEventListener('keydown', onKey);
    route();
  }

  /* ---------- Routage ---------- */
  function route() {
    clearInterval(timerHandle); timerHandle = null;
    const r = (location.hash.replace(/^#\/?/, '').split('/')[0]) || '';
    document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.route === r));
    const views = { cours: viewCours, '': viewDashboard, examen: viewExamSetup, entrainement: viewTrainSetup, erreurs: viewErrors, session: viewSession, resultats: viewResults, donnees: viewData };
    (views[r] || viewDashboard)();
    window.scrollTo(0, 0);
  }
  const go = (r) => { if (location.hash === '#/' + r) route(); else location.hash = '#/' + r; };

  /* ---------- Calculs de statistiques ---------- */
  function themeStats() {
    const res = {};
    CFG.themes.forEach((t) => (res[t.id] = { banque: 0, vues: 0, tentatives: 0, justes: 0 }));
    Q.forEach((q) => {
      const r = res[q.theme]; if (!r) return;
      r.banque++;
      const st = S.stats[q.id];
      if (st) { r.vues++; r.tentatives += st.vues; r.justes += st.justes; }
    });
    return res;
  }
  function catStats() {
    const res = { A: { t: 0, j: 0 }, C: { t: 0, j: 0 } };
    Q.forEach((q) => { const st = S.stats[q.id]; if (st && res[q.categorie]) { res[q.categorie].t += st.vues; res[q.categorie].j += st.justes; } });
    return res;
  }

  /* ---------- Vue : tableau de bord ---------- */
  function viewDashboard() {
    const ts = themeStats(), cs = catStats();
    let tot = 0, ok = 0, vues = 0;
    Object.values(ts).forEach((r) => { tot += r.tentatives; ok += r.justes; vues += r.vues; });
    const nbErr = Object.keys(S.errors).length;
    const exams = S.history.filter((h) => h.mode === 'exam');
    const cur = S.current;

    let html = `<h1>Tableau de bord</h1>`;
    if (cur && !cur.done) {
      html += `<div class="card alert warn row between"><span><b>Session en cours :</b> ${esc(cur.label)}
        (${Object.keys(cur.answers).length}/${cur.ids.length} réponses)</span>
        <span class="row"><a class="btn small" href="#/session">Reprendre</a>
        <button class="btn small danger" id="abandon">Abandonner</button></span></div>`;
    }
    html += `<div class="grid">
      <div class="card kpi"><div class="v">${Q.length}</div><div class="l">questions dans la banque</div></div>
      <div class="card kpi"><div class="v">${vues}</div><div class="l">questions déjà vues</div></div>
      <div class="card kpi"><div class="v">${tot ? pct(ok, tot) + ' %' : '–'}</div><div class="l">réussite globale (${ok}/${tot})</div></div>
      <div class="card kpi"><div class="v">${nbErr}</div><div class="l">erreurs à retravailler</div></div>
    </div>
    <div class="card"><div class="row between"><h3>Par catégorie (seuil 80 % dans chacune)</h3></div>
      <table><tbody>
      ${['A', 'C'].map((c) => { const p = pct(cs[c].j, cs[c].t); return `<tr><td><span class="badge ${c}">${c}</span>
        ${c === 'A' ? 'Connaissances indispensables' : 'Culture financière'}</td>
        <td style="width:40%">${bar(p, cs[c].t ? (p >= 80 ? 'ok' : 'ko') : '')}</td>
        <td class="num">${cs[c].t ? p + ' %' : '–'}</td></tr>`; }).join('')}
      </tbody></table></div>
    <div class="row"><a class="btn" href="#/examen">Lancer un examen blanc</a>
      <a class="btn secondary" href="#/cours">Réviser le cours</a>
      <a class="btn secondary" href="#/entrainement">S'entraîner par thème</a>
      ${nbErr ? `<a class="btn secondary" href="#/erreurs">Revoir mes erreurs (${nbErr})</a>` : ''}</div>
    <h2>Progression par thème</h2>
    <div class="card"><table><thead><tr><th>Thème</th><th class="num hide-sm">Examen</th><th class="num">Vues</th><th>Réussite</th><th class="num"></th></tr></thead><tbody>
      ${CFG.themes.map((t) => { const r = ts[t.id]; const p = pct(r.justes, r.tentatives); const nbExam = CFG.paragraphes.filter((x) => x.theme === t.id).reduce((a, x) => a + x.nb, 0);
        return `<tr><td><b>${t.id}.</b> ${esc(t.titre)}</td><td class="num hide-sm">${nbExam} q.</td>
        <td class="num">${r.vues}/${r.banque}</td><td style="width:22%">${bar(p, r.tentatives ? (p >= 80 ? 'ok' : 'ko') : '')}</td>
        <td class="num">${r.tentatives ? p + ' %' : '–'}</td></tr>`; }).join('')}
    </tbody></table></div>
    <h2>Historique des examens blancs</h2>`;
    if (!exams.length) html += `<p class="muted">Aucun examen blanc terminé pour l'instant.</p>`;
    else html += `<div class="card"><table><thead><tr><th>Date</th><th class="num">Score</th><th class="num">A</th><th class="num">C</th><th class="num hide-sm">Durée</th><th>Résultat</th></tr></thead><tbody>
      ${exams.slice(-15).reverse().map((h) => `<tr><td>${fmtDate(h.date)}</td><td class="num">${h.ok}/${h.n}</td>
        <td class="num">${h.A.ok}/${h.A.n}</td><td class="num">${h.C.ok}/${h.C.n}</td><td class="num hide-sm">${fmtDur(h.duree)}</td>
        <td>${h.reussi ? '<span class="badge ok">Réussi</span>' : '<span class="badge ko">Échoué</span>'}</td></tr>`).join('')}
    </tbody></table></div>`;
    if (S.last) html += `<p><a href="#/resultats">Voir la dernière correction détaillée</a></p>`;
    app.innerHTML = html;
    const ab = document.getElementById('abandon');
    if (ab) ab.onclick = () => { if (confirm('Abandonner la session en cours ? Les réponses non validées seront perdues.')) { S.current = null; save(); route(); } };
  }

  /* ---------- Création de sessions ---------- */
  function newSession(mode, ids, label) {
    const perm = {};
    ids.forEach((id) => (perm[id] = shuffle([0, 1, 2, 3])));   // ordre des propositions mélangé
    const now = Date.now();
    S.current = {
      mode, label, ids, perm, answers: {}, flags: {}, revealed: {}, idx: 0, start: now,
      deadline: mode === 'exam' ? now + CFG.examen.duree_minutes * 60000 : null, done: false
    };
    save(); go('session');
  }
  function confirmReplace() {
    return !(S.current && !S.current.done) || confirm('Une session est déjà en cours. La remplacer ?');
  }

  /* Tirage équilibré : nombre officiel de questions par paragraphe,
     complété au besoin dans le même thème et la même catégorie, puis dans la même catégorie. */
  function drawExam() {
    const picked = new Set();
    const deficitTC = {}; const deficitC = { A: 0, C: 0 };
    CFG.paragraphes.forEach((p) => {
      const pool = shuffle(Q.filter((q) => q.paragraphe === p.id && !picked.has(q.id)));
      const take = pool.slice(0, p.nb); take.forEach((q) => picked.add(q.id));
      if (take.length < p.nb) { const k = p.theme + '|' + p.cat; deficitTC[k] = (deficitTC[k] || 0) + p.nb - take.length; }
    });
    Object.entries(deficitTC).forEach(([k, n]) => {
      const [t, c] = k.split('|');
      const pool = shuffle(Q.filter((q) => String(q.theme) === t && q.categorie === c && !picked.has(q.id)));
      const take = pool.slice(0, n); take.forEach((q) => picked.add(q.id));
      deficitC[c] += n - take.length;
    });
    ['A', 'C'].forEach((c) => {
      const pool = shuffle(Q.filter((q) => q.categorie === c && !picked.has(q.id)));
      pool.slice(0, deficitC[c]).forEach((q) => picked.add(q.id));
    });
    // Ordre de passage : par thème, questions mélangées à l'intérieur de chaque thème
    return shuffle([...picked]).sort((a, b) => BY_ID[a].theme - BY_ID[b].theme);
  }

  /* ---------- Vue : examen blanc (préparation) ---------- */
  function viewExamSetup() {
    const e = CFG.examen;
    const ids = drawExam();
    const nA = ids.filter((id) => BY_ID[id].categorie === 'A').length, nC = ids.length - nA;
    const short = ids.length < e.nb_questions;
    app.innerHTML = `<h1>Examen blanc</h1>
      <div class="card">
        <p>Conditions identiques à l'examen AMF :</p>
        <ul>
          <li><b>${e.nb_questions} questions</b> à choix multiple, une seule bonne réponse sur quatre ;</li>
          <li>tirage aléatoire respectant la répartition officielle par thème et par paragraphe (<b>${e.nb_A} questions A</b>, <b>${e.nb_C} questions C</b>) ;</li>
          <li><b>${e.duree_minutes / 60} heures</b> maximum : l'épreuve se termine automatiquement à la fin du temps ;</li>
          <li>réussite si <b>au moins ${need(e.nb_A, e.seuil_A)}/${e.nb_A} en A</b> <u>et</u> <b>au moins ${need(e.nb_C, e.seuil_C)}/${e.nb_C} en C</b> (80 % dans chaque catégorie, sans compensation) ;</li>
          <li>aucune correction pendant l'épreuve. Vous pouvez marquer des questions et y revenir.</li>
        </ul>
        ${short ? `<div class="alert warn">La banque ne contient pas encore assez de questions pour un examen complet :
          l'examen comportera <b>${ids.length} questions</b> (${nA} A, ${nC} C). Les seuils de 80 % sont appliqués à ce nombre,
          et la durée est réduite au prorata (${Math.round(e.duree_minutes * ids.length / e.nb_questions)} min).</div>` : ''}
        <button class="btn" id="start">Commencer l'examen</button>
      </div>`;
    document.getElementById('start').onclick = () => {
      if (!confirmReplace()) return;
      newSession('exam', ids, 'Examen blanc');
      if (short) { S.current.deadline = S.current.start + Math.round(e.duree_minutes * ids.length / e.nb_questions) * 60000; save(); }
    };
  }

  /* ---------- Vue : entraînement (préparation) ---------- */
  function viewTrainSetup() {
    const ts = themeStats();
    app.innerHTML = `<h1>Entraînement par thème</h1>
      <div class="card">
        <h3>Thèmes</h3>
        <div class="row small"><button class="btn small secondary" id="all">Tout cocher</button><button class="btn small secondary" id="none">Tout décocher</button></div>
        <div id="themes">${CFG.themes.map((t) => `<label class="check"><input type="checkbox" value="${t.id}">
          <span><b>${t.id}.</b> ${esc(t.titre)} <span class="muted small">(${ts[t.id].banque} questions)</span></span></label>`).join('')}</div>
        <h3 style="margin-top:1rem">Options</h3>
        <div class="row">
          <label>Nombre de questions <select id="nb"><option>10</option><option selected>20</option><option>40</option><option value="0">Toutes</option></select></label>
          <label>Questions <select id="filtre"><option value="all">toutes</option><option value="new">jamais vues</option><option value="weak">ratées au moins une fois</option></select></label>
          <label>Difficulté <select id="diff"><option value="0">toutes</option><option value="1">facile</option><option value="2">moyenne</option><option value="3">difficile</option></select></label>
        </div>
        <p class="muted small">La correction s'affiche immédiatement après chaque réponse.</p>
        <button class="btn" id="go">Commencer</button> <span id="msg" class="muted"></span>
      </div>`;
    const boxes = () => [...document.querySelectorAll('#themes input')];
    document.getElementById('all').onclick = () => boxes().forEach((b) => (b.checked = true));
    document.getElementById('none').onclick = () => boxes().forEach((b) => (b.checked = false));
    document.getElementById('go').onclick = () => {
      const th = boxes().filter((b) => b.checked).map((b) => +b.value);
      if (!th.length) { document.getElementById('msg').textContent = 'Cochez au moins un thème.'; return; }
      const f = document.getElementById('filtre').value, d = +document.getElementById('diff').value, nb = +document.getElementById('nb').value;
      let pool = Q.filter((q) => th.includes(q.theme) && (!d || q.difficulte === d));
      if (f === 'new') pool = pool.filter((q) => !S.stats[q.id]);
      if (f === 'weak') pool = pool.filter((q) => S.stats[q.id] && S.stats[q.id].justes < S.stats[q.id].vues);
      if (!pool.length) { document.getElementById('msg').textContent = 'Aucune question ne correspond à ces critères.'; return; }
      if (!confirmReplace()) return;
      pool = shuffle(pool).slice(0, nb || pool.length);
      newSession('train', pool.map((q) => q.id), 'Entraînement : thème' + (th.length > 1 ? 's ' : ' ') + th.join(', '));
    };
  }

  /* ---------- Vue : mes erreurs ---------- */
  function viewErrors() {
    const ids = Object.keys(S.errors).filter((id) => BY_ID[id]);
    const byT = {};
    ids.forEach((id) => { const t = BY_ID[id].theme; byT[t] = (byT[t] || 0) + 1; });
    let html = `<h1>Revoir mes erreurs</h1>`;
    if (!ids.length) {
      app.innerHTML = html + `<div class="card"><p>Aucune erreur à retravailler. Toute question ratée (en examen ou en entraînement)
        apparaîtra ici jusqu'à ce que vous y répondiez correctement <b>2 fois de suite</b>.</p></div>`;
      return;
    }
    html += `<div class="card"><p><b>${ids.length}</b> question(s) à retravailler. Une question sort de la liste après 2 bonnes réponses consécutives.</p>
      <table><tbody>${Object.keys(byT).sort((a, b) => a - b).map((t) => `<tr><td><b>${t}.</b> ${esc(themeTitle(+t))}</td><td class="num">${byT[t]}</td>
        <td class="num"><button class="btn small secondary" data-t="${t}">Revoir ce thème</button></td></tr>`).join('')}</tbody></table>
      <p><button class="btn" id="all">Revoir toutes mes erreurs</button></p></div>
      <h2>Liste</h2>${ids.map((id) => { const q = BY_ID[id]; return `<details class="qdetail"><summary><span class="dot ko"></span>
        <span><span class="badge">${esc(q.id)}</span> ${esc(q.enonce)}</span></summary><div class="body">${renderCorrection(q, null)}</div></details>`; }).join('')}`;
    app.innerHTML = html;
    const start = (list, label) => { if (confirmReplace()) newSession('review', shuffle(list), label); };
    document.getElementById('all').onclick = () => start(ids, 'Revoir mes erreurs');
    document.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => start(ids.filter((id) => String(BY_ID[id].theme) === b.dataset.t), 'Revoir mes erreurs : thème ' + b.dataset.t)));
  }

  /* ---------- Rendu d'une question ---------- */
  function qHead(q, i, n) {
    return `<div class="qhead"><span class="badge">Question ${i + 1}/${n}</span>
      <span class="badge">Thème ${q.theme}</span><span class="badge ${esc(q.categorie)}">Catégorie ${esc(q.categorie)}</span>
      <span class="muted small">${esc(q.paragraphe)} · ${esc(q.sous_theme || '')}</span></div>`;
  }
  function renderOptions(q, order, chosen, reveal) {
    return `<div class="options">${order.map((orig, k) => {
      let cls = '';
      if (reveal) { if (orig === q.bonne_reponse) cls = 'correct'; else if (orig === chosen) cls = 'wrong'; }
      else if (orig === chosen) cls = 'selected';
      return `<button class="opt ${cls}" data-o="${orig}" ${reveal ? 'disabled' : ''}><span class="letter">${LETTERS[k]}</span><span>${esc(q.propositions[orig])}</span></button>`;
    }).join('')}</div>`;
  }
  /* Bloc de correction pédagogique. chosen = index d'origine choisi (ou null). */
  function renderCorrection(q, chosen, order) {
    order = order || [0, 1, 2, 3];
    const pf = q.pourquoi_faux || [];
    return `<div class="corr">
      <h4>Bonne réponse</h4><p><b>${esc(q.propositions[q.bonne_reponse])}</b></p>
      <h4>Explication</h4><p>${esc(q.explication)}</p>
      <h4>Pourquoi les autres propositions sont fausses</h4><ul>
        ${order.filter((o) => o !== q.bonne_reponse).map((o) => `<li>${o === chosen ? '<b>(votre réponse)</b> ' : ''}<i>${esc(q.propositions[o])}</i> : ${esc(pf[o] || '')}</li>`).join('')}
      </ul>
      ${q.rappel_cours ? `<h4>Rappel de cours</h4><div class="rappel">${esc(q.rappel_cours)}</div>` : ''}
      <p class="src"><a href="#/cours/${q.theme}/${encodeURIComponent(q.paragraphe)}">Revoir le cours (§ ${esc(q.paragraphe)})</a> · <b>Source :</b> ${esc(q.source || '')} · Difficulté : ${esc(diffLabel(q.difficulte))}
      ${q.a_verifier ? ' · <span class="badge warn">À vérifier</span>' : ''}</p></div>`;
  }

  /* ---------- Vue : session en cours ---------- */
  function viewSession() {
    const s = S.current;
    if (!s || s.done) { go(''); return; }
    if (s.mode === 'exam' && Date.now() >= s.deadline) { finish(true); return; }
    s.idx = Math.max(0, Math.min(s.idx, s.ids.length - 1));
    const id = s.ids[s.idx], q = BY_ID[id], order = s.perm[id], chosen = s.answers[id];
    const exam = s.mode === 'exam';
    const reveal = !exam && s.revealed[id];
    const answeredN = Object.keys(s.answers).length;

    let html = `<div class="exambar"><span><b>${esc(s.label)}</b> <span class="muted small">· ${answeredN}/${s.ids.length} répondues</span></span>`;
    if (exam) html += `<span class="timer" id="timer"></span>`;
    html += `<span class="row">${exam ? `<button class="btn small secondary" id="flag">${s.flags[id] ? '★ Marquée' : '☆ Marquer'}</button>` : ''}
      <button class="btn small ${exam ? '' : 'secondary'}" id="end">${exam ? 'Terminer l\'examen' : 'Terminer'}</button></span></div>`;

    html += `<div class="card">${qHead(q, s.idx, s.ids.length)}<div class="enonce">${esc(q.enonce)}</div>
      ${renderOptions(q, order, chosen, reveal)}`;
    if (reveal) {
      const ok = chosen === q.bonne_reponse;
      html += `<div class="feedback ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bonne réponse.' : 'Mauvaise réponse.'}</b>${renderCorrection(q, chosen, order)}</div>`;
    }
    html += `<div class="row between" style="margin-top:1rem">
        <button class="btn secondary" id="prev" ${s.idx === 0 ? 'disabled' : ''}>← Précédente</button>
        ${!exam && !reveal ? `<button class="btn" id="valider" ${chosen == null ? 'disabled' : ''}>Valider</button>` : ''}
        ${s.idx < s.ids.length - 1 ? `<button class="btn ${exam || reveal ? '' : 'secondary'}" id="next">Suivante →</button>`
          : `<button class="btn" id="end2">${exam ? 'Terminer l\'examen' : 'Voir le bilan'}</button>`}
      </div></div>`;

    if (exam) {
      html += `<div class="card"><h3>Navigation</h3><div class="qgrid">${s.ids.map((x, i) => `<button data-i="${i}" class="${s.answers[x] != null ? 'answered' : ''} ${s.flags[x] ? 'flagged' : ''} ${i === s.idx ? 'current' : ''}">${i + 1}</button>`).join('')}</div>
        <p class="muted small">Bleu : répondue · Point orange : marquée.</p></div>`;
    } else {
      html += `<div class="card"><div class="qgrid">${s.ids.map((x, i) => { let c = ''; if (s.revealed[x]) c = s.answers[x] === BY_ID[x].bonne_reponse ? 'ok' : 'ko'; return `<button data-i="${i}" class="${c} ${i === s.idx ? 'current' : ''}">${i + 1}</button>`; }).join('')}</div></div>`;
    }
    app.innerHTML = html;

    // Événements
    app.querySelectorAll('.opt').forEach((b) => (b.onclick = () => pick(+b.dataset.o)));
    const on = (sel, fn) => { const el = document.getElementById(sel); if (el) el.onclick = fn; };
    on('prev', () => move(-1));
    on('next', () => move(1));
    on('valider', validate);
    on('flag', () => { s.flags[id] = !s.flags[id]; save(); viewSession(); });
    const endFn = () => {
      if (exam) {
        const left = s.ids.length - Object.keys(s.answers).length;
        if (!confirm(left ? `Il reste ${left} question(s) sans réponse. Terminer l'examen quand même ?` : 'Terminer l\'examen et voir la correction ?')) return;
      }
      finish(false);
    };
    on('end', endFn); on('end2', endFn);
    app.querySelectorAll('.qgrid button').forEach((b) => (b.onclick = () => { s.idx = +b.dataset.i; save(); viewSession(); }));
    if (exam) startTimer();
  }

  function pick(orig) {
    const s = S.current, id = s.ids[s.idx];
    if (s.mode !== 'exam' && s.revealed[id]) return;
    s.answers[id] = orig; save(); viewSession();
  }
  function validate() {
    const s = S.current, id = s.ids[s.idx];
    if (s.answers[id] == null || s.revealed[id]) return;
    s.revealed[id] = true;
    record(id, s.answers[id] === BY_ID[id].bonne_reponse);
    save(); viewSession();
  }
  function move(d) {
    const s = S.current; const n = s.idx + d;
    if (n < 0 || n >= s.ids.length) return;
    s.idx = n; save(); viewSession(); window.scrollTo(0, 0);
  }
  function startTimer() {
    clearInterval(timerHandle);
    const tick = () => {
      const s = S.current; const el = document.getElementById('timer');
      if (!s || s.done || !el) { clearInterval(timerHandle); return; }
      const left = s.deadline - Date.now();
      el.textContent = '⏱ ' + fmtClock(left);
      el.classList.toggle('low', left < 10 * 60000);
      if (left <= 0) { clearInterval(timerHandle); alert('Temps écoulé : l\'examen est terminé.'); finish(true); }
    };
    tick(); timerHandle = setInterval(tick, 1000);
  }
  function onKey(e) {
    if (!location.hash.startsWith('#/session') || !S.current || S.current.done) return;
    if (e.target && /input|select|textarea/i.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    if (k in map) { const btn = app.querySelectorAll('.opt')[map[k]]; if (btn && !btn.disabled) btn.click(); }
    else if (k === 'arrowright') move(1);
    else if (k === 'arrowleft') move(-1);
    else if (k === 'enter') { const v = document.getElementById('valider'); if (v && !v.disabled) v.click(); else { const n = document.getElementById('next'); if (n) n.click(); } }
  }

  /* ---------- Fin de session et résultats ---------- */
  function computeResult(s) {
    const res = { n: 0, ok: 0, A: { n: 0, ok: 0 }, C: { n: 0, ok: 0 }, themes: {}, nonRep: 0 };
    s.ids.forEach((id) => {
      const q = BY_ID[id]; if (!q) return;
      if (s.mode !== 'exam' && !s.revealed[id]) return;   // en entraînement : seules les questions validées comptent
      const ok = s.answers[id] === q.bonne_reponse;
      res.n++; if (ok) res.ok++;
      if (s.answers[id] == null) res.nonRep++;
      const c = res[q.categorie]; if (c) { c.n++; if (ok) c.ok++; }
      const t = res.themes[q.theme] || (res.themes[q.theme] = { n: 0, ok: 0 }); t.n++; if (ok) t.ok++;
    });
    const e = CFG.examen;
    res.seuilA = need(res.A.n, e.seuil_A); res.seuilC = need(res.C.n, e.seuil_C);
    res.reussi = res.A.ok >= res.seuilA && res.C.ok >= res.seuilC;
    return res;
  }
  function finish(timeout) {
    const s = S.current; if (!s) return;
    clearInterval(timerHandle);
    s.done = true; s.end = Math.min(Date.now(), s.deadline || Infinity); s.timeout = !!timeout;
    if (s.mode === 'exam') s.ids.forEach((id) => record(id, s.answers[id] === BY_ID[id].bonne_reponse));
    const r = computeResult(s);
    S.history.push({ mode: s.mode, label: s.label, date: s.start, duree: s.end - s.start, n: r.n, ok: r.ok, A: r.A, C: r.C, reussi: r.reussi });
    if (S.history.length > 200) S.history = S.history.slice(-200);
    S.last = s; S.current = null;
    save(); go('resultats');
  }

  let resFilter = 'all';
  function viewResults() {
    const s = S.last;
    if (!s) { app.innerHTML = `<h1>Correction</h1><p class="muted">Aucune session terminée.</p>`; return; }
    s.ids = s.ids.filter((id) => BY_ID[id]);
    const r = computeResult(s), exam = s.mode === 'exam';
    const ids = exam ? s.ids : s.ids.filter((id) => s.revealed[id]);
    let html = `<h1>Correction : ${esc(s.label)}</h1><div class="card">`;
    if (s.timeout) html += `<div class="alert warn">Temps écoulé : l'examen a été clôturé automatiquement.</div>`;
    if (exam) html += `<div class="verdict ${r.reussi ? 'ok' : 'ko'}">${r.reussi ? 'Examen réussi' : 'Examen non réussi'}</div>`;
    html += `<div class="grid" style="margin-top:.75rem">
      <div class="kpi"><div class="v">${r.ok}/${r.n}</div><div class="l">score global (${pct(r.ok, r.n)} %)</div></div>
      ${['A', 'C'].map((c) => `<div class="kpi"><div class="v" style="color:${r[c].ok >= r['seuil' + c] ? 'var(--ok)' : 'var(--ko)'}">${r[c].ok}/${r[c].n}</div>
        <div class="l">catégorie ${c} (${pct(r[c].ok, r[c].n)} %) · seuil ${r['seuil' + c]}</div></div>`).join('')}
      <div class="kpi"><div class="v">${fmtDur(s.end - s.start)}</div><div class="l">durée${r.nonRep ? ` · ${r.nonRep} sans réponse` : ''}</div></div>
    </div></div>
    <h2>Score par thème</h2><div class="card"><table><tbody>
      ${Object.keys(r.themes).sort((a, b) => a - b).map((t) => { const x = r.themes[t]; const p = pct(x.ok, x.n);
        return `<tr><td><b>${t}.</b> ${esc(themeTitle(+t))}</td><td style="width:25%">${bar(p, p >= 80 ? 'ok' : 'ko')}</td><td class="num">${x.ok}/${x.n}</td></tr>`; }).join('')}
    </tbody></table></div>
    <h2>Détail des questions</h2>
    <div class="filters">${[['all', 'Toutes'], ['err', 'Mes erreurs'], ['ok', 'Bonnes réponses'], ['flag', 'Marquées'], ['verif', 'À vérifier']]
      .map(([k, l]) => `<button class="btn small secondary ${resFilter === k ? 'active' : ''}" data-f="${k}">${l}</button>`).join('')}</div>
    <div id="list"></div>
    <div class="row" style="margin-top:1rem"><a class="btn" href="#/">Tableau de bord</a>
      ${Object.keys(S.errors).length ? '<a class="btn secondary" href="#/erreurs">Revoir mes erreurs</a>' : ''}</div>`;
    app.innerHTML = html;
    const renderList = () => {
      const sel = ids.filter((id) => {
        const q = BY_ID[id], ok = s.answers[id] === q.bonne_reponse;
        return resFilter === 'all' || (resFilter === 'err' && !ok) || (resFilter === 'ok' && ok) || (resFilter === 'flag' && s.flags[id]) || (resFilter === 'verif' && q.a_verifier);
      });
      document.getElementById('list').innerHTML = sel.length ? sel.map((id) => {
        const q = BY_ID[id], ch = s.answers[id], ok = ch === q.bonne_reponse, order = s.perm[id];
        const n = s.ids.indexOf(id) + 1;
        return `<details class="qdetail"><summary><span class="dot ${ch == null ? 'na' : ok ? 'ok' : 'ko'}"></span>
          <span><b>${n}.</b> ${esc(q.enonce)} <span class="badge ${esc(q.categorie)}">${esc(q.categorie)}</span>${s.flags[id] ? ' ★' : ''}</span></summary>
          <div class="body">${renderOptions(q, order, ch, true)}
          <p class="small">${ch == null ? '<span class="badge warn">Sans réponse</span>' : ok ? '<span class="badge ok">Bonne réponse</span>' : '<span class="badge ko">Erreur</span>'}</p>
          ${renderCorrection(q, ch, order)}</div></details>`;
      }).join('') : '<p class="muted">Aucune question pour ce filtre.</p>';
    };
    app.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { resFilter = b.dataset.f; app.querySelectorAll('[data-f]').forEach((x) => x.classList.toggle('active', x === b)); renderList(); }));
    renderList();
  }

  /* ---------- Vue : cours ---------- */
  // Mise en forme légère : **gras**, retours à la ligne.
  const fmt = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const normST = (s) => String(s || 'Divers').split(/ [–-] |\(|:/)[0].trim().toLowerCase();
  // Regroupe les questions d'un paragraphe en notions (sous-thèmes normalisés), dans l'ordre d'apparition.
  function notions(pid) {
    const groups = new Map();
    Q.filter((q) => q.paragraphe === pid).sort((a, b) => (a.id < b.id ? -1 : 1)).forEach((q) => {
      const k = normST(q.sous_theme);
      if (!groups.has(k)) groups.set(k, { titre: String(q.sous_theme || 'Divers').split(/ [–-] /)[0].trim(), qs: [] });
      groups.get(k).qs.push(q);
    });
    return [...groups.values()];
  }
  const uniq = (a) => [...new Set(a.filter(Boolean))];
  function paraMastery(pid) {
    let t = 0, j = 0, vues = 0, n = 0;
    Q.forEach((q) => { if (q.paragraphe !== pid) return; n++; const st = S.stats[q.id]; if (st) { vues++; t += st.vues; j += st.justes; } });
    return { n, vues, t, j };
  }
  function viewCours() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const tid = +parts[1], pid = parts[2] ? decodeURIComponent(parts[2]) : null;
    S.lus = S.lus || {};
    if (!THEME[tid]) {
      const html = CFG.themes.map((t) => {
        const ps = CFG.paragraphes.filter((p) => p.theme === t.id);
        const lus = ps.filter((p) => S.lus[p.id]).length;
        const ch = COURS.chapitres[t.id] || {};
        return `<a class="card chap" href="#/cours/${t.id}"><div class="row between"><h3>Chapitre ${t.id}. ${esc(t.titre)}</h3>
          <span class="muted small">${lus}/${ps.length} paragraphes lus</span></div>
          ${ch.intro ? `<p class="small">${fmt(ch.intro)}</p>` : ''}${bar(pct(lus, ps.length), 'ok')}</a>`;
      }).join('');
      const tot = CFG.paragraphes.length, lus = CFG.paragraphes.filter((p) => S.lus[p.id]).length;
      app.innerHTML = `<h1>Cours</h1><div class="card"><p>Un chapitre par thème du programme AMF. Chaque paragraphe comporte
        <b>l'essentiel</b> à retenir, puis des <b>fiches notions</b> qui reprennent toutes les notions abordées par les ${Q.length} questions
        de la banque (rappel, explication, source), avec un accès direct à l'entraînement.</p>
        <p class="small muted">Méthode conseillée : lire un paragraphe, s'entraîner sur ses questions, puis revenir aux fiches des notions ratées.</p>
        <div class="row"><span class="small">${lus}/${tot} paragraphes lus</span></div>${bar(pct(lus, tot), 'ok')}</div>${html}`;
      return;
    }
    const t = THEME[tid], ch = COURS.chapitres[tid] || {};
    const ps = CFG.paragraphes.filter((p) => p.theme === tid);
    let html = `<p class="small"><a href="#/cours">← Tous les chapitres</a></p><h1>Chapitre ${tid}. ${esc(t.titre)}</h1>`;
    if (ch.intro) html += `<div class="card"><p>${fmt(ch.intro)}</p></div>`;
    html += `<div class="card toc"><h3>Sommaire</h3><ol>${ps.map((p) => `<li><a href="#/cours/${tid}/${encodeURIComponent(p.id)}">${esc(p.id)} ${esc(p.titre)}</a>
      <span class="badge ${esc(p.cat)}">${esc(p.cat)}</span>${S.lus[p.id] ? ' <span class="badge ok">lu</span>' : ''}</li>`).join('')}</ol>
      <div class="row"><button class="btn small" data-train="${tid}">S'entraîner sur tout le chapitre</button></div></div>`;
    ps.forEach((p) => {
      const c = COURS.paragraphes[p.id] || {}, m = paraMastery(p.id), ns = notions(p.id);
      const chiffres = uniq(Q.filter((q) => q.paragraphe === p.id && q.type === 'chiffre').map((q) => q.rappel_cours));
      html += `<section class="card para" id="p-${esc(p.id)}"><div class="row between"><h2>${esc(p.id)} ${esc(p.titre)}</h2>
        <span><span class="badge ${esc(p.cat)}">Catégorie ${esc(p.cat)}</span> <span class="badge">${p.nb} q. à l'examen</span></span></div>`;
      if (c.essentiel) html += `<h3>L'essentiel</h3>${c.essentiel.map((x) => `<p>${fmt(x)}</p>`).join('')}`;
      if (c.a_retenir && c.a_retenir.length) html += `<div class="rappel retenir"><b>À retenir</b><ul>${c.a_retenir.map((x) => `<li>${fmt(x)}</li>`).join('')}</ul></div>`;
      if (chiffres.length) html += `<details class="qdetail"><summary><span><b>Chiffres clés</b> (${chiffres.length})</span></summary><div class="body"><ul>${chiffres.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></details>`;
      html += `<h3>Fiches notions (${ns.length})</h3>`;
      html += ns.map((n) => {
        const rap = uniq(n.qs.map((q) => q.rappel_cours)), src = uniq(n.qs.map((q) => q.source));
        const ko = n.qs.filter((q) => S.errors[q.id]).length;
        return `<details class="qdetail notion"><summary><span><b>${esc(n.titre)}</b> <span class="muted small">· ${n.qs.length} q.</span>${ko ? ` <span class="badge ko">${ko} à revoir</span>` : ''}
          <br><span class="small">${rap.map(esc).join(' · ')}</span></span></summary><div class="body">
          ${uniq(n.qs.map((q) => q.explication)).map((x) => `<p>${esc(x)}</p>`).join('')}
          <p class="src small muted"><b>Sources :</b> ${src.map(esc).join(' ; ')}${n.qs.some((q) => q.a_verifier) ? ' · <span class="badge warn">point à vérifier</span>' : ''}</p>
          <button class="btn small secondary" data-ids="${n.qs.map((q) => q.id).join(',')}" data-label="${esc(n.titre)}">S'entraîner sur cette notion</button></div></details>`;
      }).join('');
      html += `<div class="row" style="margin-top:.8rem"><button class="btn small" data-ids="${Q.filter((q) => q.paragraphe === p.id).map((q) => q.id).join(',')}" data-label="§ ${esc(p.id)}">S'entraîner sur ce paragraphe (${m.n} q.)</button>
        <label class="check small"><input type="checkbox" data-lu="${esc(p.id)}" ${S.lus[p.id] ? 'checked' : ''}> Paragraphe lu</label>
        <span class="muted small">${m.vues}/${m.n} vues${m.t ? ' · réussite ' + pct(m.j, m.t) + ' %' : ''}</span></div></section>`;
    });
    const nx = CFG.themes.find((x) => x.id === tid + 1);
    html += `<div class="row between"><span>${THEME[tid - 1] ? `<a href="#/cours/${tid - 1}">← Chapitre ${tid - 1}</a>` : ''}</span><span>${nx ? `<a href="#/cours/${nx.id}">Chapitre ${nx.id} →</a>` : ''}</span></div>`;
    app.innerHTML = html;
    app.querySelectorAll('[data-ids]').forEach((b) => (b.onclick = () => { if (confirmReplace()) newSession('train', shuffle(b.dataset.ids.split(',')), 'Cours : ' + b.dataset.label); }));
    app.querySelectorAll('[data-train]').forEach((b) => (b.onclick = () => { if (confirmReplace()) newSession('train', shuffle(Q.filter((q) => q.theme === tid).map((q) => q.id)).slice(0, 40), 'Cours : chapitre ' + tid); }));
    app.querySelectorAll('[data-lu]').forEach((b) => (b.onchange = () => { if (b.checked) S.lus[b.dataset.lu] = Date.now(); else delete S.lus[b.dataset.lu]; save(); }));
    if (pid) setTimeout(() => { const el = document.getElementById('p-' + pid); if (el) el.scrollIntoView(); }, 0);
  }

  /* ---------- Vue : données (export / import / réinitialisation) ---------- */
  function viewData() {
    const nbVerif = Q.filter((q) => q.a_verifier).length;
    app.innerHTML = `<h1>Mes données</h1>
      <div class="card"><h3>Sauvegarde</h3>
        <p>Votre progression est enregistrée dans ce navigateur, sur cet appareil. Exportez-la pour la conserver ou la transférer vers un autre appareil.</p>
        <div class="row"><button class="btn" id="exp">Exporter (JSON)</button>
          <label class="btn secondary">Importer… <input type="file" id="imp" accept="application/json" hidden></label>
          <button class="btn danger" id="reset">Tout effacer</button></div><p id="msg" class="muted"></p></div>
      <div class="card"><h3>Banque de questions</h3>
        <p>${Q.length} questions · ${nbVerif} marquées « à vérifier ».</p>
        <p class="muted small">${esc(CFG.programme)}</p></div>`;
    document.getElementById('exp').onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'amf-progression-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById('imp').onchange = (ev) => {
      const f = ev.target.files[0]; if (!f) return;
      f.text().then((t) => {
        const d = JSON.parse(t);
        if (!d || d.version !== 1 || typeof d.stats !== 'object') throw new Error('format');
        if (!confirm('Remplacer la progression actuelle par celle du fichier ?')) return;
        S = Object.assign(emptyStore(), d); save(); document.getElementById('msg').textContent = 'Import réussi.';
      }).catch(() => { document.getElementById('msg').textContent = 'Fichier invalide.'; });
    };
    document.getElementById('reset').onclick = () => {
      if (confirm('Effacer définitivement toute la progression, l\'historique et les erreurs ?')) { S = emptyStore(); save(); document.getElementById('msg').textContent = 'Progression effacée.'; }
    };
  }

  init();
})();

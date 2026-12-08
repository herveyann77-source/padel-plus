/* Banc « gestes du juge-arbitre » (n°756) : on fait ce que Yann fait en vrai
   (changer un classement, échanger deux équipes, refaire le tirage, saisir des scores,
   changer encore un classement…) et après CHAQUE geste on vérifie que tout reste juste. */

/* Vérifications de cohérence : renvoie la liste des problèmes trouvés (vide = tout va bien). */
window.__verif = function () {
  const P = [];
  render();
  const T = FMT() == "T", nT = S.teams.length;
  // 1. Numéros (n°1, n°2…) = classement actuel
  if (T) { const o = seedOrder(); o.forEach((t, k) => { if (SD[t] != k + 1) P.push("numéro faux : équipe " + (t + 1) + " affichée n°" + SD[t] + " au lieu de n°" + (k + 1)) }) }
  if (!BK) return P;
  const main = BK.blocks.find(b => b.base == 1);
  // 2. Tableau : chaque équipe une seule fois au départ, aucune oubliée (tableau final direct)
  if (T && S.drawn) {
    const cnt = {}; BK.slots.forEach(x => { if (x != null && x !== -1) cnt[x] = (cnt[x] || 0) + 1 });
    S.teams.forEach((_, t) => { if (cnt[t] != 1) P.push("équipe " + (t + 1) + " (n°" + SD[t] + ") présente " + (cnt[t] || 0) + " fois au tableau") });
  }
  // 3. Aucun match contre soi-même, aucune équipe deux fois dans le même tour
  BK.blocks.forEach(bl => bl.rounds.forEach((ro, r) => {
    const seen = {};
    ro.ms.forEach(m => [m.a, m.b].forEach(t => { if (t != null && t !== -1) { if (seen[t]) P.push("équipe n°" + SD[t] + " deux fois au même tour (" + bl.base + "/" + r + ")"); seen[t] = 1 } }));
    ro.ms.forEach(m => { if (m.a != null && m.a !== -1 && m.a === m.b) P.push("équipe n°" + SD[m.a] + " joue contre elle-même") });
  }));
  // 4. Le vainqueur d'un match se retrouve bien au tour suivant
  BK.blocks.forEach(bl => bl.rounds.forEach((ro, r) => { const nx = bl.rounds[r + 1]; if (!nx) return; ro.ms.forEach((m, i) => { if (m.w != null && m.w !== -1) { const q = nx.ms[i >> 1]; if (q && (i & 1 ? q.b : q.a) !== m.w) P.push("le vainqueur de " + bl.base + "/" + r + " n°" + (i + 1) + " n'est pas au tour suivant") } }) }));
  // 5. Tableau à vagues : chaque équipe entre au tour prévu par son classement (et convocation du même tour)
  if (WV() && S.drawn && main && !brStarted()) {
    const ent = {};
    main.rounds.forEach((ro, r) => ro.ms.forEach(m => { if (m.a === -1 || m.b === -1) return;[m.a, m.b].forEach(t => { if (t != null && ent[t] == null) ent[t] = r }) }));
    S.teams.forEach((_, t) => { const w = wvOf(t); if (ent[t] != null && ent[t] != w) P.push("n°" + SD[t] + " entre au tour " + (ent[t] + 1) + " alors que son classement (et sa convocation) disent tour " + (w + 1)) });
    // chapeaux du tirage (TS1 en bas, TS2 en haut, 3-4, 5-8…)
    const qs = seedOrder(), fx = wvFix(BK.slots, qs);
    if (S.bsd !== qs.join(",") && fx && fx.join() != BK.slots.join()) P.push("le tirage ne respecte plus les chapeaux du classement");
  }
  // 6. Classement final (si tout est joué) : chaque équipe une fois, places de 1 à N
  const M = allMatches();
  if (M.length && M.every(m => m.r.w != null)) {
    const R = ranking(STG, BK), seen = {};
    R.forEach(r => { seen[r.t] = (seen[r.t] || 0) + 1; if (r.p == null || r.p < 1 || r.p > nT) P.push("classement final : place « " + r.p + " »") });
    S.teams.forEach((_, t) => { if (seen[t] != 1) P.push("classement final : équipe " + (t + 1) + " présente " + (seen[t] || 0) + " fois") });
    // n°781 : pas de place qui saute (5 ex æquo 19e puis 20e) : place = 1 + nombre d'équipes devant
    R.forEach(r => { const d = R.filter(x => x.p < r.p).length; if (r.p != d + 1) P.push("classement final : place " + r.p + " alors que " + d + " équipes sont devant") });
  }
  // 7. Tous les onglets s'affichent sans plantage
  ["Équipes", "Tableau", "Planning", "Classement", "Communication", "Vue TV"].forEach(v => { try { go(v); render() } catch (e) { P.push("onglet " + v + " plante : " + e.message) } });
  go("Tableau");
  // 8. le gardien de l'appli doit dire la même chose (pas de fausse alerte, pas d'oubli)
  try { const G = gardeCheck().P; if (G.length && !P.length) P.push("fausse alerte du gardien : " + G[0]); if (!G.length && P.length) P.push("le gardien n'a rien vu alors que : " + P[0]) } catch (e) { P.push("gardien en panne : " + e.message) }
  return P;
};

window.__gestes = function (cfg) {
  const out = { cfg, err: [], gestes: 0 };
  const crash0 = window.showCrash; window.showCrash = e => out.err.push("écran de plantage : " + (e && e.message || e));
  const R = () => Math.random();
  const chk = g => { out.gestes++; const p = __verif(); if (p.length) out.err.push("après « " + g + " » : " + p.slice(0, 3).join(" | ")) };
  try {
    S = def(); Object.assign(S, { fmt: "T", n: cfg.n, p: 0, q: 0, nts: cfg.t || 0, wv: cfg.wv || 0, pistes: 5, mf: "D" });
    S.date = todayL(); S.lieu = "Club Test"; S.cat = "P250"; S.gen = "Messieurs";
    demo(); inT = true; S.sfix = {}; S.teams.forEach((_, i) => S.sfix[i] = i * 10);
    const reclass = lab => { const a = Math.floor(R() * S.teams.length), b = Math.floor(R() * S.teams.length); const t = S.sfix[a]; S.sfix[a] = S.sfix[b] + 1; S.sfix[b] = t - 1; save(); chk(lab) };
    chk("création");
    reclass("classement changé avant tirage");
    doDraw(); chk("tirage");
    for (let k = 0; k < 3; k++) reclass("classement changé après tirage");
    // échange manuel de deux équipes du même tour, puis classement changé
    if (BK && BK.slots) { const sl = BK.slots.filter(x => x != null && x !== -1);
      // échange de deux équipes du même tour (autorisé) puis de deux tours différents (doit être refusé)
      const a = sl[0], b2 = sl.find(x => x !== a && (!WV() || wvOf(x) == wvOf(a))), c2 = sl.find(x => WV() && wvOf(x) != wvOf(a));
      if (b2 != null) { setSlot(BK.slots.indexOf(b2), a); chk("échange de deux équipes du même tour") }
      if (c2 != null) { const ib = window.infoBox; window.infoBox = () => {}; const bf = BK.slots.join(); setSlot(BK.slots.indexOf(c2), a); window.infoBox = ib; render(); if (BK.slots.join() != bf) out.err.push("échange de deux tours différents accepté"); chk("échange refusé (tours différents)") } }
    undoDraw(); chk("tirage annulé"); doDraw(); chk("tirage refait");
    // match lancé puis classement changé : rien ne doit bouger
    const M0 = allMatches().find(m => m.kind == "tableau" && m.a >= 0 && m.b >= 0);
    if (M0) {
      const before = BK.slots.join();
      setStat(M0.pk, "cours"); reclass("classement changé avec un match lancé");
      if (BK.slots.join() != before) out.err.push("le tableau a bougé alors qu'un match était lancé");
    }
    // n°758 : forfait déclaré à l'avance pour une équipe dont l'adversaire n'est pas encore connu
    let FF = -1;
    if (cfg.n % 3 == 0) { FF = S.teams.findIndex((_, i) => ffNext(i) && !allMatches().some(m => (m.a == i || m.b == i) && m.a >= 0 && m.b >= 0 && m.a != null && m.b != null)); if (FF >= 0) { forfWO(FF); chk("forfait à l'avance") } }
    // on joue tout, avec un changement de classement au milieu
    let it = 0, mid = false;
    while (it++ < 300) {
      render();
      const todo = allMatches().filter(m => m.r.w == null && m.a >= 0 && m.b >= 0 && m.a != null && m.b != null);
      if (!todo.length) break;
      const m = todo[0], st = m.pk.split(":")[0], k = m.pk.slice(st.length + 1);
      S[st][k] = R() < .5 ? [["9", String(Math.floor(R() * 8))]] : [[String(Math.floor(R() * 8)), "9"]];
      if (!mid && it > 8) { mid = true; reclass("classement changé en plein tournoi") }
    }
    chk("tournoi terminé");
    if (FF >= 0) allMatches().forEach(m => { if ((m.a == FF || m.b == FF) && m.a >= 0 && m.b >= 0) { const x = m.a == FF ? 0 : 1, o = m.a == FF ? m.b : m.a; if (!(S.teams[o] || {}).ff && (m.wo !== x || m.r.w !== 1 - x)) out.err.push("forfait à l'avance : match " + m.pk + " pas perdu par WO") } });
    // n°767 : équipe forfait = dernière (N-ième), les autres de 1 à N-1
    if (FF >= 0 && allMatches().every(m => m.r.w != null)) { const R = ranking(STG, BK), nT = R.length, rf = R.find(r => r.t == FF); if (!rf || rf.p != nT) out.err.push("forfait : l'équipe forfait n'est pas dernière (" + (rf && rf.p) + "e sur " + nT + ")"); if (R.some(r => r.t != FF && r.p >= nT)) out.err.push("forfait : une autre équipe est aussi dernière") }
    const left = allMatches().filter(m => m.r.w == null);
    if (left.length) out.err.push(left.length + " match(s) jamais jouable(s)");
  } catch (e) { out.err.push("plantage : " + (e && e.stack || e).toString().slice(0, 300)) }
  finally { window.showCrash = crash0 }
  return out;
};

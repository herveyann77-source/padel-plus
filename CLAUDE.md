# Padel+ — carnet de règles (à lire en entier avant toute modification)

Appli web de Yann Hervé, juge-arbitre de padel (JAP2) et professeur de tennis/padel.
Il travaille **uniquement sur iPad** (pas d'ordinateur), en français, en débutant en informatique.
Réponses : en français, courtes, un geste à la fois, comme « à un enfant de 5 ans ».

## Règles absolues
1. **Toujours repartir de la version publiée sur GitHub** (ce dépôt, branche main), jamais d'une ancienne copie.
2. **Montrer d'abord une image** (capture réelle ou dessin) de tout changement d'affichage, attendre son accord, puis installer.
3. **Rien de payant.** Si quelque chose coûte de l'argent, donner le prix et y renoncer.
4. **Lésigny** (USC Lésigny) ne doit **jamais** apparaître côté joueurs (mails, pages joueurs, live, TV, annonces).
   Seule exception : la rubrique Indemnisation (fiche d'indemnité et bilan envoyés au club). Sinon : STOP rouge et lui demander.
5. **Vérifier que l'idée n'existe pas déjà** dans le code avant de la proposer (grep dans index.html et les pages joueurs).
6. Prénom **toujours à côté** du nom (jamais dessous). Nom en MAJUSCULES, prénom avec majuscule initiale.
7. Mails aux joueurs : **toujours en copie cachée (Cci)** + mention RGPD.
8. Appli épurée : regrouper le secondaire derrière « ⚡ Actions », proposer régulièrement des épurations franches.
9. Il veut des améliorations faites directement (pas besoin de redemander pour chaque petite correction),
   mais **ne jamais publier sans son feu vert** sur la version à publier.
10. **Bilan du tournoi TOUJOURS accessible depuis la fiche d'indemnité** (bouton « 📊 Bilan du tournoi », n°688, fonction indBil).
    Il l'envoie à chaque club avec sa fiche. Avant toute modif de l'Indemnisation, du menu ou de Communication, vérifier que ce chemin marche encore.

## Fichiers
- `index.html` : l'appli du juge-arbitre (≈1,2 Mo, tout-en-un). Version affichée : `Version 2 · n°XXX`.
- `sw.js` : service worker, cache `padelplus-XXX` (réseau d'abord). **Changer le numéro aux deux endroits à chaque version.**
- Pages joueurs (liées par Supabase) : `joueur.html` (« Mon tournoi » : confirmation, convocation, poule, live),
  `confirmer.html`, `score.html` (score saisi depuis la piste, validé si les 2 équipes concordent),
  `stats.html` (statistiques perso), `live.html`, `arena.html` (jeux/pronostics).
- `.nojekyll` : **ne pas supprimer** (évite les échecs de publication GitHub Pages).
- Les anciennes copies `index 2..5.html` ont été supprimées le 12/11 avec son accord (récupérables dans l'historique GitHub).
- Cloud : Supabase `https://nikfwvmrrytshvlrgqae.supabase.co`. Site : `https://herveyann77-source.github.io/padel-plus/`.

## Publier une version
1. Modifier, changer `n°XXX` dans index.html et sw.js.
2. Vérifier la syntaxe des scripts (`node --check` sur chaque bloc `<script>`, sauf le JSON des 255 questions).
3. Tester dans Chrome headless (Playwright, `/usr/bin/google-chrome`) : ouvrir index.html, cliquer « Préparer un tournoi »,
   puis `S.fmt="PT";S.n=24;S.p=4;S.q=2;S.nts=8;demo();save();inT=true;go('Équipes');sub='fiches';render()`, faire une capture.
3b. **OBLIGATOIRE avant chaque publication (demande de Yann, 4/12 : « j'en ai marre des bugs »)** : `python3 banc-essai/gestes.py "" 1` (≈5 min, 88 tournois,
   ~1 100 gestes de juge-arbitre : classement changé avant/après tirage, échanges, tirage annulé/refait, match lancé, tout joué) → doit finir par « PROBLÈMES 0 ».
   Si la modif touche poules/tableau/classement : aussi `python3 banc-essai/run.py file:///home/claude/padel-plus/index.html 250`.
   **3c. Banc « écran » (n°775)** : `python3 banc-essai/ecran.py` (≈3 min, serveur local sur le port 8765) → doit finir par « ÉCRAN PROBLÈMES 0 ». Un robot ouvre chaque page (tournoi + pages générales, 2 formules) et touche chaque bouton : erreur JavaScript, page qui ne répond plus, élément qui couvre tout l'écran. Il retrouve la panne de la liste des joueurs (n°772 : 110 problèmes).
   Toute nouveauté qui touche les données (tableau, poules, convocations, planning…) = ajouter son geste et sa vérification dans gestes.js (__verif).
4. Montrer la capture à Yann, attendre son accord, commit + push sur main.
5. Vérifier le ✓ vert de « pages build and deployment », puis que le site en ligne affiche le bon numéro.
6. Lui dire : fermer complètement Padel+ et la rouvrir.

## Décisions déjà prises (ne pas reproposer autrement)
- Cartes de match (décidé le 19/11, n°677, remplace le style « A2 ») : style « G » dans Padel+ et page joueurs :
  bande à gauche de la COULEUR DE LA POULE (n°689, demande de Yann ; tableau : bleu `#3b6fd8`), en-tête neutre `#f4f6fb`, titre marine ; ligne du vainqueur sur
  léger dégradé jaune (`#fff1c2` → blanc) ; sets gagnés dans une case marine `#26357a` avec chiffre jaune `#ffcf3f` ;
  perdant en gris ; « Q » gris clair ; une fois fini : pas de coupe grise chez le perdant (invisible mais touchable),
  pas de « Piste – ». Coupe du vainqueur = rond blanc, contour or. Vue TV (fond foncé) : garde la bande bleue.
  Yann ne veut pas de bandes foncées pleines (effet damier quand le gagnant change de ligne) ni de couleurs par match.
- Match en cours (n°689/692) : gros contour (5 px) de la couleur de la poule + toute la case teintée très clair de cette couleur
  (en-tête un peu plus foncé), pas de rouge. Validé par Yann. Match prêt (les 2 équipes arrivées,
  4 boutons verts) : il monte en haut à gauche ; ordre dans une poule (n°690) : 1) matchs TERMINÉS dans l'ordre où ils ont fini (en haut à gauche, à droite, 2e ligne…),
  2) match en cours, 3) matchs prêts, 4) les autres ; quand la poule est entièrement finie : ordre normal (fonctions mFin, mRdy).
- Balles neuves (n°694) : sur un match terminé, l'ICÔNE balle 🎾 (pas de texte) reste SEULEMENT si des balles neuves
  ont été données (verte, touchable : S.bal, togBal) ; sinon elle disparaît. Exception à la règle n°680 « plus de balle sur un match fini ».
- Page du tournoi : bouton « 👀 Invité » pour suivre résultats, poules (classement en direct) et tableau sans jouer.
- Fiches équipes : bande « Têtes de série » en haut (si plus de 4 TS : deux vagues, TS 1 à 4 / TS 5 à 8 par défaut,
  chacune avec son heure, glisser une fiche TS d'une vague à l'autre par appui long), trait de séparation, puis bande « Poules ».
- Tirage : TS1 en bas, TS2 en haut, TS3/TS4 tirées au sort ; TS5 et TS6 jamais dans la même moitié ; deux équipes d'une même
  poule ne se rencontrent qu'en finale ; exempts jamais affichés.
- « Matchs de classement » (pas « consolante ») ; pour éliminés en poule : seulement s'il le demande (Non par défaut).
- Cartes de match : coupe devant le vainqueur (toucher = saisie du score), identiques en poules et tableau.
  Match terminé (n°680) : plus de balle ni de flèche ↺ dans l'en-tête ; toucher le titre = fenêtre avec « Reset du match ».
- Page « Envoyer le score » (score.html, n°684) : le joueur touche son équipe, puis « Qui a gagné ? » (coupe), puis un score
  tout fait (9-0 … 9-8 ; 6-0 … 7-6 ; 4-0 … 5-4), comme dans Padel+. Matchs en plusieurs sets : clavier par set (inchangé).
- Noms trop longs (fiches équipes, page joueur, score) — n°786, 10/12, demande ferme de Yann : NOM et prénom TOUJOURS écrits en entier, jamais d’initiale ni de « … ». Le classement s’efface, le texte rapetisse (11 px mini), puis seulement si ça ne tient vraiment pas, le prénom continue à la ligne (seule exception à la règle 6).
- Mail de convocation : grand bloc bleu marine avec l'heure en très grand, récap (tournoi, lieu + adresse, formule, matchs),
  bouton vert « ✅ Je confirme mon inscription » → joueur.html?c=1 : le joueur touche son nom, la confirmation part seule,
  puis il voit « Comment venir » (Itinéraire, Google Maps, Waze), agenda, équipe, poule avec astérisque (poules indicatives),
  « Bon à savoir ». Pas de numéro de piste annoncé à l'avance (seulement « C'est à toi · Piste N » quand le match est lancé).
- Annonces de tournois : lien d'inscription du club (Mes clubs → « Lien d'inscription des joueurs », jamais pour Lésigny),
  pas de nombre de places (les inscriptions ne passent pas par l'appli). Canaux WhatsApp par catégorie (lien collé une fois).
- Planning tableau (n°700, ordre de Yann) : quarts dans l'ordre (Q1+Q2 ensemble = haut, puis Q3+Q4 = bas) ; un match attend
  seulement SES 2 matchs d'origine (fonction feed) ; à heure égale : quart restant > match de classement > demi-finale ;
  on enchaîne dès qu'une piste se libère.
- Planning : finale + matchs de places (3e, 5e, 7e…) tous à la même heure, après la fin de TOUTES les demies ;
  en P500, demi-finale et finale = créneau d'1 heure (pas 45 min + 1 h).
- Poules + tableau : les perdants d'un tour AVANT les quarts (1/8…) jouent UN SEUL match (perdant n°1 contre n°2,
  n°3 contre n°4…), puis fini (gagnants 9es, perdants 11es) ; perdants des quarts : classement complet (5e, 7e).
  Un match de classement attend seulement les 2 matchs d'où viennent ses perdants (n°700).
- Planning : déjà refait avec Yann (frise + grille), il en est plutôt content ; à revoir seulement à la marge.
  Grille (n°695) : colonne de gauche = heure du départ sur la 1re ligne, puis « suivi de » (jamais une heure commune
  à toute la ligne) ; chaque case garde son heure réelle (« commencé 10:04 ») ou prévue.
- En-tête du tournoi (n°699) : titre « P500 Messieurs » + club · date centré, sur la même ligne que Retour.
- Cloud (n°699) : « Conflit cloud » faux positif quand le réseau est faible (envoi arrivé, réponse perdue) → corrigé
  (SB.sent : rev + heure de l'envoi, vérifiés avant de crier au conflit). Ne jamais lui faire toucher « Récupérer » en tournoi.
- Barème des points (n°700) : toute la colonne du tournoi en jaune + « ⭐ ton tournoi ».
- Couleurs : bleu marine `#141c4a` / `#101d5a` et vert balle `#b6ef2a`. Logo « Le smash ».
- Il utilise Padel+ uniquement sur iPad (iPad Air 13").

## Idées du 12 novembre à mettre en place à partir du lundi 16/11 (dans cet ordre, image d'abord)
1. ✅ FAIT le 19/11 (n°679, page joueur, fonction placeCard) — **« Ta place dans le tournoi »** (page joueur + Padel+ Joueur) : cadre violet style B ; rang en très grand
   (« 10e sur 24 équipes inscrites »), pastille TS ou « Poule B · 2e de poule », liste de toutes les équipes
   (TS, trait, puis les autres), équipe du joueur surlignée en jaune avec « Toi », « toucher pour tout voir ».
   Dessin déjà validé dans le principe (ta-place.png), à installer après accord.
2. **Padel+ Joueur** — CAHIER DES CHARGES DE YANN : minimum de clics, maximum d'informations, ultra lisible,
   d'une simplicité déconcertante ; il laisse Claude libre d'utiliser tous ses outils (skills de design, Supabase,
   photos) : bon code couleur, animations « magiques » discrètes, quelque chose de vraiment génial. (voir plus bas) : mémorable, appli favorite, photos Unsplash, connexion licence + code.
3. ✅ TV FAIT le 19/11 (n°680, bandeau toutes les 70 s, tvQuizTick) — **Question du jour** : les 255 questions FFT dans Padel+ Joueur (et sur la Vue TV), réponse + source citée.
4. ✅ FAIT (clos le 19/11 avec Yann : ▲▼ n°673, question n°680, chiffre du tournoi déjà là ; panneau « Prochains matchs » retiré de la TV à sa demande, remplacé par les notifications ; vidéos d’ambiance abandonnées) — **Vue TV vivante** : Yann ne filmera JAMAIS de points → abandon du « point du jour » filmé (ne plus le proposer).
   Garder : flèches ▲▼ dans les classements de poule (n'existent que dans le Défi), bandeau « ❓ question d'arbitrage,
   réponse dans 8 s » (255 questions FFT), « le chiffre du tournoi » (existe déjà : défilé + page Stats). Panneau de droite à repenser : « Prochains matchs /
   C'est à vous · Piste N » et/ou courts clips d'ambiance gratuits (Pexels, domaine à autoriser). Maquette de départ :
   maquettes/vue-tv-vivante.png (sans la vidéo filmée).
4b. **« Ce qu'il te faut pour te qualifier »** (appli joueurs seulement, idée du 12/11) : avant le dernier match de
   poule, dire au joueur le score nécessaire (ex. « gagne 9-0 : qualifié ; 9-1 : éliminé »), calculé selon les
   règles de départage (points, diff. de sets, diff. de jeux, confrontation directe). EXISTE DÉJÀ dans joueur.html (fonction qualCard).
5. **Photos et vidéos gratuites** partout où ça embellit (Padel+, Padel+ Joueur, Padel+ Club), jamais payant.
7. **Lien Moja / inscriptions des clubs (idée du 12/11)** : rêve = quand un joueur s'inscrit sur le lien du club,
   l'inscription arrive aussi dans Padel+ sans aucune manipulation en plus pour le joueur ; et un lien avec Moja.
   À étudier : quel site d'inscription utilise chaque club (Coquelicot, Aldea, Carré Padel, Ozoir), possibilités
   d'export/notification par mail ; Moja = bouton magique toujours en attente de l'accord du comité.
6. **Padel+ Club** (propriétaires) : plus tard, relié au même Supabase.
- Le connecteur **Supabase** est branché depuis le 12/11 (projet Padel-plus, nikfwvmrrytshvlrgqae) :
  travailler directement dedans (lire librement ; avant toute modification, expliquer à Yann).

## En attente / à venir
- **Padel+ Joueur** (TRÈS IMPORTANT : mémorable, si facile d'accès qu'elle devient l'appli favorite des joueurs) : appli des joueurs (une icône sur l'écran d'accueil, entrée perso licence + code à 4 chiffres choisi
  la 1re fois, mail de bienvenue avec mode d'emploi). Accueil : 4 grandes tuiles avec vraies photos (Unsplash, licence gratuite)
  façon cartes « Aujourd'hui » de l'App Store : Moi, Mon prochain tournoi, Calendrier Padel+, Mes statistiques
  + bandeau « EN DIRECT » le jour J. Défi et Jeux mis de côté. Idées : photo de profil (comme WhatsApp), barème de points
  du tournoi, tutos tactiques/exercices, question du jour (255 questions FFT, citer la source).
- ✅ Notifications ACTIVÉES le 19/11 (n°686) : « 🎾 C'est à toi ! » part aux 4 joueurs quand Yann touche ▶ Lancer
  (texte modifiable dans Paramètres › Padel+ Joueur). Depuis n°691 : numéro de piste AJOUTÉ par défaut
  (Yann choisit la piste en lançant) → « Rends-toi sur la piste 3. » ; il peut remettre Non. Rappel la veille à 18h avec l'heure de CONVOCATION (jamais l'heure d'un match).
  Le joueur active dans Padel+ Joueur › Moi › « 🔔 Me prévenir » (iPhone : ajouter d'abord à l'écran d'accueil).
  Supabase : padel_push, padel_push_cfg (privée), padel_push_sub, fonction padel-push, cron 'padel-veille'.
- ⛔ RÈGLE ABSOLUE (n°787, 11/12, Yann très en colère) : AUCUNE heure de match côté joueurs, JAMAIS (ni avant ni le jour J) : seulement l'heure de CONVOCATION. liveData envoie h:"" + o (ordre du planning, jamais affiché) ; joueur.html, moi.html, live.html effacent toujours x.h. Jour J dans « Mon tournoi » : « AUJOURD'HUI · TA CONVOCATION / Convocation 18h00 » (plus de « Ton prochain match »), sauf match lancé (C'est à toi · Piste N). Sous la poule : « ⚠️ La poule peut être modifiée à tout moment par le juge-arbitre. » (même phrase dans le mail).
- En attente de lui : bouton magique Moja (réponse du comité), inscriptions en ligne, appli App Store.

## Ajouts du 23-24/11 (n°702-703)
- n°702 : ouverture rapide (sw.js : si le réseau ne répond pas en 3 s, la copie locale s'ouvre) ; Tournois : un seul bouton « Tout déplier / Tout plier » ;
  barème des points en un seul exemplaire ; Règlement FFT aligné sur le guide 2027 (chapitre III, juillet 2026) : P3000 = 8 semaines, plus aucune mention « guide 2026 ».
- n°703 : 🎙️ **Dicter** (bouton à côté de ⚡ Actions dans Poules et Tableau, fonctions dictGo/dictUnderstand/dictOk) : simple CHOIX, la saisie habituelle reste ;
  rien n'est enregistré sans ✓ ; si plusieurs matchs possibles, le match « en cours » est préféré, sinon il propose la liste.
- n°703 : **matchs en plusieurs sets** (décision de Yann) : chaque set pareil, « qui a gagné le set ? » puis le score, sets les uns sous les autres
  (bigSetsHtml, bigSW, bigSS) ; super tie-break / 3e set seulement à 1 set partout ; enregistrement automatique dès que le match est gagné.
  La coupe pré-choisit le vainqueur de chaque set (modifiable). Les formats en 1 set ne changent pas.
- n°703 : vidéos d'aide joueurs dans `aide/` (confirmer-inscription.mp4, 19 s), bouton « 🎬 Comment faire ? » dans joueur.html (vidOpen) et lien dans le mail d'annonce Padel+ Joueur.
  À faire ensuite (même style) : « Envoyer mon score », « Suivre le tournoi en direct ».
- n°703 : correction du classement final : une équipe battue seule au 1er tour du tableau (ex. une seule 1/8) n'avait pas de place → place suivante.
- **Banc d'essai** : `banc-essai/` (banc.js injecté dans index.html + run.py Playwright) joue ~1 430 formules × 2 (favoris / hasard) et vérifie
  poules, classement final, onglets. À lancer avant les grosses modifications. Reste connu (à voir avec Yann) : dans quelques formules rares
  (q=2 avec des poules impaires), deux équipes d'une même poule peuvent se croiser avant la finale.
- n°704 : **Paiement rapide** — toucher le « prix ✎ » d'un joueur ouvre une fenêtre (15 à 50 €, Offert, autre montant ; fonctions qpPm/qpSetPr) ;
  prix manuel en jaune (p.prm), jamais écrasé par le tarif automatique Lésigny ; revenir à « À payer » efface le prix manuel.
- n°705 : **Bilan (Indemnisation)** — sous le bilan : seulement « 📨 Bilan + fiche : un seul mail » + « ⚡ Actions » (Voir le mail, Imprimer/PDF, Envoyer le bilan seul, Copier le bilan ; variable BACT).
- n°706 : **Vue TV « télé sport »** (accord de Yann le 24/11, « en pire des cas je demanderai d'en enlever un ») : volet vert PADEL+ entre deux pages (tvWipe, seulement quand la page change, pas les sous-pages) ;
  flash victoire plein écran 5,6 s à chaque score validé (tvFxCheck/tvFxNext : coupe, vainqueurs, score qui se compte, balle) puis retour sur la poule du match ;
  classement vivant (tvFlip : les lignes glissent, points qui montent, ligne qui monte en vert) ; « C'EST LA FINALE » quand la finale est lancée (▶) ;
  « CHAMPIONS » + confettis quand la finale est saisie. Pas de flash pour un WO ni quand plus de 3 résultats arrivent d'un coup (synchro).
- n°707 : **🎬 Le film du tournoi** (Classement final, à côté de « Partager l’image ») : vidéo 9:16 fabriquée dans l'iPad (canvas + MediaRecorder, mp4 sur iPad),
  20-30 s : logo, catégorie/club/date, chiffres, CLASSEMENT COMPLET (défile du dernier au 1er, demandé par Yann), podium + champions + confettis, « Merci à tous » + prochain tournoi
  de la même catégorie (pris dans les tournois à venir, jamais Lésigny). Le lien d'inscription du club (insL) part dans le MESSAGE du partage (+ bouton Copier le message). Fonctions filmMake/filmDraw/filmData.
- n°708 : **Tirage au sort — choix de l'animation** (« Faire le tirage » et « Refaire » ouvrent drawPick) : « 🎾 Le tableau » (l'ancienne, drawShow, gardée) ou
  « 🎱 Les boules » (bdrShow : scène dorée, bocal en verre, boules nacrées ; TS1/TS2 placées d'office, TS3+ : la boule dit HAUT/BAS, qualifiés : la boule s'ouvre et
  l'équipe file à sa place ; exempts jamais affichés ; ⏭ Passer, 🔊). Le dernier choix est retenu (JA.dstyle). Le tirage lui-même (doDraw) ne change pas.
- n°709 (préparé le 25/11) : **Envoyer le score (score.html) refait avec Yann** : toute la poule dans l'ordre (court_get renvoie `pl`, fonction pscPool), le joueur touche le match qui vient
  d'avoir lieu, puis « Qui a gagné ? » (les 2 équipes en haut) + UN SEUL tableau de scores dessous, puis Envoyer ; retour à la liste, scores entrés restent affichés (⏳ envoyé).
  **Plus de question « ton équipe » ni de double validation** (décision de Yann) : le premier score envoyé est appliqué tout de suite, il corrige si besoin. Yann ne colle PAS de QR code
  sur les pistes : on passe par « Mon tournoi » › « 🎾 Envoyer le score ». Vidéos d'aide `aide/envoyer-score.mp4` (28 s) et `aide/suivre-en-direct.mp4` (25 s, pour les INVITÉS :
  lien du direct + « 👀 Invité » ; jamais de passage par le bouton « Je confirme mon inscription » dans une vidéo de score). Lien de la vidéo score ajouté à chaque convocation (cfVid),
  lien de la vidéo invités ajouté au message « Partager le direct » (joueur.html shareLive). Fenêtre « Clôturer » : étape 5 facultative « 🎬 Le film du tournoi » (S.filmAt).
- n°709 **ménage validé par Yann** : A) plus de barre « x/y matchs joués » ni de texte « N matchs à jouer » en haut des pages (reste le bouton « Voir les pistes ») ;
  B) bouton Annuler du menu discret (contour fin) ; C) classement provisoire : une ligne « ⏳ Encore en course au tableau (N équipes) » puis les équipes sur une ligne, sans texte répété ;
  D) pas de barre du tournoi (Préparer, Convoquer…) sur Paramètres, Plus et Formule.
- n°710 : **faux « conflit cloud »** (Yann quitte Padel+ pendant un envoi → réponse perdue) : chaque appareil a un numéro DEVID (localStorage pp_dev) envoyé dans les données ;
  si la version du cloud porte le DEVID de cet appareil, sbPush et sbCheck l'acceptent sans alerte. Rappel : ne jamais lui faire toucher « Récupérer » ; en cas de doute, vérifier dans Supabase (padel_sync) puis « Écraser le cloud ».
- n°711 : **Indemnités en 3 états** (page « Indemnisation · tous les tournois », indList/indRows) : 🔴 « ✉️ À envoyer » (fiche pas envoyée ; bouton indSend ouvre la fiche du tournoi, lien « déjà envoyée ? » = indOK),
  🟠 « En attente » (fiche envoyée : o.ind.sent / o.ind.sf / JA.indOK ; « 📨 Fiche envoyée le … »), 🟢 « Reçu ». Totaux du haut : Reçu / Envoyé · en attente / À envoyer ; clubs et mois séparent les deux montants.
  Tournois d'avant le 9/11 comptés comme envoyés.
- n°712 (27/11, en plein tournoi) : **rond de présence des fiches équipes** — sur l'iPad, toucher le petit rond ouvrait la fiche des 2 joueurs au lieu de passer « arrivé ».
  La fiche appelle maintenant fcTap(event,i) : si le toucher est sur la ligne d'un joueur et à moins de 18 px à droite du rond, c'est le rond qui agit (cyP), sinon la fiche s'ouvre.
  Zone touchable du rond agrandie (::after, 12 px autour), sans changement visible.
- n°713 (27/11) : **balle des balles neuves bien centrée** — l'emoji 🎾 était décalé dans son rond sur iPad (Safari). La classe `.ball` (unique, utilisée partout) affiche
  maintenant une balle dessinée en SVG (fond CSS, 20 px, centrée), l'emoji reste dans le bouton mais invisible (font-size 0).
- n°714 (28/11, accord de Yann « Tout ») : rond de présence des fiches équipes plus gros (25 px au lieu de 18, zone touchable +10 px) ;
  Tableau : « 🎙️ Dicter » et « ⚡ Actions » sur la même ligne que « Tableau principal / Matchs de classement » (actBar dans tbar ; s'il n'y a qu'un bloc, actBar seul en haut),
  titre « Tableau final » en double retiré (carte .tbmain sans h3). Audit des emojis dans des ronds : seule la balle était décalée (corrigée n°713), la coupe .fxcup est centrée.
- n°715 (29/11) : bouton de sauvegarde (sbBadge) : si la dernière sauvegarde cloud n'est pas du jour, le jour s'affiche (« ✓ Sauvegardé ☁ sam. 10:11 ») — Yann croyait que 10:11 = le jour même.
  Rappel : padel_public (direct) se met à jour à l'ouverture de l'appli même sans modification ; un padel_sync ancien n'est donc pas forcément un souci.
- n°716 (29/11, demande de Yann) : **P500 → demi-finales et finale en B2 par défaut** (2 sets à 6 jeux, point décisif, super tie-break), fonction p5Auto appelée dans render :
  une seule fois par tournoi (S.rfP5), seulement si S.cat=="P500", si SF/F pas déjà réglés et si aucun score de tableau n'existe. Ensuite Yann change à la main s'il veut (jamais écrasé).
- n°717-719 (30/11-1/12) : la pastille verte du menu qui glissait (pp-pill) se décalait sur iPad (menu qui défile, souris) → SUPPRIMÉE au n°719 : le bouton choisi est coloré directement (#tabs button.on). Ne pas la remettre.
- n°718 : réseau faible → cadre ORANGE « 📶 Pas de réseau en ce moment » (SBNET, sbNet), badge « Pas de réseau · gardé sur l'iPad », envoi coupé au bout de 40 s, nouvel essai toutes les 30 s.
- n°720 (1/12, accord de Yann) : formules proposées : au moins floor(n/2) équipes au tableau (17 paires → « 3 poules de 4 + 5 TS, 1 qualifié » conseillée) ;
  tirage : les qualifiés face à un exempt sont aussi tirés (drawPlan, groupe « B ») + recherche par échanges → 63 formules à risque « même poule avant la finale » → 13 (impossibles à éviter, signalées en orange) ;
  **sauvegarde légère** : seules les parties modifiées (S, ARCH, DB, JA, empreintes SB.sh) partent via la fonction Supabase `padel_sync_merge` (supabase/sync-merge.sql, installée le 1/12 avec son accord) ; repli automatique sur l'envoi complet.
- n°721 (1/12, ménage validé « Tout ») : Paramètres : « Synchronisation entre appareils » et « Changer d'appareil » dans la carte « Mes sauvegardes » ;
  Tableau : « Réglages du tableau » dans ⚡ Actions (carte affichée seulement si OP.tbs) ; phrases en double retirées ; plus de bouton « Ouvrir les réglages › » (nxStep).
- n°722 (1/12, choix D de Yann) : **survol à la souris** des lignes (À faire, tournois, Indemnisation, tableaux) : fond bleu ciel rgba(47,91,255,.13) + trait bleu marine 5 px à gauche (var --hvb), à la place du vert fluo pâle (« kaki »). Bleu/gris trop légers refusés : il faut que ça se voie.
- n°723 (1/12, accord de Yann) : **survol du menu** identique partout (Accueil/Tournois/Communication, Paramètres ET les boutons rangés dans « Plus ») : fond blanc rgba(255,255,255,.20) + fin contour blanc ; avant, les boutons de « Plus » étaient en vert pâle. Le bouton choisi reste vert balle.
- n°724 (1/12, Yann a choisi la « version Design » après l'avoir comparée côte à côte, « OK, publie ») : **couche Design** ajoutée en fin d'index.html
  (`<style id="dz-design">` + GSAP 3.15.1 + script « couche Design », qui enveloppe render() sans toucher aux données) :
  police Manrope (intégrée), chiffres alignés, ombres douces, cartes qui se soulèvent au survol, boutons qui s'enfoncent, entrée de page en fondu (GSAP),
  pastille qui glisse sous les onglets Poule A/B/C (PAS dans le menu : la pastille du menu reste fixe, cf. n°719), score qui apparaît avec rebond + étincelles,
  fenêtres qui s'ouvrent en douceur, tableau de poule sur fond blanc (couleur de poule en en-tête et bande gauche). Menu : le bouton choisi est une pastille
  blanche translucide avec icône vert balle (remplace le vert balle plein du n°723). Animations coupées si « réduire les animations ».
  **Formule** : ordre Format · Pistes / Équipes · Têtes de série / Poules · Qualifiés / Réglages avancés / « matchs de classement ? » tout en bas.
  Sources de la couche (non publiées) : outils taste-skill, impeccable, React Bits (ClickSpark, CountUp), gsap-skills, transitions.dev, Playwright CLI, designlang.
  Prochaine étape validée par Yann : **grand ménage du code** (designlang : ~1 400 !important, ~75 % de CSS inutilisé, ~9 000 déclarations en double), par petites étapes + banc d'essai, sans changement visible.

## Ajouts du 2/12 (n°725-729)
- n°725-727 : **nouveau logo 23A** (balle en trait fin dégradé vert #c8f03c → turquoise #22d3b6, traits de vitesse, PADEL+ en Unbounded, fond #0b1030), choisi parmi 36 propositions. Icône iPad = logo entier, fichiers `logo23-180/192/512/maskable.png` (nouveau nom pour forcer l'iPad à recharger).
- ⚠ Ne JAMAIS faire supprimer l'icône à Yann (ça efface les données de l'iPad ; le 2/12 il a fallu tout récupérer du cloud, version 1823).
- n°728 : clé publique du cloud pré-remplie (SBKEY0) → pour se reconnecter, seulement email + mot de passe.
- n°729 : couleurs accordées au logo (bloc `<style id="logo23">` en fin de page) : menu bleu nuit, repère turquoise sur l'onglet choisi, gros boutons et vainqueurs en vert → turquoise.
- Vidéos d'aide joueurs « Envoyer mon score » et « Suivre le tournoi en direct » : FAITES (aide/, n°724).

## Ajouts du 3/12 (n°730)
- n°730 (accord de Yann, « formule 2 ») : Règlement FFT › **« La charte complète, catégorie par catégorie »** (fonction fkUI, variable FKC, juste sous « en un coup d'œil ») :
  on touche P25…P500, seule la fiche de la catégorie s'affiche (qui peut jouer, formule et matchs, balles, organisation, administratif). Limites et prix repris des réglages (lim, homoE).
  Réponses du guide 2027 retenues : JAP1 suffit du P25 au P100 (chapitre I), JAP2 dès le P250 ; P25 = 1 jour, P50 et + = 3 jours ; tableau final obligatoire (M et Mx, ≥ 1/2) au P250 seulement ; P100 = 1 piste min.
- n°731 (accord de Yann) : l'ancien tableau « Les catégories en un coup d'œil » (fichUI) est RETIRÉ de Règlement FFT : la charte par catégorie (fkUI) le remplace (il ne veut pas de doublon). fichUI reste dans le code, non affichée.
- n°732 (accord de Yann) : « Le détail par thème » RETIRÉ (wcUI, homUI, delUI, minUI plus affichées) ; dans la charte (fkUI) : encadré « 💡 Bon à savoir » (rétrogradation, WC P1000, WC forfait avant tirage, délais P1000+, jeunes gratuits) + « ✎ Modifier les limites de classement » (limUI). Règlement FFT = 4 rubriques.
- n°733 (accord de Yann) : « Petit lexique de l'application » RETIRÉ de la page Plus (lexHtml reste dans le code, non affiché).
- n°734 (accord de Yann) : « Nouveau tournoi » › La formule : case « Têtes de série » (Au choix/Aucune/1-8, NW.ts, filtre nwCands) ; Vue TV en verre (style tv-verre : fond qui bouge lentement, cadres transparents, passage en verre tvglass à la place du volet vert) ; Planning : ancien planning gardé + petit bandeau d'une ligne des pistes (liveStrip, couleur de poule, ▶ Lancer si libre) — Yann a REFUSÉ les grandes cartes « Pistes en direct » (liveCourts) dans Planning ; petite barre des pistes en bas des pages du tournoi (#nvbar, sauf Planning et TV) ; Poules : matchs compacts (2 joueurs sur une ligne, style v735). Yann garde l'habillage actuel de l'appli (le fond clair en verre a été essayé et non retenu, sauf pour la Vue TV). Version d'essai séparée publiée comme artefact (aucune donnée réelle).
- n°735 (accord de Yann) : Tableau › bouton « ▦ Tout le tableau » (par défaut, TBALL, pp_tball) = tableau final REPRIS DE LA VERSION D'ESSAI (style tbm-*, v735b) : colonnes (3 tours à la fois, suit l'avancée), cartes : en-tête gris-bleu #dfe5f2 « 1/4 n°1 » + Terminé / ● En cours · N min / ▶ Lancer / À venir ; vainqueur coupe rond blanc contour or + fond jaune pâle + score case marine chiffre jaune ; perdant gris sans coupe ; match pas joué : coupe grise pointillés (cupOpen = saisie du score) ; NOM · NOM + badge TS foncé ; en cours contour bleu 5 px ; finale contour or. Les onglets 1/8, Quart… gardent l'ancien affichage. Trait vert à gauche des vainqueurs SUPPRIMÉ partout (.fx-r.win::before). Classement de poule : 2 joueurs sur une ligne. Yann veut faire évoluer ce tableau petit à petit avec lui.
- n°736 (accord de Yann) : Poules : phrases « Premiers matchs » et « Autres matchs · tu choisis l'ordre » RETIRÉES ; en-têtes des cartes de match de poule (MATCH 1…) dans la même couleur que le tableau final : #dfe5f2 + trait #d3dbec (style v736, sauf match en cours).
- n°737 (accord de Yann) : grand ménage étape 1, sans changement visible : fonctions mortes retirées (fichUI, wcUI, homUI, delUI, minUI, liveCourts ancienne + surcharge ; ~13 000 caractères). Banc d'essai du 3/12 : 2 966 tournois, 2 919 OK ; 47 « erreurs » toutes en formule Poules seulement (fmt P, mode favoris : le 1er au classement final n'est pas le n°1 car départage entre premiers de poule) = attente du banc, pas une panne ; 12 alertes connues « même poule avant la finale ». Outil de coupe sûr : /home/claude/bench/cut.js (acorn, découpe par nom de déclaration). Yann garde les 2 affichages du tableau (Tout le tableau + tour par tour).
- n°738 (4/12, demande de Yann) : Poules : les 2 joueurs d'une équipe de nouveau L'UN SOUS L'AUTRE (classement de poule et cartes de match), règles « sur une ligne » des n°734-735 retirées. Idée « Enchaîner / piste libérée, match proposé » REFUSÉE par Yann (ne pas la reproposer) : il lance selon l'ordre d'arrivée et les résultats.
- n°739 (4/12, accord de Yann) : **fiche joueur** = seulement le joueur : nom + « Senior · 25 ans » ; 2 lignes serrées (téléphone · email / licence · classement · club · naissance) ; boutons SMS · SMS à l'équipe · WhatsApp · Email sur une ligne (« Appeler » RETIRÉ) ; plus de Inscrit/Convoqué/Confirmé/Arrivé ni de ligne Convocation ni « Équipe 17 · Poule A · partenaire » en haut ; « 💶 Paiement » dépliable (ouvert si pas payé) ; « 🎾 Pour ce tournoi » dépliable fermé (partenaire, statut, remarque). Style v739.
- n°740 (4/12, « Publie, tu fais tout ») : **nouveau logo C3** = l'ENSEMBLE « PADEL » (Unbounded 800, penché) + le « + » qui est une PISTE vue en perspective (filet + ligne centrale vert balle #c8f03c, contour turquoise clair #5fe8d0, sol turquoise très transparent, sans halo). Choisi après une longue recherche « logo à secret » (le + caché = filet + ligne centrale d'une piste). Sur fond blanc : version tout bleu nuit (logo24-wm-blanc.png, impressions) ou logo dans son cadre bleu nuit. JAMAIS de sol bleu plein + croix jaune (= drapeau suédois, refusé). Fichiers : logo24-180/192/512/maskable.png, logo24-wm.png, logo24-wm-blanc.png ; icon-192/512/maskable + apple-touch-icon (pages joueurs) remplacés. Dans index.html : menu = logo large (data URI), PPLOGO() = icône carrée (PPICO), Vue TV = logo large (PPWM), en-tête d'impression = version blanche (PPWMB). Style logo24.
- n°741 (4/12, accord de Yann) : logo du menu détaché (choix B) : plus d'espace avant Accueil, léger relief + trait dégradé vert→turquoise dessous (style v741b ; cadres refusés car ils ressemblent à des boutons). « Tout le tableau » : TRAITS DE L'ARBRE (svg .tblines, tbLines, bleu foncé si match fini, gris sinon) SEULEMENT si le tableau commence en quarts (R≤3, data-rr). Tableau commençant en 1/8 ou avant : affichage inchangé, Yann expliquera comment il veut faire (il ne fera jamais de 1/8 dans ce format).
- n°742 (4/12, accord de Yann) : « sur la page du tableau on ne doit voir que le tableau » : barre des pistes en bas (#nvbar) SUPPRIMÉE partout (display none) ; Planning (liveStrip) : un match « en cours » depuis plus de 5 h affiche « en cours » au lieu de « 34637 min » ; traits de l'arbre recalculés avec offsetLeft/offsetTop (insensibles aux animations d'entrée) ; menu volant du bas (#qdock) se cache quand on descend, revient quand on remonte (v742b).
- n°743 (4/12, accord de Yann « installe-le partout ») : **logo définitif M2** = traits de vitesse turquoise avant le P + PADEL blanc penché + « + » piste (contour turquoise #22d3b6 plus marqué, filet et ligne centrale BLANCS — plus de + vert : effet drapeau suédois) + trait fin turquoise sous le mot qui s'efface aux bouts. Version blanche (impressions) tout en bleu nuit. Icônes logo25-180/192/512/maskable (nouveau nom pour l'iPad), icon-*/apple-touch-icon (pages joueurs) remplacés ; trait séparateur du menu (v741b) retiré car le logo a son propre trait (v743).

## Ajouts du 4/12 après-midi (n°744-748) — tableau à vagues (Tableau final direct, entrée échelonnée)
- n°744 : Joueurs › Fiches rangées par « Tour N » (colonnes, n° x à y), heure de convocation par tour à fixer par Yann (S.cvp.w0…, jamais d'heure par défaut) ; Communication : un bouton de convocation par « Tour N ».
- n°745 : lenteur corrigée (wvAuto gardait sa réponse APRÈS le gros calcul ; wvOf mis en cache).
- n°746-747 : avant le tirage, les cases vides sont connues (slots -1 → -1) → 4 matchs par tour ; libellés « Tour 1, Tour 2… » (PAS « vague » : décision de Yann) ; badges TS seulement pour les vraies TS, les autres « n°14 » ;
  « Vainqueur T1 n°2 » / « Entre au tour 2 » (wvPrev) ; Vue TV : seulement les vrais matchs ; traits de l'arbre (data-wv) ; cases espacées (gap 34 px).
  Matchs de classement : onglets distincts « Perdants tour 1 · 21e à 24e », … « Perdants des quarts », « Perdants des demies » (wvGrp, barre .wvbar) ; perdants regroupés sans cases vides (perdant n°1 contre n°2…).
- n°748 : tirage conforme au guide FFT 2027 ch. I : TS1 en bas, TS2 en haut (placées, jamais tirées), puis chapeaux 3-4, 5-8, 9-12, 13-16, 17-24 (wvLay).
- n°749 : liste des tournois : repère devant chaque tournoi H bleu (Messieurs) / F rose (Dames) / MX violet (Mixte) (genBdg, style v749).
- n°750 : Vue TV, tableau à vagues : 3 tours à la fois en grand (tour en cours + 2 suivants), glisse d'un cran dès qu'un tour est fini (tvBracket : r0, NW, fsW).
- n°751 : tirage du tableau à vagues réellement appliqué (S.bo contenait des -1 → il était ignoré, le tableau restait dans l'ordre de départ).
- n°752 : PHILOSOPHIE DE YANN (tous ses tableaux à vagues) : les éliminés jouent leurs matchs de classement le plus vite possible pour rentrer chez eux ; jamais plus de 2 matchs d'attente entre deux matchs d'une équipe.
  Planning : orga « 🏠 Éliminés d'abord » (défaut, S.porg) / « 🏆 Tableau d'abord » ; à heure égale, équipes qui attendent depuis le plus longtemps d'abord (FIFO), puis classement ;
  matchs de places ≥ 9e n'attendent plus la finale ; perdants d'un tour (blocs …W r) attendent seulement leurs 2 matchs d'origine. Vérifié : 24 équipes / 5 tours / 5 pistes → attente max 1,3 match, fin 17h.
- n°753 : « ⭐ Mes formules » dans Nouveau tournoi (étape La formule, filtrées par nombre d'équipes) : formules de Yann prêtes (FML0 : 24 en 5 tours + 4 TS éliminés d'abord, 24 = 4×4 + 8 TS, 18 = 5×3 + 3 TS, 17 = 3×4 + 5 TS, 16 = 4×3 + 4 TS, 10, 9) + celles qu'il garde (bouton « ⭐ Garder » à côté de « ✏️ Modifier » dans Réglages, JA.fmls).
- n°755 (4/12, bug signalé par Yann) : tableau à vagues : si le classement des équipes change APRÈS le tirage, le tableau suit tout seul (wvFix : chaque équipe revient dans le bon tour/chapeau, les autres gardent leur place tirée ; S.bsd = classement au moment du tirage). Figé dès qu'un match du tableau est lancé ou joué (brStarted).
- n°756 (4/12, après la demande de Yann « plus de bugs ») : **banc « gestes du juge-arbitre »** (banc-essai/gestes.js + gestes.py, fonction __verif = 7 contrôles de cohérence : numéros = classement, chaque équipe une fois au tableau, pas 2 fois au même tour, vainqueur au tour suivant, tour d'entrée = convocation, chapeaux, classement final, onglets).
  Il a trouvé 2 bugs, corrigés : (1) tailles de tours avec exempt (ex. 12 équipes en 3 tours = [1,7,4] : l'équipe convoquée au tour 1 n'y jouait pas) → wvOK (pas d'exempt, au moins 2 équipes au tour 1), aussi pour les nombres choisis à la main ; (2) nombre IMPAIR de perdants d'un tour (ex. 13 équipes) → matchs de classement jamais jouables, le tournoi ne finissait pas → cases vides ajoutées.
  Échange manuel de deux équipes de tours différents REFUSÉ (message : change son classement, tableau et convocation suivent).
- n°757 (4/12, accord de Yann) : **LE GARDIEN** (gardeCheck/gardeB, juste sous sbBanner) : cadre rouge en haut des pages du tournoi SEULEMENT s'il y a un souci (équipe en double/absente dans poules ou tableau, match contre soi-même, vainqueur pas passé, tour d'entrée ≠ convocation [bouton Corriger = gardeFix], une équipe dans 2 matchs en cours, 2 matchs en cours sur la même piste, classement final faux) ; « C'est voulu » = S.gdIgn (cache ce souci-là). Le banc gestes.js vérifie aussi que le gardien ne donne ni fausse alerte ni oubli.
  **Convocations : destinataires joueur par joueur** (cvxList : une case par joueur, X.off["i:a"] ; « + Ajouter un joueur » = cvxAddP) — demandé par Yann (« un email individuel par joueur, pas par équipe »).
- n°758 (5/12, accord de Yann) : **forfait à l'avance** : ffAuto() (appelé dans render) pose tout seul le WO dès que l'adversaire d'une équipe forfait (t.ff) est connu, y compris en consolante ; fenêtre Forfait : bouton « Forfait sans remplaçant : WO » même avant tout résultat si le tableau est tiré (retirer l'équipe = petit lien). Banc gestes.js : geste « forfait à l'avance » + vérification.
- n°759 (5/12, accord de Yann « Publie ») : **ménage page Tableau** : tableau à vagues : les 7 boutons « Perdants tour N… » remplacés par UN bouton « 🏅 Matchs de classement ▾ » (menu, même style clsel que les autres formules), Dicter + Actions sur la même ligne ; « Tournois du même jour » : plus de grand cadre, petite pastille « ⇄ Dames » dans la barre des étapes (dayChips, style .dychip) ; le grand cadre (dayBar) reste seulement sur Équipes/Paramètres/Plus/Formule (pas de barre des étapes). Idée « barre des étapes plus fine » abandonnée (déjà sur une ligne).

## Ajouts du 5/12 soir (n°761-762)
- n°761 (accord de Yann « Publie ») : tableau à vagues, fenêtre « Tableau final » (arbre .wvtree) : TRAIT DROIT d'un tour au suivant quand l'autre côté est un entrant (case vide .mbye masquée, plus de fourche ni de colonnes en escalier) ; fourches seulement quarts → demies → finale (style dans le bloc des règles .wvtree).
- n°762 (accord de Yann « Publie ») : **⚫ LISTE NOIRE** (cachée : petits mots gris « liste noire » tout en bas de Paramètres, lnOpen). Données JA.ln (synchro cloud), retraits gardés dans JA.lnNo (pas réajoutés).
  Remplie toute seule : équipe forfait (t.ff) déclarée AVANT le jour du tournoi (lnScanAll au 1er rendu : S + tous les ARCH ; aussi après forfWO). Ajout à la main : bouton « ⚫ Mettre cette équipe en liste noire » dans la fenêtre Forfait.
  Rappel : si un joueur de la liste (licence ou NOM+Prénom) est inscrit à un AUTRE tournoi → fenêtre « Tu valides leur inscription ? » : Oui (t.lnOk) / Non (équipe annulée, t.ann) / plus tard ; + alerte « ! » sur la fiche tant que pas validé. Code : script « n°762 » en fin d'index.html (enveloppe render, alerts, ffPaint, forfWO).
  Premières entrées : BOULAY/MENAGER, ANIME/LACROIX, HASSLI/MATHIEU (forfaits la veille du P500 Messieurs Carré Padel du 6/12).
- n°763 (5/12 soir, accord de Yann « Publie ») : **WO d'avance** : équipe forfait (t.ff) dont l'adversaire n'est pas connu → « WO » affiché tout de suite (ffSide ; tours, Tout le tableau, arbre, Vue TV, planning) et elle part déjà en matchs de classement (tree/tree1 : l = équipe forfait) ; le vrai WO est posé par ffAuto dès que l'adversaire arrive.
  **Arbre complet (fenêtre Tableau final)** : cases épurées (noms 17 px), taille calée sur la hauteur, défilement lent gauche ↔ droite (tbAuto, TBA ; un doigt = pause 10 s).
  **Inverser deux équipes depuis « Tout le tableau »** (⇄ tbsw, tbSwap) : seulement deux équipes qui n'ont rien joué/lancé (tbBusy), même tour, SANS effacer les autres scores (contrairement à setSlot/clrM).
  **Planning** : bouton « ▶ Lancer » sur chaque match prêt (plGo → launchPick, piste au choix).

## Ajouts du 6/12 (n°764-765, P500 Dames/Messieurs Carré Padel)
- n°764 : menu « ⚡ Actions » du Tableau : « Voir l'arbre complet » n'était plus touchable (la barre .pst a isolation:isolate → le titre « Finale » des colonnes passait devant) → `.pst:has(.jmenu,.jmov){z-index:90}`.
  Arbre complet : défile SEULEMENT si l'arbre entier serait illisible (tbFit : scr = kf<.6 && kh>kf*1.15) ; sinon il tient sur l'écran (ex. 8 équipes).
- n°765 : **WO dans le planning** (demande de Yann) : un match WO (plWO : m.wo sans score ni lancement, ffSide, ou équipe t.ff) = petit créneau de 15 min, cadre rouge pointillé « WO · pas de match » (frise .plbx.plwo, grille .plc.plwo) ; Yann verra plus tard comment gérer ce temps.
  **Joueurs arrivés dans « Tout le tableau »** : 2 petits points par équipe (tbm-ars, vert = p.ar) avant le match ; les 4 arrivés → carte .tbm.rdy (cadre vert, bouton « ✓ Prêts · ▶ Lancer »).
  **Arbre qui défile** : bouton « ⏸ Pause / ▶ Défiler » (#tbpz, tbPause, TBA.off, localStorage pp_tbauto), visible seulement quand ça défile.
  **Cloud** : coupure du 6/12 à 15h13 = réponse de renouvellement perdue puis vieille clé renvoyée trop tard (« refresh_token_already_used / Possible abuse attempt » → session révoquée). sbToken : jusqu'à 4 essais immédiats (4-6 s chacun) avec la MÊME clé (le cloud l'accepte 10 s) ; pas de rechargement de page (controllerchange) pendant un renouvellement (sbRef).
- n°766 (6/12, « fais les deux et publie ») : **Planning plus lisible** : match en cours = cadre vert épais + pastille « ● EN COURS · N min » qui clignote (plLv, .lvb) ;
  match prêt (4 joueurs arrivés, plRd) = cadre orange, bouton « ✓ Prêts · ▶ Lancer » (.rdy2) ; matchs finis grisés, score du vainqueur en case marine chiffre jaune.
  **« 👀 Les perdants · qui joue qui »** (option -9 dans le menu « 🏅 Matchs de classement ▾ », PERD, perdPage) : tous les matchs de classement sur une page,
  sections En cours / À lancer maintenant (points d'arrivée, prêts en premier, puis ordre du planning) / Bientôt / Terminés ; 🏆 = saisie du score (cupOpen), Lancer = launchPick. Les mini-tableaux restent.
- n°767 (6/12, accord de Yann « Oui ») : **prénoms** : « Tout le tableau » et page des perdants = 2 joueurs l'un sous l'autre « NOM Prénom » (tbm-pp) ; planning = prénom en entier (plpp, data-nfit pour éviter l'initiale), lignes de la frise plus hautes (178 px min).
  **Forfaits derniers** (règle de Yann) : ranking() enveloppe rankingBase() : équipe t.ff = place N (dernière, ex æquo s'il y en a plusieurs, lab « Forfait (WO) »), les autres remontent du nombre de forfaits placés avant elles. Banc gestes.js : vérification ajoutée.
  **Matchs de classement** : plus d'onglets (Demi-finale, Finale, Match pour la Xe place) → toujours « Tout le tableau » (rView : chips seulement si B.base==1). Le tableau principal garde ses onglets.
  **Alerte « équipes en retard »** (lateList) : n'affiche plus une équipe forfait (t.ff) ni une équipe qui a perdu un match par WO.
  À FAIRE (accord de Yann) : vérifier le classement des perdants des premiers tours (tableau à vagues : places qui sautent, ex. 5 ex æquo 19e puis 20e) ; refaire l'ARBRE COMPLET (fenêtre « Voir l'arbre complet ») beaucoup plus joli et classe (image d'abord).

## Ajouts du 7/12 (n°768-769) — après la perte de résultats du 6/12
- n°768 : **cause de la perte du 6/12** = plusieurs fenêtres/onglets Padel+ ouverts en même temps sur l'iPad (même localStorage) : une vieille fenêtre réécrivait ses vieilles données et les renouvellements de connexion en parallèle ont fait couper la session cloud (19h27) → reconnexion → faux conflit → plus rien n'est parti au cloud.
  Corrigé : **une seule fenêtre active** (clé localStorage pp_live ; la dernière ouverte travaille, les autres passent en pause plein écran « ▶ Travailler ici » = rechargement ; PPSLEEP bloque lsSet, save, sbPush, sbToken, sbKeep, sbCheck, bkSave) ;
  reconnexion : si le cloud a été écrit en dernier par cet appareil (dev == DEVID) → pas de conflit ; en conflit : sbConfSafe (toutes les 10 min) → si le cloud vient de cet appareil le conflit se règle seul, sinon la version de l'iPad part dans padel_backup (« Conflit · version de cet iPad »).
  **Supabase (accord de Yann)** : déclencheur `padel_sync_keep_old` sur padel_sync : avant chaque mise à jour, copie de l'ancienne version dans padel_backup (« Avant écrasement · autre fenêtre ou appareil » si le dev change, sinon « Serveur · copie automatique » au plus toutes les 15 min).
  Copie gardée : padel_backup id 304 « Avant écrasement · cloud de 19h25 (6/12) » (P500 Messieurs 6/12, 18 matchs).
- n°769 (accord de Yann) : match gagné en 2 sets → plus de case du 3e set (vis=[0,1] si off3 : tableau, poules, Vue TV) ;
  **« Tout le tableau » = le seul affichage du tableau principal**, du 1er tour à la finale (r0=0, NC=R), s'ouvre sur le tour en cours (data-fu, défilement), arbre en cases égales (.tbsl, traits en CSS, style v769/v769b ; l'ancien svg tbLines est masqué) ; tableau à vagues : cases vides des entrants ignorées (traits droits) ;
  une case par set (.tbm-ss/.tbm-s1, set gagné en marine) ; pas de case vide pour le vainqueur d'un WO ; onglets Tour 1… Finale et « Voir l'arbre complet » (Actions) RETIRÉS.
  À FAIRE (maquette maquette-classement envoyée, à valider) : matchs de classement sur une page, un bloc par tour éliminé (« Perdants du Tour 1 · 21e à 24e »…), pastilles en haut, blocs à venir fermés.
- n°770 (7/12, « publie ») : **matchs de classement = petits tableaux** (clsPage) : une carte par groupe de perdants, dans l'ordre du tournoi (Tour 1 d'abord), demi-finales → finale DANS L'ALIGNEMENT de la branche (titre doré « 🥇 Finale · Xe place »), petite finale À PART à droite (pointillé, sans traits) ; le menu « 🏅 Matchs de classement » saute au groupe (CLSJ) ;
  « 👀 Les perdants · qui joue qui » RETIRÉ du menu (Yann : ça ne sert à rien) ; traits de l'arbre alignés (colonnes en grille, cases de même hauteur) ;
  **« ↘ rejoue contre NOM · NOM »** (vsTag) sous chaque perdant du tableau principal une fois le score entré (ou « le perdant du n°X »), disparaît dès que son match de classement est lancé ou joué (demande de Yann) ;
  Vue TV : question de règlement SUPPRIMÉE (trop petit, personne ne lit) ; changement de page = écran bleu nuit + logo PADEL+ 0,45 s (tvflash) à la place du verre qui traverse ;
  classement avec forfait : les autres équipes se resserrent (1 + nombre d'équipes devant) → corrige « une autre équipe aussi dernière » (15 équipes, forfait dans un bloc de 3).
  EN ATTENTE de Yann : fond des colonnes du tableau (un tour sur deux, recommandé, ou de plus en plus foncé) — dessins arbre-teinte / arbre-paires envoyés ; traits bleu/vert des paires remplacés par l'étiquette « rejoue contre ».

## Ajouts du 8/12 (n°778-779) — sauvegarde renforcée
- n°778 : icône A (logo27-*) : PADEL+ plus grand, traits de vitesse et trait du bas plus épais (dessinée en HTML/Unbounded, /home/claude/fnt/ic.html).
- n°779 : « Récupérer » et « Écraser le cloud » (et « Garder la version de cet iPad » du cadre rouge, ppKeep) ouvrent ppCmp : comparaison iPad / cloud (tournois, résultats, joueurs), rouge = remplacé, alerte si on efface le côté le plus riche, bouton « Ne rien faire ».
  Supabase : fonction padel_copie_nuit + cron « padel-copie-nuit » (4h Paris) : « Copie de la nuit · version N », gardée 31 j (bkPrune les garde aussi).
  GitHub Actions `.github/workflows/reveil-cloud.yml` : touche le cloud tous les 3 jours (pause Supabase gratuite après 7 j). Copie dans Fichiers : existait déjà (rappel hebdo sur l'accueil, bkFile).
- n°780 : ménage CSS étape 3 (/home/claude/dedup.py : déclarations écrasées par une règle plus loin, même sélecteur) : 114 retirées, photos avant/après identiques.
- ⚠ RÈGLE (8/12) : NE JAMAIS toucher aux tournois de Yann ni lui proposer de clôturer ses tournois non clôturés (ex. P500 du 15/11, 6/12) : il a ses raisons.
- n°781 : classement final, tableau à vagues/tableau direct : perdants sans match de classement (case vide en face) = base du bloc + équipes allées plus loin (avant : « Éliminé au 1er tour », 5 ex æquo puis places qui sautent) ; quand tout est joué, places resserrées (1 + équipes devant). Banc gestes.js : vérification « pas de place qui saute ».
- n°782 : ménage étape 4 : 75 règles CSS jamais utilisées retirées (/home/claude/unused.py : classes/ids absents du reste de la page, préfixes dynamiques gardés) ; fonctions JS mortes : 0 (bench/dead.js) ; déclarations écrasées : 0 restante. Ce qui reste (≈1 450 !important, couches qui enveloppent render) = risqué, à ne toucher qu'avec une vraie raison.
- n°783 : **Padel+ Joueur (moi.html) en clair** (maquette validée 8/12) : entrée photo + logo bleu nuit (img/logo-padelplus-nuit.png), accueil = carte photo du prochain tournoi (compte à rebours, « ✓ Inscription confirmée » / « Convoqué 18h15 » lus dans padel_live_get), tuiles photo Mes tournois / Mes stats, question du jour ; JOUR J : carte « EN DIRECT · C'est à toi ! Piste N » (ou prochain match), boutons Envoyer le score (score.html si piste connue) / Tout le direct, poule en direct (toi en jaune), mise à jour toutes les 30 s. Photos Unsplash gratuites dans img/pj-*.jpg (pas de doublon : Yann).
  **Photo de profil** : rond aux initiales → Moi → « 📷 Choisir ma photo » (carré 360 px JPEG, < 140 Ko) ; Supabase : colonne padel_joueur.photo, fonction padel_joueur_photo(lic,pin,img), padel_joueur_login renvoie photo. Visible SEULEMENT dans l'appli du joueur (ailleurs = seulement avec son accord, à faire plus tard). Code : bloc « n°783 » dans moi.html (style v783 + fonctions avant le démarrage).
- n°784 : **📅 Calendrier Padel+** dans Padel+ Joueur (tuile photo pleine largeur + fenêtre par mois, filtres Tous/Messieurs/Dames/Mixte, « S'inscrire › » = lien d'inscription du club (JA.clubs[lieu].insc, sinon liens connus CALK), « ✓ Inscrit » si le joueur y est). Source : fonction Supabase padel_calendrier() = tournois de Yann à venir (ARCH + tournoi en cours, date ≥ aujourd'hui, non clôturés, jamais Lésigny, pas de démo). Il se remplit tout seul quand Yann crée ses prochains tournois dans Padel+.
- n°785 (9/12) : constat : 0 joueur sur 282 connecté à Padel+ Joueur. Yann a REFUSÉ la grande carte photo (« panneau publicitaire, trop de choses, plus il y a de choses moins tu lis »). « Mon tournoi » (joueur.html) ÉPURÉ : « Ta place dans le tournoi » (placeCard) RETIRÉ partout (« ça ne sert à rien ») ; barre « NOM · Pas moi ? » → petite ligne tout en bas (.pmoi) ; « ✓ Inscription confirmée » = pastille dans le billet de convocation (.tkok) au lieu du grand cadre ; « Ton équipe », gros bouton « Ajouter à mon agenda » (déjà dans le billet), ligne Adresse de « Bon à savoir » et « Mets Mon tournoi sur l'écran d'accueil » (sauf si déjà connecté à Padel+ Joueur) RETIRÉS ; un bouton blanc « 📲 Suivre mon tournoi dans Padel+ Joueur › » sous le billet (pjCard), caché dès que le joueur s'est connecté (pp_moi) ; lien moi.html?p=Prénom → « Salut Lucas 👋 » + aide « Ta licence ? Dans l'appli Ten'Up › Ma licence ». Licence NON pré-remplie exprès (sinon n'importe qui pourrait prendre le compte d'un joueur en choisissant son code le 1er).

## Ajouts du 11/12 (n°787-788)
- n°787 : voir la RÈGLE ABSOLUE « aucune heure de match côté joueurs » (section En attente).
- n°788 : **coupures du cloud** (11/12 11h59, « refresh_token_already_used / Possible abuse attempt ») causées par le RENVOI de la même clé (boucle de 4 essais du n°765) : sbToken fait maintenant UNE seule demande (30 s max), jamais renvoyée. Si la session tombe quand même : reconnexion automatique sbRelog2() avec le mot de passe gardé sur l'iPad (localStorage pp_k, écrit par sbLogin, effacé par sbLogout ou si le mot de passe est refusé). Ne pas remettre de renvoi de clé.
- n°789 : **perte des confirmations du 11/12 12h22** : un vieil onglet Padel+ (jeudi 23h05) réveillé par l'iPad n'avait pas reçu l'alerte « storage » → il a gardé ses vieilles données, sa vieille clé a fait couper la session, puis la reconnexion (règle « même appareil » dev==DEVID) a écrasé le cloud plus récent. Récupéré par Yann via « Revenir à cette version » (copie Serveur 12:22). Corrigé : ppChk() (vérifie pp_live avant lsSet, sbToken, sbPush + au réveil visibilitychange/pageshow/focus) ; relog et sbPush n'acceptent « même appareil » que si le cloud a au plus 1 version d'avance (rev===SB.rev+1). Menu « Plus » : mo=!!MOREO (la flèche ferme vraiment, même sur Indemnisation).
- n°792 : formule prête (FML0) « 6 équipes · 2 poules de 3 · 2 qualifiées + match des 3es » (PT, n=6, p=2, q=2, cl2) : 1re A – 2e B, 1re B – 2e A, finale, 3e place, les 3es jouent la 5e place (format déjà possible, demande de Yann pour un tournoi Dames).
- n°793 (accord de Yann) : le match à lancer (sugCalc/sugPaint, classe .sugon, étiquette .sugb « ⭐ Match à lancer · piste N ») = GROS cadre vert 5 px qui pulse + étiquette verte (style v793). Ordre en poule de 4 : 1-4, 2-3, gagnant M1 – perdant M2, etc. ; Yann lance le 1er match lui-même et suit ensuite le cadre vert (le match 5 peut changer selon les circonstances).
- n°794 (demande de Yann) : **abandon avec score** : après la coupe, « 🏳️ Victoire par abandon » n'enregistre plus tout de suite : BIG.abx = équipe qui abandonne, saisie détaillée avec cadre orange (.bigabx « Abandon de … · entre le score au moment de l'abandon »), sans grille rapide ni WO/Abandon ; ✓ Valider (bigClose) enregistre score + ["AB",x] (ex. 6-5 AB). Lien « Ce n'est pas un abandon » = BIG.abx=null.
- n°795-796 (accord de Yann « publie ») : **Vue TV** : accueil (home) = seulement « Bienvenue » (tvHome0, window.TVHOME2), 2 s ; page « Organisation du tournoi » (org) retirée de tvSlides dès que toutes les poules sont jouées ; QR codes « Vous arrivez ? » / « En direct » déplacés de l'accueil vers la page Organisation (tvOrgQr).
  **1er de poule sûr à 100 %** (sureFirst, dans resTok) : poule pas finie mais une équipe a plus de victoires que toutes les autres quels que soient les résultats restants → son nom apparaît dans le tableau à la place de « 1er Poule X » (départage aux jeux ou confrontation directe = on attend la fin de la poule).
  **Tirage « Les boules »** : s'affichait petit en bas à droite (l'animation dzpop de la couche Design écrasait le scale de .bdr-st) → animation retirée (style v796b) ; noms jamais coupés (v796c + ajustement de taille, 10 px mini puis retour à la ligne).
- n°797 (11/12 soir, Yann : « La balle n'apparaît pas ») : **balle des balles neuves sur les cartes du Tableau** (rView/card, « Tout le tableau » + matchs de classement) : balBtn dans l'en-tête .tbm-h (span .tbm-hl) pour tout match aux 2 équipes connues, sauf WO ; match terminé = seulement si balles données (règle n°694).

## Ajouts du 13/12 (n°800) — accueil Padel+ et inscriptions en ligne (cachées)
- n°800 (« publie-moi l'ensemble ») : **accueil Padel+** (style v800, script v800-js, overlay #ppent) affiché à l'ouverture de l'appli (une fois par session : sessionStorage pp_ent ; jamais sous robot navigator.webdriver ni en pause PPSLEEP ; forcé par ?entree=1).
  Version choisie par Yann « C1 + touches Padel+ » : photo des pistes du Carré Padel en haut (img/carre-pistes.jpg, chaises et poubelle EFFACÉES, rien ajouté — les plantes dessinées ont été REFUSÉES : « atroce »), logo Padel+ bleu nuit en haut à gauche (pas de logo Carré en haut), « Bonjour Yann » + trait turquoise ;
  carte « Gestion du club » (violet Carré, logo Carré sur fond noir) → club/ ; carte « Juge-arbitre » (tableau en arbre symétrique sur bleu nuit, traits or vers la coupe, contour turquoise fin) → ferme l'accueil. Le vert pâle a été refusé.
  **Padel+ Club** (version Carré Padel, données de démonstration, localStorage ppc_*) copié dans `club/` (+ reservation.html) ; logo Padel+ du club = retour à l'accueil (../?entree=1). Menu « Plus » : « Gestion du club ».
- n°800 : **Inscriptions en ligne** (menu Plus, onglet « Inscriptions », vInscr dans script v800-insc) : ÉTEINT par défaut, interrupteur par club (JA.insOn, saveJA), Lésigny jamais listé ; allumer ne publie encore rien (page joueur pas reliée).
  `inscription.html` = version d'essai joueur (non liée aux pages joueurs, noindex, données sur l'appareil). Règles décidées par Yann : licence tapée (pas d'attestation), joueur reconnu par licence sans code, partenaire par son NOM, classement du mois déclaré (bandeau « le vrai, pas approximatif »), export Moja corrige ; paiement plus tard : un seul joueur paie pour l'équipe, forfait = avoir au payeur, avoir non utilisé remboursé au 31 août, tournoi annulé = remboursement, liste d'attente ne paie pas.
- n°801 (accord de Yann) : accueil sans nom de club (tant qu'il ne vend pas à un club) : carte gauche = logo Padel+ blanc + « Club » sur violet nuit, titre « Padel+ Club » ; carte droite = même tableau en arbre, titre « Padel+ Tournoi » (« Juge-arbitre : poules, tableaux, convocations »). Retour à l'accueil : toucher le logo du menu (.brand) ou « Plus › Accueil Padel+ » (ppEntShow).

## Ajouts du 15/12 (n°802)
- n°802 (accord de Yann « publie », d'après sa maquette Muse) : **matchs de poule en LISTE** (pmList/pmRow/pmPh, style pml802) : une ligne par match (M1… + piste à gauche, équipes avec leur n° dans la poule, « contre », score à droite vainqueur en VERT, durée en min, balle tout à droite).
  Ordre : l'ordre défini (order4) ; un match lancé ou joué remonte à la 1re place libre en haut (ordre de lancement, S.tstart), les numéros M1…M6 = place dans la liste (s'ajustent seuls), effet de glissement (.mup). Remplace l'ordre n°690 (terminés/en cours/prêts) pour les poules.
  Toucher une équipe = saisie du score (cupOpen). Couleurs : Yann a choisi la proposition 1 (vert), PAS le style marine/jaune du Tableau.
- n°803 (demande de Yann) : **match de barrage au même format** que les matchs de poule (barCard/barLive → pmCore, badge « Barrage », ronds A/B = poule d'origine). pmRow passe par pmCore (commun).
- n°804 (accord de Yann « publie », d'après sa maquette Muse) : **📅 Calendrier** dans le menu (sous Tournois, vCalM, script v803-cal) : grille du mois lundi→dimanche, ‹ ›, Aujourd'hui en turquoise ; tournois de suiviRows (ARCH + en cours) + liste CAL, couleur/logo du club (CALCOL, CALLOGO), catégorie, genre, période.
  Jour vide → Nouveau tournoi à cette date (calDay) ; tournoi → openRow. **Lésigny** : visible avec 🔒 + pointillés, RETIRÉ de « 📤 Copier pour les joueurs » (calShare) et de « 🖨️ Imprimer » (body.calpl).
- n°805 (accord de Yann « publie ») : **Tableau aux couleurs des matchs de poule** (style v805-tb, cartes .tbm) : vainqueur encadré vert sur fond vert clair, set gagné case verte chiffre blanc (remplace marine/jaune), coupe contour vert, « Lancer » gris puis vert balle si prêts ; « ↘ rejoue contre » en BLEU (#2a4bc4 sur #e8eefc) et noms en entier (plus de « … »).

/* Locale content for the 90-day challenge page. Key sets are identical across locales. */

const ar = {
  eyebrow: 'Moudhakira — Barnamaj Tahadi 90 Yawm',
  title: '90 Yawm Kamla + Maraji3',
  tagline: '90 Yawm, 3 Machari3, 1 Portfolio, 0 A3dar',
  chips: ['Yawm', 'Machari3', 'Portfolio', 'A3dar'] as string[],
  nav: [
    ['progress', 'Taqaddum'], ['khatta', 'Al-Khitta al-Kamila'], ['week1', 'Al-Usbou3 1'],
    ['days', '90 Yawm'], ['routine', 'L-Routine'], ['tools', 'L-Adwat'],
    ['resources', 'L-Maraji3'], ['rules', 'L-Qawanin'], ['message', 'Risala lik'],
  ] as string[][],
  progress: {
    kicker: '01 / Taqaddum', title: 'L-youma f wajh l-90',
    note: 'Koul nhar khassou natija. Check l-yawm li kammalti, w t-tab3i chof fayn rak.',
    index: 'LOCAL · SAVED', completed: 'Ayyam kamlin', left: 'Ayyam mazalin', phase: 'L-mer7la l-haliya',
    strip: 'Koul yawm f s-sala', complete: '✓ Kammel l-yawm', allDone: '✓ Kammalti l-koulchi',
    seeList: 'Shouf l-lista ↓', doneAll: 'Kammalti l-90!', saved: 'LOCAL · SAVED',
  },
  khatta: {
    kicker: '02 / Al-Khitta', title: 'AL-KHITTA AL-KAMILA',
    note: '12 USBOU3 · MN SIFR ILA AWAL KHADMA. Koul mer7la kayn fiha natija li khassha tkoun mawjouda f GitHub.',
    index: '12 WEEKS',
    phases: [
      ['Usbou3 1–2', 'HTML + CSS + JS', 'Bni 3 mawaki3', 'FOUNDATION'],
      ['Usbou3 3–4', 'Git + GitHub + Responsive', 'Koulchi f GitHub', 'VERSIONING'],
      ['Usbou3 5–6', 'React', 'T3allam Component, Props, State', 'FRONTEND'],
      ['Usbou3 7–8', 'Node.js + API + Base de donnees', '', 'BACKEND'],
      ['Usbou3 9–10', 'Projet 1', 'Matjar Electroni Kamil', 'BUILD'],
      ['Usbou3 11–12', 'Projet 2 + Portfolio', 'Bda Freelance', 'LAUNCH'],
    ] as string[][],
  },
  week1: {
    kicker: '03 / Al-Usbou3 1', title: 'AL-USBOU3 1 : AL-ASSAS — HTML / CSS',
    note: 'Semaine 1 : Bni, Ma Tqrach Ghir.', goalKey: 'Al-hadaf', goal: 'Tebni mawqi3 kamil bi yeddek', index: '7 YAWM',
    days: [
      { n: '01', label: 'Yawn 1', title: 'AL-I3DAD', lines: [['Nassab VS Code + GitHub + Netlify', ''], ['Tahadi:', 'Swwab page "Hello World" fiha smiytek + tsawrtek']] },
      { n: '02', label: 'Yawn 2', title: 'HTML', lines: [['Marji3:', 'Elzero Web School – HTML Course (YouTube)'], ['Tahadi:', 'Swwab CV dyalek kamil b HTML, bla alwan']] },
      { n: '03', label: 'Yawn 3', title: 'CSS', lines: [['Marji3:', 'Elzero – CSS Course'], ['Tahadi:', 'Rja3 l CV, w raddou bhal dyal charika kibira']] },
      { n: '04', label: 'Yawn 4', title: 'TAHADI AL-MATJAR', lines: [['', 'Swwab safha raissiya dyal matjar electroni kaybi3 telephonat'], ['Fih:', 'tsawer, athmina, bouton "Achri Alan" – Man rassek']] },
      { n: '05–6', label: 'Yawn 5–6', title: 'JAVASCRIPT', lines: [['Marji3:', 'Elzero – JS Course + JavaScript.info'], ['Tahadi:', 'Dir calculatrice + Panier (Cart) kayhsab al-maj mou3'], ['Hada houwa al-farq binak w bin nass – Ila salitiha, rak dazti', 'callout']] },
      { n: '07', label: 'Yawn 7', title: 'AN-NACHR', lines: [['', 'Hot projet f GitHub, w nachrou f Netlify, w sifat lien l babak'], ['', 'Ila ma siftit-ch, rak ma salit-ch al-usbou3']] },
    ],
    doBtn: '✓ Kammel hada l-yawm', doneBtn: '✓ Kammalti — merci!',
  },
  days: {
    kicker: '04 / Checklist', title: '90 YAWM — KOUL YAWM NATIJA',
    note: "Ila ma kammalti-ch natija dyal nhar, ma tdouz-ch lli ba3dou. Ma kaynch 'gheda ndirha' — kayn ghir 'salitha daba'.",
    week: 'USBOU3', final: 'AYYAM 85–90', day: 'Yawn', done: 'Kammalti', now: 'L-yawm', todo: 'Mazal',
  },
  routine: {
    kicker: '05 / Manhajiyat', title: 'MANHAJIYAT AL-3AMAL',
    note: 'Kifach khassek tkhdem — 2h f nhar, qassmin 5. Click 3la l-step bash tkhter l-minuterie.', index: '2H / DAY',
    steps: [
      [15, 'Qra / tfrraj', 'Ghir fahm al-fikra'], [45, 'Kteb code', 'Bi yeddek, ma t-copich'],
      [30, 'Kassarou', 'Badel fih, jarrab, ghlet'], [15, 'Sahhah', 'Swwal Muse / Google, fham 3lach ghletti'],
      [15, 'Sajjal', 'Chnou t3allamt? Chnou mazal ma fhamti-ch?'],
    ] as [number, string, string][],
    current: 'L-mer7la l-haliya', start: '▶ Bda', pause: '❚❚ Waqaf', zero: '↺ Zero',
  },
  tools: {
    kicker: '06 / Adwat al-3amal', title: 'ADWAT AL-3AMAL',
    note: 'L-adwat li khassk f koul nhar. Dirha, t3allamha, w khdem biha.', index: '6 TOOLS',
    items: [
      ['VS', 'VS Code', 'Liktabat al-code', 'https://code.visualstudio.com/'],
      ['GH', 'GitHub', 'Hiya CV dyalek, hiya li ghadi tchoufha charikat', 'https://github.com/'],
      ['MU', 'Muse', 'Sahbek, ychr7 lik code, yssahal lik aghlat', 'https://muse.ai/'],
      ['FG', 'Figma', 'Bach tchouf design al-mawaki3', 'https://www.figma.com/'],
      ['PM', 'Postman', 'Bach tkhdem 3la API', 'https://www.postman.com/'],
      ['N/V', 'Netlify / Vercel', 'Bach tnchar mawaki3ek favour', 'https://vercel.com/'],
    ] as string[][],
  },
  resources: {
    kicker: '07 / Maraji3', title: 'MARAJI3 MOUWTHOUQA',
    note: 'Maraji3 s7i7a, mujarraba, w magtou3ch 3la l-3arabiya w l-injiliziya.', index: '6 SOURCES',
    items: [
      ['EZ', 'Elzero Web School', 'Ahsan Wahad b al-3arabiya (YouTube)', 'https://elzero.org/'],
      ['MD', 'MDN Web Docs', 'Al-marji3 ar-rasmi', 'https://developer.mozilla.org/'],
      ['JS', 'JavaScript.info', 'Bach tfham JS mzyan', 'https://javascript.info/'],
      ['FC', 'freeCodeCamp.org', 'Tamrin + Chawahid', 'https://www.freecodecamp.org/'],
      ['FM', 'Frontend Mentor', 'Tahaddiyat haqiqiya', 'https://www.frontendmentor.io/'],
      ['LC', 'LeetCode', "Bach twajad l'entretien", 'https://leetcode.com/'],
    ] as string[][],
  },
  rules: {
    kicker: '08 / Al-Qaida', title: 'AL-QAIDA AL-ASSASSIYA',
    note: 'Hada machi cours. Hada tahadi. Koul nhar khassou natija.', index: '3 PRINCIPLES',
    principles: [
      'Hada machi cours. Hada tahadi. Koul nhar khassou natija.',
      'Ila ma kammalti-ch natija dyal nhar, ma tdouz-ch lli ba3dou.',
      "Ma kaynch 'gheda ndirha'. Kayn ghir 'salitha daba'.",
    ],
    rulesTitle: 'QAWANIN AL-TAHADI', rulesIndex: '5 RULES',
    list: [
      'Mamnou3 t-copy paste bla ma tfham', 'Mamnou3 tdouz 2 nhar bla code',
      'Koul projet khassou ykoun f GitHub', 'Koul mochkil, qallab 3lih 30 min 3ad swwal',
      'Al-hadaf machi t3allam, al-hadaf t-bni chi haja',
    ],
  },
  message: {
    kicker: '09 / Risala', title: 'RISALA LIK NTA', index: 'LIL-MOUBAR MIJ AL-JADID',
    lines: [
      'Nta ma talafch. Nta jma3ti tajriba f e-commerce.',
      'Daba ghadir t3allam tsawb al-matajir, machi ghir tb3i fihom.',
      'Al-li kaybi3 khdma, kayrbeh ktaar man al-li kaybi3 montoj.',
      'Bda daba. Ma tsannach gheda. 90 yawm w ghadi tchouf farq.',
    ],
  },
  footer: {
    left: 'MOUDHAKIRA — BARNAMAJ TAHADI 90 YAWM',
    right: "L'il-moubar mij al-jadid · Min sifr ila awal khadma — Bila hanan, Ghir khedma",
  },
  resetConfirm: 'Tma3na? Tmchi l-koul t-tag d l-90 yawm w t-bda men sifr.',
}

const en = {
  eyebrow: 'Field notes — 90-Day Challenge Program',
  title: '90 Days Complete + Resources',
  tagline: '90 days, 3 projects, 1 portfolio, 0 excuses',
  chips: ['Days', 'Projects', 'Portfolio', 'Excuses'],
  nav: [
    ['progress', 'Progress'], ['khatta', 'The 12-week plan'], ['week1', 'Week 1'],
    ['days', '90 days'], ['routine', 'Daily routine'], ['tools', 'Tools'],
    ['resources', 'Resources'], ['rules', 'Rules'], ['message', 'A word for you'],
  ],
  progress: {
    kicker: '01 / Progress', title: 'Today against the 90',
    note: 'Every day needs a result. Check off the days you finished and see where you stand.',
    index: 'LOCAL · SAVED', completed: 'Days completed', left: 'Days remaining', phase: 'Current phase',
    strip: 'Every day in a row', complete: '✓ Complete today', allDone: '✓ Everything done',
    seeList: 'See the list ↓', doneAll: 'All 90 done!', saved: 'LOCAL · SAVED',
  },
  khatta: {
    kicker: '02 / The plan', title: 'THE FULL 12-WEEK PLAN',
    note: '12 WEEKS · FROM ZERO TO YOUR FIRST JOB. Every phase must produce a deliverable on GitHub.',
    index: '12 WEEKS',
    phases: [
      ['Week 1–2', 'HTML + CSS + JS', 'Build 3 websites', 'FOUNDATION'],
      ['Week 3–4', 'Git + GitHub + Responsive', 'Everything on GitHub', 'VERSIONING'],
      ['Week 5–6', 'React', 'Learn Components, Props, State', 'FRONTEND'],
      ['Week 7–8', 'Node.js + API + Database', '', 'BACKEND'],
      ['Week 9–10', 'Project 1', 'A complete e-commerce store', 'BUILD'],
      ['Week 11–12', 'Project 2 + Portfolio', 'Start freelancing', 'LAUNCH'],
    ],
  },
  week1: {
    kicker: '03 / Week 1', title: 'WEEK 1: THE BASICS — HTML / CSS',
    note: 'Week 1: Build, don’t just read.', goalKey: 'The goal', goal: 'Build a complete website by hand', index: '7 DAYS',
    days: [
      { n: '01', label: 'Day 1', title: 'SETUP', lines: [['Install VS Code + GitHub + Netlify', ''], ['Challenge:', 'Create a "Hello World" page with your name and photo']] },
      { n: '02', label: 'Day 2', title: 'HTML', lines: [['Resource:', 'Elzero Web School – HTML Course (YouTube)'], ['Challenge:', 'Build your full CV in HTML, no colors']] },
      { n: '03', label: 'Day 3', title: 'CSS', lines: [['Resource:', 'Elzero – CSS Course'], ['Challenge:', 'Restyle your CV to look like a big company’s']] },
      { n: '04', label: 'Day 4', title: 'THE STORE CHALLENGE', lines: [['', 'Build a homepage for an e-commerce store selling phones'], ['Include:', 'images, prices, a "Buy Now" button — from scratch']] },
      { n: '05–6', label: 'Days 5–6', title: 'JAVASCRIPT', lines: [['Resource:', 'Elzero – JS Course + JavaScript.info'], ['Challenge:', 'Build a calculator + a cart that totals the items'], ['This is the difference between you and everyone else — finish it and you’re through', 'callout']] },
      { n: '07', label: 'Day 7', title: 'PUBLISH', lines: [['', 'Put the project on GitHub, deploy it on Netlify, and send the link to people'], ['', 'If you don’t share it, you haven’t finished the week']] },
    ],
    doBtn: '✓ Complete this day', doneBtn: '✓ Done — thanks!',
  },
  days: {
    kicker: '04 / Checklist', title: '90 DAYS — EVERY DAY A RESULT',
    note: 'If you didn’t finish today’s result, don’t move to the next day. There’s no "I’ll do it tomorrow" — only "done now".',
    week: 'WEEK', final: 'DAYS 85–90', day: 'Day', done: 'Done', now: 'Today', todo: 'To do',
  },
  routine: {
    kicker: '05 / Method', title: 'HOW YOU MUST WORK',
    note: 'Two hours a day, split into five. Click a step to select the timer.', index: '2H / DAY',
    steps: [
      [15, 'Read / watch', 'Just understand the idea'], [45, 'Write code', 'By hand, no copying'],
      [30, 'Break it', 'Change it, experiment, fail'], [15, 'Fix it', 'Ask Muse / Google, understand why you failed'],
      [15, 'Record', 'What did you learn? What’s still unclear?'],
    ],
    current: 'Current step', start: '▶ Start', pause: '❚❚ Pause', zero: '↺ Reset',
  },
  tools: {
    kicker: '06 / Tools', title: 'TOOLS OF THE TRADE',
    note: 'The tools you need every day. Learn them, use them.', index: '6 TOOLS',
    items: [
      ['VS', 'VS Code', 'Write the code', 'https://code.visualstudio.com/'],
      ['GH', 'GitHub', 'It’s your CV — what companies will look at', 'https://github.com/'],
      ['MU', 'Muse', 'Your companion: explains code and fixes mistakes', 'https://muse.ai/'],
      ['FG', 'Figma', 'See website designs', 'https://www.figma.com/'],
      ['PM', 'Postman', 'Work with APIs', 'https://www.postman.com/'],
      ['N/V', 'Netlify / Vercel', 'Publish your websites fast', 'https://vercel.com/'],
    ],
  },
  resources: {
    kicker: '07 / Resources', title: 'TRUSTED RESOURCES',
    note: 'Solid, tested references in Arabic and English.', index: '6 SOURCES',
    items: [
      ['EZ', 'Elzero Web School', 'The best in Arabic (YouTube)', 'https://elzero.org/'],
      ['MD', 'MDN Web Docs', 'The official reference', 'https://developer.mozilla.org/'],
      ['JS', 'JavaScript.info', 'Understand JS properly', 'https://javascript.info/'],
      ['FC', 'freeCodeCamp.org', 'Practice + certificates', 'https://www.freecodecamp.org/'],
      ['FM', 'Frontend Mentor', 'Real-world challenges', 'https://www.frontendmentor.io/'],
      ['LC', 'LeetCode', 'Prepare for interviews', 'https://leetcode.com/'],
    ],
  },
  rules: {
    kicker: '08 / The foundation', title: 'THE CORE PRINCIPLES',
    note: 'This isn’t a course. It’s a challenge. Every day needs a result.', index: '3 PRINCIPLES',
    principles: [
      'This isn’t a course. It’s a challenge. Every day needs a result.',
      'If you don’t finish today’s result, don’t move on.',
      'There’s no "I’ll do it tomorrow" — only "done now".',
    ],
    rulesTitle: 'THE CHALLENGE RULES', rulesIndex: '5 RULES',
    list: [
      'No copy-paste without understanding', 'Never skip two days of code',
      'Every project must be on GitHub', 'On any problem, struggle for 30 minutes before asking',
      'The goal isn’t to learn — it’s to build something',
    ],
  },
  message: {
    kicker: '09 / A word for you', title: 'A WORD FOR YOU', index: 'FOR ANYONE STARTING SOMETHING NEW',
    lines: [
      'You haven’t lost. You’ve gained e-commerce experience.',
      'Now you’re learning to build the stores, not just sell in them.',
      'Whoever sells their skill earns far more than whoever sells a product.',
      'Start now. Don’t wait for tomorrow. 90 days and you’ll see the difference.',
    ],
  },
  footer: {
    left: 'FIELD NOTES — 90-DAY CHALLENGE PROGRAM',
    right: 'For anyone starting something new · From zero to your first job — No mercy, just work',
  },
  resetConfirm: 'Serious? This clears all 90 day marks and starts over from day one.',
}

const fr = {
  eyebrow: 'Notes de terrain — Programme de défi 90 jours',
  title: '90 Jours Complets + Ressources',
  tagline: '90 jours, 3 projets, 1 portfolio, 0 excuse',
  chips: ['Jours', 'Projets', 'Portfolio', 'Excuses'],
  nav: [
    ['progress', 'Progrès'], ['khatta', 'Le plan 12 semaines'], ['week1', 'Semaine 1'],
    ['days', '90 jours'], ['routine', 'Routine quotidienne'], ['tools', 'Outils'],
    ['resources', 'Ressources'], ['rules', 'Règles'], ['message', 'Un mot pour toi'],
  ],
  progress: {
    kicker: '01 / Progrès', title: 'Aujourd’hui face aux 90',
    note: 'Chaque jour exige un résultat. Coche les jours terminés et vois où tu en es.',
    index: 'LOCAL · ENREGISTRÉ', completed: 'Jours terminés', left: 'Jours restants', phase: 'Étape actuelle',
    strip: 'Chaque jour d’affilée', complete: '✓ Terminer le jour', allDone: '✓ Tout est terminé',
    seeList: 'Voir la liste ↓', doneAll: '90 jours terminés !', saved: 'LOCAL · ENREGISTRÉ',
  },
  khatta: {
    kicker: '02 / Le plan', title: 'LE PLAN COMPLET SUR 12 SEMAINES',
    note: '12 SEMAINES · DE ZÉRO À TON PREMIER EMPLOI. Chaque étape doit produire un livrable sur GitHub.',
    index: '12 SEMAINES',
    phases: [
      ['Semaine 1–2', 'HTML + CSS + JS', 'Construire 3 sites web', 'FONDATION'],
      ['Semaine 3–4', 'Git + GitHub + Responsive', 'Tout sur GitHub', 'VERSIONNAGE'],
      ['Semaine 5–6', 'React', 'Composants, Props, State', 'FRONTEND'],
      ['Semaine 7–8', 'Node.js + API + Base de données', '', 'BACKEND'],
      ['Semaine 9–10', 'Projet 1', 'Une boutique e-commerce complète', 'CONSTRUCTION'],
      ['Semaine 11–12', 'Projet 2 + Portfolio', 'Se lancer en freelance', 'LANCEMENT'],
    ],
  },
  week1: {
    kicker: '03 / Semaine 1', title: 'SEMAINE 1 : LES BASES — HTML / CSS',
    note: 'Semaine 1 : Construis, ne lis pas seulement.', goalKey: 'L’objectif', goal: 'Construire un site web complet de tes mains', index: '7 JOURS',
    days: [
      { n: '01', label: 'Jour 1', title: 'INSTALLATION', lines: [['Installer VS Code + GitHub + Netlify', ''], ['Défi :', 'Crée une page "Hello World" avec ton nom et ta photo']] },
      { n: '02', label: 'Jour 2', title: 'HTML', lines: [['Ressource :', 'Elzero Web School – Cours HTML (YouTube)'], ['Défi :', 'Construis ton CV complet en HTML, sans couleurs']] },
      { n: '03', label: 'Jour 3', title: 'CSS', lines: [['Ressource :', 'Elzero – Cours CSS'], ['Défi :', 'Relooke ton CV comme celui d’une grande entreprise']] },
      { n: '04', label: 'Jour 4', title: 'LE DÉFI BOUTIQUE', lines: [['', 'Construis la page d’accueil d’une boutique en ligne de téléphones'], ['Inclus :', 'images, prix, bouton "Acheter maintenant" — depuis zéro']] },
      { n: '05–6', label: 'Jours 5–6', title: 'JAVASCRIPT', lines: [['Ressource :', 'Elzero – Cours JS + JavaScript.info'], ['Défi :', 'Une calculatrice + un panier qui calcule le total'], ['C’est ça la différence — termine-le et tu es passé', 'callout']] },
      { n: '07', label: 'Jour 7', title: 'PUBLIER', lines: [['', 'Mets le projet sur GitHub, déploie sur Netlify, envoie le lien'], ['', 'Si tu ne le partages pas, la semaine n’est pas terminée']] },
    ],
    doBtn: '✓ Terminer ce jour', doneBtn: '✓ Terminé — merci !',
  },
  days: {
    kicker: '04 / Liste', title: '90 JOURS — UN RÉSULTAT PAR JOUR',
    note: 'Si tu n’as pas terminé le résultat du jour, ne passe pas au suivant. Pas de "je le ferai demain" — seulement "c’est fait maintenant".',
    week: 'SEMAINE', final: 'JOURS 85–90', day: 'Jour', done: 'Terminé', now: 'Aujourd’hui', todo: 'À faire',
  },
  routine: {
    kicker: '05 / Méthode', title: 'COMMENT TU DOIS TRAVAILLER',
    note: 'Deux heures par jour, en cinq parties. Clique sur une étape pour choisir le minuteur.', index: '2H / JOUR',
    steps: [
      [15, 'Lire / regarder', 'Juste comprendre l’idée'], [45, 'Écrire du code', 'À la main, sans copier'],
      [30, 'Casser', 'Modifie, expérimente, échoue'], [15, 'Corriger', 'Demande à Muse / Google, comprends ton erreur'],
      [15, 'Noter', 'Qu’as-tu appris ? Qu’est-ce qui reste flou ?'],
    ],
    current: 'Étape actuelle', start: '▶ Démarrer', pause: '❚❚ Pause', zero: '↺ Remettre à zéro',
  },
  tools: {
    kicker: '06 / Outils', title: 'LES OUTILS DE TRAVAIL',
    note: 'Les outils dont tu as besoin chaque jour. Apprends-les, utilise-les.', index: '6 OUTILS',
    items: [
      ['VS', 'VS Code', 'Écrire le code', 'https://code.visualstudio.com/'],
      ['GH', 'GitHub', 'C’est ton CV — ce que les entreprises verront', 'https://github.com/'],
      ['MU', 'Muse', 'Ton compagnon : explique le code, corrige les erreurs', 'https://muse.ai/'],
      ['FG', 'Figma', 'Voir les designs de sites web', 'https://www.figma.com/'],
      ['PM', 'Postman', 'Travailler avec les API', 'https://www.postman.com/'],
      ['N/V', 'Netlify / Vercel', 'Publier tes sites rapidement', 'https://vercel.com/'],
    ],
  },
  resources: {
    kicker: '07 / Ressources', title: 'RESSOURCES FIABLES',
    note: 'Des références solides et éprouvées, en arabe et en anglais.', index: '6 SOURCES',
    items: [
      ['EZ', 'Elzero Web School', 'La meilleure en arabe (YouTube)', 'https://elzero.org/'],
      ['MD', 'MDN Web Docs', 'La référence officielle', 'https://developer.mozilla.org/'],
      ['JS', 'JavaScript.info', 'Comprendre JS correctement', 'https://javascript.info/'],
      ['FC', 'freeCodeCamp.org', 'Exercices + certifications', 'https://www.freecodecamp.org/'],
      ['FM', 'Frontend Mentor', 'Défis concrets', 'https://www.frontendmentor.io/'],
      ['LC', 'LeetCode', 'Préparer les entretiens', 'https://leetcode.com/'],
    ],
  },
  rules: {
    kicker: '08 / Le socle', title: 'LES PRINCIPES FONDAMENTAUX',
    note: 'Ce n’est pas un cours. C’est un défi. Chaque jour exige un résultat.', index: '3 PRINCIPES',
    principles: [
      'Ce n’est pas un cours. C’est un défi. Chaque jour exige un résultat.',
      'Si tu ne termines pas le résultat du jour, ne passe pas au suivant.',
      'Pas de "je le ferai demain" — seulement "c’est fait maintenant".',
    ],
    rulesTitle: 'LES RÈGLES DU DÉFI', rulesIndex: '5 RÈGLES',
    list: [
      'Pas de copier-coller sans comprendre', 'Ne jamais sauter deux jours de code',
      'Chaque projet doit être sur GitHub', 'Face à un problème, cherche 30 minutes avant de demander',
      'Le but n’est pas d’apprendre — c’est de construire quelque chose',
    ],
  },
  message: {
    kicker: '09 / Un mot', title: 'UN MOT POUR TOI', index: 'POUR QUI COMMENCE QUELQUE CHOSE',
    lines: [
      'Tu n’as rien perdu. Tu as gagné de l’expérience en e-commerce.',
      'Maintenant tu apprends à créer les boutiques, pas seulement à y vendre.',
      'Celui qui vend sa compétence gagne bien plus que celui qui vend un produit.',
      'Commence maintenant. N’attends pas demain. 90 jours et tu verras la différence.',
    ],
  },
  footer: {
    left: 'NOTES DE TERRAIN — PROGRAMME DE DÉFI 90 JOURS',
    right: 'Pour qui commence quelque chose · De zéro à ton premier emploi — Sans pitié, juste du travail',
  },
  resetConfirm: 'Sérieux ? Cela efface les 90 jours et recommence au début.',
}

export type ChallengeLang = 'ar' | 'en' | 'fr'

export function getChallengeContent(lang: string) {
  if (lang === 'en') return en
  if (lang === 'fr') return fr
  return ar
}

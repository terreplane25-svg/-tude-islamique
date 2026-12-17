/* Monde 8 - Par cœur : les sourates de la prière.
   Ordre et méthode du programme officiel de la Diyanet (« 4-6 Yaş Kur'an Kursları Öğretim Programı », 2022) :
   d'abord écouter le récitant, puis répéter verset par verset, puis tout ensemble ; sens expliqué brièvement ; pas de compétition.
   Étape memo : liste de versets (texte et traduction depuis data/versets.js, récitation Al-Husary).
   Les invocations non coraniques (Subhanaka, Salli, Barik, At-Tahiyyat) sont dans le monde 7. */
MONDES.push({
  id: "m8", titre: "Par cœur", sous: "Les sourates de la prière", couleur: "#c98a2c",
  themes: [
    {
      id: "t43", titre: "Al-Kawthar", court: "Al-Kawthar", decor: "fontaine", icone: "i-eau",
      but: "Al-Kawthar est la plus courte sourate du Coran : seulement 3 versets. C'est une très bonne sourate pour commencer à apprendre par cœur !",
      coran: [
        { v: "108:1", d: "fontaine", simple: "Allah dit au Prophète : Nous t'avons donné Al-Kawthar, c'est-à-dire beaucoup, beaucoup de bien." },
        { v: "108:2", d: "tapis", simple: "Pour remercier Allah, on prie pour Lui." }
      ],
      memo: ["108:1", "108:2", "108:3"],
      prophete: [
        { titre: "Pourquoi souris-tu ?", d: "fontaine", ref: "Muslim 400",
          texte: "Un jour, le Prophète, " + PSL + ", était assis avec ses compagnons. Il s'est endormi un petit instant, puis il a levé la tête en souriant. Ils ont demandé : « Pourquoi souris-tu ? » Il a dit : « Une sourate vient de m'être révélée », et il a récité Al-Kawthar. Puis il a expliqué : Al-Kawthar est une rivière que mon Seigneur m'a promise, pleine de bien. Au Jour de la Résurrection, ma communauté viendra y boire, et les coupes y seront aussi nombreuses que les étoiles." }
      ],
      compagnons: [
        { titre: "Anas était là", d: "lanternes", ref: "Muslim 400",
          texte: "C'est Anas ibn Malik qui raconte ce moment. Il était assis avec le Prophète quand Al-Kawthar a été révélée, et il a entendu la sourate pour la première fois, de la bouche du Prophète. Il l'a retenue, et il l'a racontée pour nous." }
      ],
      jeu: { type: "ordre", q: "Remets les versets d'Al-Kawthar dans l'ordre. Le récitant te les lira.",
        items: [{ v: "108:1" }, { v: "108:2" }, { v: "108:3" }],
        bravo: "Bravo ! Tu as remis Al-Kawthar dans l'ordre.", rate: "Pas encore ce verset. Écoute bien la sourate, et cherche le verset suivant." },
      quiz: [
        { q: "Combien de versets a Al-Kawthar ?", c: ["3", "7", "10"], r: 0, e: "Al-Kawthar a 3 versets : c'est la plus courte sourate." },
        { q: "Al-Kawthar, c'est…", c: ["beaucoup de bien, et une rivière promise au Prophète", "un nom de ville", "une montagne"], r: 0, e: "Al-Kawthar, c'est beaucoup de bien, et une rivière promise au Prophète." },
        { q: "Pourquoi le Prophète souriait-il ?", c: ["Une sourate venait de lui être révélée", "Il avait gagné un jeu", "Il avait faim"], r: 0, e: "Il souriait parce qu'Al-Kawthar venait de lui être révélée." }
      ],
      applique: "Je récite Al-Kawthar dans ma prière, après Al-Fatiha.",
      defi: "Récite Al-Kawthar par cœur à tes parents, sans regarder l'écran.",
      parent: ["Ordre d'apprentissage du programme officiel de la Diyanet pour les 4-6 ans : Subhanaka, Salli-Barik, Rabbana, Al-Kawthar, Al-Ikhlas, Al-Fatiha, At-Tahiyyat, An-Nas, Al-Falaq. Les invocations non coraniques sont dans le monde 7.", "Méthode recommandée par ce programme : faire d'abord écouter une récitation modèle, répéter verset par verset puis le tout, expliquer brièvement le sens, ne pas mettre les enfants en compétition. Bouton « Répéter 3 fois » : le récitant lit le verset, puis une pause laisse à l'enfant le temps de répéter.", "Muslim 400 : numéro sunnah.com (894 dans hadith-api). La fin du hadith (ceux qui seront écartés du bassin) n'est pas racontée aux enfants."]
    },
    {
      id: "t44", titre: "Al-Ikhlas", court: "Al-Ikhlas", decor: "etoile1", icone: "etoile",
      but: "Al-Ikhlas parle d'Allah : Il est Un, personne n'est comme Lui. Tu l'as découverte dans le premier monde. Maintenant, on l'apprend par cœur !",
      coran: [
        { v: "112:1", d: "etoile1", simple: "Dis : Allah est Un. Il n'y a qu'un seul Dieu." },
        { v: "112:4", d: "etoile1", simple: "Personne n'est comme Allah. Rien ne Lui ressemble." }
      ],
      memo: ["112:1", "112:2", "112:3", "112:4"],
      prophete: [
        { titre: "Un tiers du Coran en une nuit", d: "nuit4", ref: "al-Bukhari 5015",
          texte: "Le Prophète, " + PSL + ", a demandé à ses compagnons : « Est-ce difficile pour l'un de vous de réciter un tiers du Coran en une nuit ? » Ils ont trouvé ça très difficile. Il leur a dit : « Qul huwa llahu ahad vaut un tiers du Coran ! »" }
      ],
      compagnons: [
        { titre: "Rassemblez-vous !", d: "lanternes", ref: "Muslim 812",
          texte: "Le Prophète a dit : « Rassemblez-vous, je vais vous réciter un tiers du Coran. » Les compagnons se sont réunis. Il est venu, il a récité Al-Ikhlas, puis il est rentré chez lui. Les compagnons se demandaient pourquoi. Il est revenu et a dit : « Je vous l'avais dit : cette sourate vaut un tiers du Coran. »" }
      ],
      jeu: { type: "ordre", q: "Remets les versets d'Al-Ikhlas dans l'ordre. Le récitant te les lira.",
        items: [{ v: "112:1" }, { v: "112:2" }, { v: "112:3" }, { v: "112:4" }],
        bravo: "Bravo ! Al-Ikhlas est dans le bon ordre.", rate: "Pas encore ce verset. Écoute bien la sourate, et cherche le verset suivant." },
      quiz: [
        { q: "Combien de versets a Al-Ikhlas ?", c: ["4", "3", "7"], r: 0, e: "Al-Ikhlas a 4 versets." },
        { q: "Al-Ikhlas vaut…", c: ["un tiers du Coran", "rien", "un seul mot"], r: 0, e: "Le Prophète a dit qu'Al-Ikhlas vaut un tiers du Coran." },
        { q: "De qui parle Al-Ikhlas ?", c: ["D'Allah, l'Unique", "D'un roi", "D'un animal"], r: 0, e: "Al-Ikhlas parle d'Allah : Il est Un, personne n'est comme Lui." }
      ],
      applique: "Avant de dormir, je récite Al-Ikhlas.",
      defi: "Récite Al-Ikhlas par cœur à tes parents, puis récitez-la ensemble.",
      parent: ["Muslim 812 : numéro sunnah.com (1888 dans hadith-api).", "Al-Ikhlas est aussi présentée dans le monde 1 (son sens et d'autres hadiths : al-Bukhari 5013 et 7375)."]
    },
    {
      id: "t45", titre: "Les invocations Rabbana", court: "Rabbana", decor: "lanternes", icone: "i-rabbana",
      but: "À la fin de la prière, assis, on dit deux invocations qui viennent du Coran. Elles commencent par « Rabbana » : notre Seigneur. Apprenons-les par cœur !",
      coran: [
        { v: "2:201", d: "lanternes", simple: "Seigneur, donne-nous du bien dans ce monde, du bien dans l'au-delà, et protège-nous du feu." },
        { v: "14:41", d: "maison", simple: "Seigneur, pardonne-moi, pardonne à mes parents et à tous les croyants, le jour où on fera les comptes." }
      ],
      memo: [{ v: "2:201", note: "Dans la prière, on commence à « Rabbanâ » : on ne dit pas le début du verset (« Et il y a des gens qui disent »)." }, "14:41"],
      prophete: [
        { titre: "Le malade qui a guéri", d: "maison", ref: "Muslim 2688",
          texte: "Le Prophète, " + PSL + ", est allé voir un musulman malade, devenu très faible. Il lui a demandé : « Est-ce que tu as demandé quelque chose à Allah ? » L'homme avait fait une invocation qui n'était pas bonne. Le Prophète lui a dit : « Pourquoi n'as-tu pas dit : Rabbana atina fi d-dunya hasanatan, wa fi l-akhirati hasanatan, wa qina 'adhaba n-nar ? » Il a fait cette invocation pour lui, et Allah l'a guéri." }
      ],
      compagnons: [
        { titre: "L'invocation préférée d'Anas", d: "lanternes", ref: "Muslim 2690",
          texte: "Qatada a demandé à Anas quelle invocation le Prophète faisait le plus souvent. Anas a répondu : « Rabbana atina fi d-dunya hasanatan… » Et à chaque fois qu'Anas faisait une invocation, il disait celle-là. Et quand il en faisait une autre, il ajoutait aussi celle-là !" }
      ],
      jeu: { type: "paires", q: "Relie chaque invocation à son sens.",
        items: [{ g: "Rabbana atina…", d: "lanternes", t: "Donne-nous du bien ici et dans l'au-delà" }, { g: "Rabbana ighfir li…", d: "maison", t: "Pardonne-moi, et à mes parents" }, { g: "Subhanaka…", d: "etoile1", t: "Gloire à Toi, ô Allah" }, { g: "Salli…", d: "coeur", t: "Honore Muhammad et sa famille" }],
        bravo: "Bravo ! Tu connais le sens des invocations." },
      quiz: [
        { q: "« Rabbana », ça veut dire…", c: ["notre Seigneur", "bonjour", "merci"], r: 0, e: "Rabbana veut dire : notre Seigneur." },
        { q: "Quand dit-on les invocations Rabbana ?", c: ["Assis, à la fin de la prière", "Au tout début, debout", "Pendant le ruku"], r: 0, e: "On les dit assis, à la fin de la prière, avant le salam." },
        { q: "Dans Rabbana ighfir li, on demande pardon pour…", c: ["soi, ses parents et les croyants", "personne", "seulement les animaux"], r: 0, e: "On demande pardon pour soi, pour ses parents et pour tous les croyants." }
      ],
      applique: "Je fais l'invocation Rabbana ighfir li pour mes parents.",
      defi: "Ce soir, dis Rabbana atina avec tes parents.",
      parent: ["Ce sont les deux « Rabbena » du programme de la Diyanet (versets 2:201 et 14:41), dits dans la dernière position assise.", "Muslim 2688 et 2690 : numéros sunnah.com (6835 et 6840 dans hadith-api).", "Le jeu reprend aussi Subhanaka et Salli (monde 7) : seuls les mots du début sont écrits, rien n'est lu par la voix de synthèse."]
    },
    {
      id: "t46", titre: "Al-Fatiha", court: "Al-Fatiha", decor: "livre", icone: "livre",
      but: "Al-Fatiha est la plus grande sourate du Coran, et on la récite à chaque rak'at. Elle a 7 versets. On va l'apprendre tranquillement, un verset à la fois.",
      coran: [
        { v: "1:5", d: "tapis", simple: "C'est Toi seul que nous adorons, et c'est à Toi seul que nous demandons de l'aide." },
        { v: "1:6", d: "chemin", simple: "Montre-nous le bon chemin." }
      ],
      memo: ["1:1", "1:2", "1:3", "1:4", "1:5", "1:6", "1:7"],
      prophete: [
        { titre: "Deux lumières", d: "etoile1", ref: "Muslim 806",
          texte: "Un jour, une porte du ciel s'est ouverte, et un ange est descendu sur la terre pour la première fois. Il a salué le Prophète, " + PSL + ", et lui a dit : « Réjouis-toi de deux lumières qu'aucun prophète n'a reçues avant toi : Al-Fatiha, et la fin de la sourate Al-Baqara. Chaque lettre que tu en réciteras te sera donnée. »" }
      ],
      compagnons: [
        { titre: "Le chef piqué par un scorpion", d: "desert", ref: "al-Bukhari 5007",
          texte: "Pendant un voyage, des compagnons se sont arrêtés près d'une tribu. Le chef venait d'être piqué par un scorpion. L'un des compagnons a récité Al-Fatiha pour lui, et le chef a guéri. Ils l'ont raconté au Prophète, qui a dit : « Comment savait-il qu'Al-Fatiha soigne ? »" }
      ],
      portrait: { nom: "Abu Sa'id al-Khudri", d: "desert", ref: "al-Bukhari 5007, 5015",
        texte: "Abu Sa'id al-Khudri était un compagnon du Prophète. Il était dans le voyage où Al-Fatiha a soigné le chef de la tribu, et il a raconté beaucoup de paroles du Prophète, comme celle sur Al-Ikhlas." },
      jeu: { type: "ordre", q: "Remets les versets d'Al-Fatiha dans l'ordre. Le récitant te les lira.",
        items: [{ v: "1:1" }, { v: "1:2" }, { v: "1:3" }, { v: "1:4" }, { v: "1:5" }, { v: "1:6" }, { v: "1:7" }],
        bravo: "Bravo ! Les 7 versets d'Al-Fatiha sont dans l'ordre.", rate: "Pas encore ce verset. Écoute bien la sourate, et cherche le verset suivant." },
      quiz: [
        { q: "Combien de versets a Al-Fatiha ?", c: ["7", "3", "4"], r: 0, e: "Al-Fatiha a 7 versets." },
        { q: "Quand récite-t-on Al-Fatiha ?", c: ["À chaque rak'at", "Une fois par an", "Jamais dans la prière"], r: 0, e: "On récite Al-Fatiha à chaque rak'at." },
        { q: "L'ange a appelé Al-Fatiha…", c: ["une lumière", "un secret", "une maison"], r: 0, e: "L'ange a parlé de deux lumières : Al-Fatiha et la fin d'Al-Baqara." }
      ],
      applique: "Je récite Al-Fatiha lentement, en pensant à son sens.",
      defi: "Apprends un nouveau verset d'Al-Fatiha chaque jour, et récite-le à tes parents.",
      parent: ["Muslim 806 : numéro sunnah.com (1877 dans hadith-api).", "al-Bukhari 5007 : la fin du hadith (le partage des moutons reçus) n'est pas racontée ; le Prophète a approuvé la récompense.", "Le sens d'Al-Fatiha est présenté verset par verset dans le monde 1."]
    },
    {
      id: "t47", titre: "An-Nas", court: "An-Nas", decor: "coeur", icone: "i-coeur",
      but: "An-Nas veut dire « les hommes ». Avec cette sourate, on demande à Allah de nous protéger des mauvaises pensées. Elle a 6 versets.",
      coran: [
        { v: "114:1", d: "coeur", simple: "Dis : je demande la protection d'Allah, le Seigneur de tous les hommes." },
        { v: "114:5", d: "coeur", simple: "Il nous protège de celui qui souffle de mauvaises idées dans le cœur des gens." }
      ],
      memo: ["114:1", "114:2", "114:3", "114:4", "114:5", "114:6"],
      prophete: [
        { titre: "Des versets merveilleux", d: "nuit4", ref: "Muslim 814",
          texte: "Le Prophète, " + PSL + ", a dit à Uqba ibn Amir : « Des versets merveilleux ont été révélés cette nuit, on n'en a jamais vu de pareils : Qul a'udhu bi rabbi l-falaq, et Qul a'udhu bi rabbi n-nas. »" }
      ],
      compagnons: [
        { titre: "Aïcha récitait pour lui", d: "lanternes", ref: "al-Bukhari 5016",
          texte: "Quand le Prophète était malade, il récitait Al-Falaq et An-Nas, puis il soufflait doucement sur lui. Aïcha raconte : quand il est devenu très malade, c'est moi qui les récitais pour lui, et je passais sa main sur lui, pour la bénédiction." }
      ],
      jeu: { type: "ordre", q: "Remets les versets d'An-Nas dans l'ordre. Le récitant te les lira.",
        items: [{ v: "114:1" }, { v: "114:2" }, { v: "114:3" }, { v: "114:4" }, { v: "114:5" }, { v: "114:6" }],
        bravo: "Bravo ! An-Nas est dans le bon ordre.", rate: "Pas encore ce verset. Écoute bien la sourate, et cherche le verset suivant." },
      quiz: [
        { q: "An-Nas veut dire…", c: ["les hommes", "la lune", "le feu"], r: 0, e: "An-Nas veut dire : les hommes." },
        { q: "Avec An-Nas, on demande à Allah…", c: ["de nous protéger des mauvaises pensées", "un jouet", "de la pluie"], r: 0, e: "On demande à Allah de nous protéger des mauvaises pensées." },
        { q: "Qui récitait An-Nas pour le Prophète malade ?", c: ["Aïcha", "Personne", "Un médecin"], r: 0, e: "C'était Aïcha." }
      ],
      applique: "Quand j'ai une mauvaise idée, je demande à Allah de me protéger.",
      defi: "Récite An-Nas par cœur à tes parents avant de dormir.",
      parent: ["Muslim 814 : numéro sunnah.com (1891 dans hadith-api).", "Le « mauvais conseiller » (114:4) est expliqué simplement comme « celui qui souffle de mauvaises idées », sans insister sur la peur."]
    },
    {
      id: "t48", titre: "Al-Falaq", court: "Al-Falaq", decor: "ciel0", icone: "i-soleil",
      but: "Al-Falaq veut dire « l'aube », quand la lumière arrive. On demande à Allah de nous protéger de tout ce qui est mauvais. Elle a 5 versets.",
      coran: [
        { v: "113:1", d: "ciel0", simple: "Dis : je demande la protection du Seigneur de l'aube, quand la lumière se lève." },
        { v: "113:3", d: "nuit2", simple: "Allah nous protège aussi quand il fait tout noir." }
      ],
      memo: ["113:1", "113:2", "113:3", "113:4", "113:5"],
      prophete: [
        { titre: "Le vent et le noir", d: "orage", ref: "Abu Dawud 1463",
          texte: "Uqba ibn Amir voyageait avec le Prophète, " + PSL + ". Tout à coup, un grand vent s'est levé et il a fait très noir. Le Prophète a récité Al-Falaq et An-Nas pour demander la protection d'Allah. Puis il a dit : « Uqba, demande la protection d'Allah avec ces deux sourates : rien ne protège autant qu'elles. »" }
      ],
      compagnons: [
        { titre: "Uqba les a gardées", d: "chemin", ref: "Abu Dawud 1463",
          texte: "Uqba a bien retenu la leçon. Il a raconté qu'il entendait aussi le Prophète réciter ces deux sourates quand il guidait la prière. Grâce à Uqba, nous savons combien elles sont précieuses." }
      ],
      portrait: { nom: "Uqba ibn Amir", d: "chemin", ref: "Muslim 814 ; Abu Dawud 1463",
        texte: "Uqba ibn Amir était un compagnon qui voyageait avec le Prophète. C'est à lui que le Prophète a parlé des versets merveilleux d'Al-Falaq et d'An-Nas." },
      jeu: { type: "ordre", q: "Remets les versets d'Al-Falaq dans l'ordre. Le récitant te les lira.",
        items: [{ v: "113:1" }, { v: "113:2" }, { v: "113:3" }, { v: "113:4" }, { v: "113:5" }],
        bravo: "Bravo ! Al-Falaq est dans le bon ordre. Tu as fini le monde Par cœur !", rate: "Pas encore ce verset. Écoute bien la sourate, et cherche le verset suivant." },
      quiz: [
        { q: "Al-Falaq veut dire…", c: ["l'aube", "la mer", "le soir"], r: 0, e: "Al-Falaq veut dire : l'aube." },
        { q: "Pendant le grand vent, le Prophète a récité…", c: ["Al-Falaq et An-Nas", "rien", "une chanson"], r: 0, e: "Il a récité Al-Falaq et An-Nas." },
        { q: "Combien de versets a Al-Falaq ?", c: ["5", "6", "3"], r: 0, e: "Al-Falaq a 5 versets." }
      ],
      applique: "Quand j'ai peur, je récite Al-Falaq et An-Nas.",
      defi: "Avant de dormir, récitez ensemble Al-Ikhlas, Al-Falaq et An-Nas.",
      parent: ["Abu Dawud 1463 : sahih selon al-Albani et Shu'ayb al-Arna'ut ; Zubair Ali Zai l'a jugé faible.", "Les versets 113:4 (celles qui soufflent sur les nœuds) et 113:5 (l'envieux) sont récités et traduits, mais pas expliqués aux enfants : à expliquer par les parents si l'enfant pose la question.", "Programme Diyanet : An-Nas puis Al-Falaq sont les dernières sourates apprises par cœur à 4-6 ans."]
    }
  ]
});

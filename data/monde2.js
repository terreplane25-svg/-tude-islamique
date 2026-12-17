/* Monde 2 - La maison aux cinq piliers : les actes d'adoration.
   Même format que data/monde1.js. Hadiths racontés avec des mots simples à partir du texte vérifié
   (sunnah.com / hadith-api) ; versets : clés de CORAN (data/versets.js). */
MONDES.push({
  id: "m2", titre: "La maison aux cinq piliers", sous: "Les actes d'adoration", couleur: "#d9822b",
  themes: [
    {
      id: "t7", titre: "Les cinq piliers", court: "Les cinq piliers", decor: "piliers", icone: "i-maison",
      but: "Une maison tient debout grâce à ses piliers. L'islam aussi a cinq piliers. Viens construire la maison !",
      coran: [
        { v: "98:5", d: "tapis", simple: "Allah nous demande de L'adorer, Lui seul, de faire la prière, et de donner l'aumône aux pauvres." },
        { v: "3:18", d: "etoile1", simple: "Allah dit qu'il n'y a pas d'autre dieu que Lui. Il est juste, puissant et sage." }
      ],
      prophete: [
        { titre: "Bâti sur cinq piliers", d: "piliers", ref: "al-Bukhari 8",
          texte: "Le Prophète, " + PSL + ", a dit que l'islam est bâti sur cinq piliers : dire qu'il n'y a pas d'autre dieu qu'Allah et que Muhammad est Son messager ; faire la prière ; donner la zakat ; faire le pèlerinage ; et jeûner pendant le Ramadan." }
      ],
      compagnons: [
        { titre: "La promesse de Jarir", d: "maison", ref: "al-Bukhari 57",
          texte: "Un compagnon, Jarir, a fait une promesse au Prophète : bien faire la prière, donner la zakat, et être sincère avec tous les musulmans." }
      ],
      generations: [],
      portrait: { nom: "Jarir ibn Abdillah", d: "lanternes", ref: "al-Bukhari 57",
        texte: "Jarir ibn Abdillah était un compagnon du Prophète. Il a promis trois belles choses : prier, donner, et être sincère avec tout le monde. Être sincère, c'est dire la vérité et vouloir du bien aux autres." },
      jeu: { type: "piliers", q: "Touche les cinq piliers de l'islam pour construire la maison.",
        items: [{ t: "Le témoignage", v: 1 }, { t: "Regarder la télé", v: 0 }, { t: "La prière", v: 1 }, { t: "La zakat", v: 1 }, { t: "Manger des bonbons", v: 0 }, { t: "Le jeûne du Ramadan", v: 1 }, { t: "Le pèlerinage", v: 1 }],
        bravo: "Bravo ! La maison tient debout sur ses cinq piliers." },
      quiz: [
        { q: "Combien l'islam a-t-il de piliers ?", c: ["Trois", "Cinq", "Dix"], r: 1, e: "L'islam a cinq piliers." },
        { q: "Lequel est un pilier de l'islam ?", c: ["La prière", "Le football", "Le dessin"], r: 0, e: "La prière est un pilier de l'islam." },
        { q: "Qu'a promis Jarir au Prophète ?", c: ["De prier, de donner et d'être sincère", "De courir très vite", "De ne plus parler"], r: 0, e: "Jarir a promis de prier, de donner, et d'être sincère avec tous." }
      ],
      applique: "Je suis sincère : je dis la vérité et je veux du bien aux autres.",
      defi: "Dessine une maison avec cinq piliers, et écris le nom d'un pilier sur chacun, avec un parent.",
      parent: ["al-Bukhari 8 cite le pèlerinage avant le jeûne ; d'autres versions donnent un autre ordre. Le jeu ne demande donc aucun ordre.", "Coran 3:18 cite aussi les anges et les savants : l'explication simple n'en parle pas."]
    },
    {
      id: "t8", titre: "Les ablutions", court: "Les ablutions", decor: "fontaine", icone: "goutte",
      but: "Avant la prière, on se lave d'une façon spéciale : ce sont les ablutions. Viens à la fontaine !",
      coran: [
        { v: "5:6", d: "fontaine", simple: "Avant la prière, on lave le visage, puis les mains et les bras jusqu'aux coudes. On passe les mains mouillées sur la tête, et on lave les pieds. Allah veut nous rendre propres, sans nous compliquer la vie." }
      ],
      prophete: [
        { titre: "La moitié de la foi", d: "fontaine", ref: "Muslim 223",
          texte: "Le Prophète, " + PSL + ", a dit que la pureté est la moitié de la foi. Il a dit aussi que la prière est une lumière." }
      ],
      compagnons: [
        { titre: "Uthman montre les gestes", d: "fontaine", ref: "al-Bukhari 159",
          texte: "Uthman a demandé de l'eau pour montrer les ablutions du Prophète. Il s'est lavé les mains. Il s'est rincé la bouche et le nez. Il a lavé son visage, puis ses bras jusqu'aux coudes. Il a passé ses mains mouillées sur sa tête. Enfin, il a lavé ses pieds jusqu'aux chevilles." }
      ],
      generations: [],
      portrait: { nom: "Uthman ibn Affan", d: "lanternes", ref: "al-Bukhari 159",
        texte: "Uthman ibn Affan était un compagnon du Prophète. Il voulait que les gens apprennent bien. Alors il a montré les gestes des ablutions, un par un, pour qu'on puisse les refaire comme le Prophète." },
      jeu: { type: "ordre", q: "Remets les ablutions dans l'ordre du verset",
        items: [{ i: "i-miroir", t: "Le visage" }, { i: "i-main", t: "Les mains et les bras" }, { i: "i-bonnet", t: "La tête" }, { i: "i-pas", t: "Les pieds" }],
        bravo: "Bravo ! Le visage, les mains et les bras, la tête, puis les pieds : c'est le bon ordre." },
      quiz: [
        { q: "Quand fait-on les ablutions ?", c: ["Avant la prière", "Après le dîner", "Jamais"], r: 0, e: "On fait les ablutions avant la prière." },
        { q: "Que lave-t-on à la fin ?", c: ["Le visage", "Les pieds", "Les mains"], r: 1, e: "On lave les pieds à la fin." },
        { q: "Qui a montré les gestes du Prophète ?", c: ["Uthman", "Personne", "Un oiseau"], r: 0, e: "C'est Uthman qui a montré les gestes." }
      ],
      applique: "Je fais mes ablutions calmement, une partie après l'autre.",
      defi: "Fais tes ablutions avec un parent, en suivant les étapes.",
      parent: ["Coran 5:6 est un long verset : il parle aussi du grand lavage et des ablutions sèches (tayammum). L'explication simple ne garde que les quatre gestes.", "Les détails changent selon l'école (nombre de fois, gestes ajoutés par la Sunna, ce qui annule les ablutions) : à voir avec une personne de savoir.", "al-Bukhari 159 : Uthman fait certains gestes trois fois ; la leçon ne donne pas de nombre."]
    },
    {
      id: "t9", titre: "Les cinq prières", court: "Les cinq prières", decor: "ciel2", icone: "soleil",
      but: "Chaque jour, on prie cinq fois. Chaque prière a son moment : l'aube, le midi, l'après-midi, le coucher du soleil et la nuit. Suis le soleil !",
      coran: [
        { v: "4:103", d: "ciel1", simple: "La prière a des heures précises. Quand l'heure arrive, on prie. Et après la prière, on continue à se souvenir d'Allah." }
      ],
      prophete: [
        { titre: "Une rivière devant la porte", d: "jardin", ref: "al-Bukhari 528",
          texte: "Le Prophète, " + PSL + ", a demandé : « Si une rivière coulait devant ta porte, et que tu t'y lavais cinq fois par jour, resterait-il de la saleté sur toi ? » On a répondu : « Non, plus du tout. » Il a dit : « C'est comme les cinq prières : avec elles, Allah efface les fautes. »" },
        { titre: "Priez comme moi", d: "maison", ref: "al-Bukhari 631",
          texte: "Des jeunes sont restés vingt jours avec le Prophète pour apprendre. Il était très doux avec eux. Quand leur famille leur a manqué, il leur a dit de rentrer chez eux pour l'enseigner aux leurs. Et il a dit : « Priez comme vous m'avez vu prier. »" }
      ],
      compagnons: [
        { titre: "La question d'Abdullah", d: "ciel1", ref: "al-Bukhari 527",
          texte: "Le compagnon Abdullah ibn Mas'ud a demandé au Prophète quelle action Allah aime le plus. Il a répondu : « La prière faite à son heure. » Abdullah a demandé encore, et le Prophète a répondu : « Être bon avec ses parents. »" }
      ],
      generations: [
        { titre: "Urwa et l'heure de la prière", d: "ciel2", ref: "al-Bukhari 521",
          texte: "Un jour, Umar ibn Abd al-Aziz a retardé la prière. Urwa est venu lui rappeler que les heures de la prière ont été enseignées au Prophète, une par une. Umar lui a demandé d'en être bien sûr, et Urwa lui a donné sa source." }
      ],
      portrait: { nom: "Urwa ibn az-Zubayr", d: "livre", ref: "al-Bukhari 521",
        texte: "Urwa ibn az-Zubayr a vécu après les compagnons. Il avait appris auprès d'eux, et aussi auprès d'Aïcha. Il connaissait bien la prière, et il a osé donner un bon conseil, avec respect." },
      jeu: { type: "paires", q: "Relie chaque prière à son moment de la journée.",
        items: [{ g: "Al-Fajr", d: "ciel0", t: "L'aube" }, { g: "Az-Zuhr", d: "ciel1", t: "Le midi" }, { g: "Al-Asr", d: "ciel2", t: "L'après-midi" }, { g: "Al-Maghrib", d: "ciel3", t: "Le coucher du soleil" }, { g: "Al-Isha", d: "ciel4", t: "La nuit" }],
        bravo: "Bravo ! Tu connais les cinq prières et leurs moments." },
      quiz: [
        { q: "Combien de prières fait-on chaque jour ?", c: ["Deux", "Cinq", "Vingt"], r: 1, e: "On fait cinq prières chaque jour." },
        { q: "Quelle prière fait-on au coucher du soleil ?", c: ["Al-Maghrib", "Al-Fajr", "Az-Zuhr"], r: 0, e: "Au coucher du soleil, c'est Al-Maghrib." },
        { q: "Quelle action Allah aime-t-il le plus ?", c: ["La prière à son heure", "Dormir tard", "Crier fort"], r: 0, e: "Allah aime la prière faite à son heure." }
      ],
      applique: "Quand c'est l'heure de la prière, j'arrête de jouer et je vais prier.",
      defi: "Choisis une prière et faites-la ensemble, à l'heure, en famille.",
      parent: ["Les moments sont simplifiés (« l'après-midi » pour Al-Asr) ; les heures exactes dépendent du lieu et de la saison.", "La parole d'Umar tirée du Muwatta (n° 6) prévue au dossier est jugée faible (mauquf da'if, Salim al-Hilali) : remplacée par al-Bukhari 527.", "al-Bukhari 521 parle de l'ange Gabriel qui enseigne les heures : la leçon ne le raconte pas.", "al-Bukhari 527 cite ensuite une troisième action ; la leçon s'arrête aux deux premières."]
    },
    {
      id: "tp", titre: "Comment on prie", court: "Comment on prie", decor: "tapis", icone: "i-tapis",
      but: "Le Prophète a appris aux gens comment prier. Aujourd'hui, on apprend les gestes de la prière, pas à pas, calmement.",
      coran: [
        { v: "22:77", d: "tapis", simple: "Allah nous dit : inclinez-vous, prosternez-vous, adorez votre Seigneur, et faites le bien." },
        { v: "23:1", d: "jardin", simple: "Les croyants sont heureux et réussissent." },
        { v: "23:2", d: "lanternes", simple: "Ce sont ceux qui prient avec humilité : ils sont calmes, et ils pensent à Allah." }
      ],
      prophete: [
        { titre: "Comment priait le Prophète", d: "tapis", ref: "Muslim 498",
          texte: "Aïcha a raconté que le Prophète, " + PSL + ", commençait la prière en disant « Allahu akbar », puis il récitait Al-Fatiha. Il s'inclinait, la tête au niveau du dos. Il se relevait bien droit avant de se prosterner. Entre deux prosternations, il s'asseyait. Et il finissait la prière par le salam." }
      ],
      compagnons: [
        { titre: "Retourne prier !", d: "maison", ref: "al-Bukhari 757",
          texte: "Un homme a prié très vite. Le Prophète lui a dit : « Retourne prier, car tu n'as pas prié. » C'est arrivé trois fois. Alors l'homme a dit : « Apprends-moi. » Le Prophète lui a appris : dire « Allahu akbar », réciter du Coran, s'incliner calmement, se relever bien droit, se prosterner calmement, s'asseoir calmement. Et faire pareil dans toute la prière." }
      ],
      generations: [],
      jeu: { type: "ordre", q: "Remets les gestes de la prière dans l'ordre",
        items: [{ i: "p-takbir", t: "Allahu akbar" }, { i: "livre", t: "Réciter Al-Fatiha" }, { i: "p-ruku", t: "S'incliner" }, { i: "p-debout", t: "Se relever" }, { i: "p-sujud", t: "Se prosterner" }, { i: "p-assis", t: "S'asseoir" }],
        bravo: "Bravo ! Tu connais les gestes d'une unité de prière. À la fin de la prière, on dit le salam." },
      quiz: [
        { q: "Comment commence-t-on la prière ?", c: ["En disant « Allahu akbar »", "En chantant", "En courant"], r: 0, e: "On commence la prière en disant « Allahu akbar »." },
        { q: "Comment faut-il prier ?", c: ["Calmement, sans se presser", "Le plus vite possible", "En parlant aux autres"], r: 0, e: "Le Prophète a appris à prier calmement, sans se presser." },
        { q: "Combien d'unités a la prière du Fajr ?", c: ["Deux", "Quatre", "Dix"], r: 0, e: "La prière du Fajr a deux unités. Al-Maghrib en a trois, et les trois autres en ont quatre." }
      ],
      applique: "Je prie calmement : je ne me presse pas.",
      defi: "Priez ensemble deux unités, lentement. Un parent dit chaque geste à voix haute.",
      parent: ["Thème ajouté à la demande du parent. Il ne garde que ce qui est commun à toutes les écoles (Muslim 498, al-Bukhari 757).", "Pas abordés, car ils changent selon l'école : la position et le lever des mains, ce qu'on dit dans chaque position, la façon de s'asseoir, la récitation derrière l'imam.", "Nombre d'unités (Fajr 2, Zuhr 4, Asr 4, Maghrib 3, Isha 4) : accord de toutes les écoles.", "Les gestes sont montrés par des flèches sur un tapis, sans personne : c'est au parent de les montrer en vrai."]
    },
    {
      id: "t10", titre: "Le Ramadan", court: "Le Ramadan", decor: "ramadan", icone: "i-lune",
      but: "Ramadan est un mois spécial. Les grands jeûnent : ils ne mangent pas et ne boivent pas, de l'aube au coucher du soleil. Les petits enfants n'y sont pas obligés.",
      coran: [
        { v: "2:183", d: "ramadan", simple: "Allah a demandé aux croyants de jeûner, comme aux croyants d'avant. Le jeûne aide à faire attention et à bien se conduire." },
        { v: "2:185", d: "livre", simple: "Le Coran est descendu pendant le mois de Ramadan. Celui qui est malade ou en voyage peut jeûner plus tard. Allah veut nous rendre la vie facile." }
      ],
      prophete: [
        { titre: "Une protection", d: "ramadan", ref: "al-Bukhari 1904",
          texte: "Le Prophète, " + PSL + ", a dit que le jeûne est une protection. Celui qui jeûne ne se dispute pas. Si quelqu'un veut se disputer avec lui, il dit calmement : « Je jeûne. » Celui qui jeûne a deux joies : quand il mange le soir, et quand il rencontrera Allah." },
        { titre: "Le repas de l'aube", d: "ciel0", ref: "al-Bukhari 1923",
          texte: "Le Prophète a dit : « Prenez le repas de l'aube, le souhour, car il y a en lui une bénédiction. »" }
      ],
      compagnons: [
        { titre: "Les jouets en laine", d: "laine", ref: "al-Bukhari 1960",
          texte: "Ar-Rubayyi a raconté qu'au temps du Prophète, on jeûnait le jour de Achoura, et que les enfants essayaient aussi. On leur fabriquait des jouets en laine. Si un enfant pleurait parce qu'il avait faim, on lui donnait un jouet, jusqu'au repas du soir." }
      ],
      generations: [],
      portrait: { nom: "Ar-Rubayyi bint Mu'awwidh", d: "laine", ref: "al-Bukhari 1960",
        texte: "Ar-Rubayyi bint Mu'awwidh était une compagnonne du Prophète. Avec les autres, elle prenait soin des enfants qui apprenaient à jeûner : elle les occupait avec des jouets, avec patience et gentillesse." },
      jeu: { type: "attrape", q: "Prépare la table du soir : touche chaque bon aliment.",
        items: [{ d: "i-datte", t: "les dattes" }, { d: "goutte", t: "l'eau" }, { d: "i-soupe", t: "la soupe" }, { d: "i-pain", t: "le pain" }, { d: "i-pomme", t: "les fruits" }],
        bravo: "Bravo ! La table est prête. C'est l'heure de rompre le jeûne." },
      quiz: [
        { q: "Pendant quel mois les grands jeûnent-ils ?", c: ["Ramadan", "Les vacances", "Le mois de la neige"], r: 0, e: "Les grands jeûnent pendant le mois de Ramadan." },
        { q: "Comment s'appelle le repas de l'aube ?", c: ["Le souhour", "Le goûter", "Le pique-nique"], r: 0, e: "Le repas de l'aube s'appelle le souhour." },
        { q: "Les petits enfants doivent-ils jeûner ?", c: ["Oui, tout le mois", "Non, ils n'y sont pas obligés", "Oui, deux mois"], r: 1, e: "Non, les petits enfants n'y sont pas obligés. Ils peuvent essayer un peu, avec leurs parents." }
      ],
      applique: "Si quelqu'un veut se disputer avec moi, je reste calme.",
      defi: "Fabrique un petit jouet avec de la laine ou du tissu, avec un parent.",
      parent: ["Les jeunes enfants ne sont pas obligés de jeûner : la leçon et le quiz le disent clairement.", "al-Bukhari 1960 parle du jeûne du jour de Achoura, pas du Ramadan : la leçon le précise.", "Coran 2:184 (compensation, cas particuliers) n'est pas présenté : seulement 2:183 et 2:185.", "al-Bukhari 1904 : la partie sur la vie de couple n'est pas racontée."]
    },
    {
      id: "t11", titre: "Donner et partager", court: "Donner et partager", decor: "epis", icone: "graine",
      but: "Quand on donne, Allah nous rend encore plus. Une petite graine peut devenir un grand champ ! Viens voir.",
      coran: [
        { v: "2:261", d: "epis", simple: "Celui qui donne pour Allah est comme une graine qui donne sept épis, et chaque épi a cent grains. Allah multiplie la récompense." }
      ],
      prophete: [
        { titre: "Les deux anges", d: "soleil", ref: "al-Bukhari 1442",
          texte: "Le Prophète, " + PSL + ", a dit que chaque jour, deux anges descendent. L'un demande à Allah de donner encore plus à celui qui donne. L'autre demande que celui qui garde tout pour lui perde ce qu'il garde." },
        { titre: "Ne garde pas tout", d: "dattes", ref: "al-Bukhari 1433",
          texte: "Le Prophète a dit à Asma : « Ne garde pas ton argent pour toi seule, sinon Allah retiendra aussi Ses bienfaits pour toi. »" }
      ],
      compagnons: [
        { titre: "Une seule datte", d: "dattes", ref: "al-Bukhari 1418",
          texte: "Une maman est venue chez Aïcha avec ses deux filles. Aïcha n'avait qu'une seule datte, et elle l'a donnée. La maman l'a partagée entre ses filles, sans en manger. Le Prophète a dit que celui qui est bon avec ses filles en sera protégé du feu." }
      ],
      generations: [],
      portrait: { nom: "Aïcha", d: "dattes", ref: "al-Bukhari 1418",
        texte: "Aïcha, l'épouse du Prophète, donnait même quand elle avait très peu. Ce jour-là, elle n'avait qu'une seule datte, et elle l'a donnée." },
      jeu: { type: "partage", q: "Partage les six dattes en parts égales dans les trois bols.", n: 6, bols: 3,
        bravo: "Bravo ! Chaque bol a deux dattes. C'est un partage juste.",
        trop: "Attends ! Ce bol en a déjà plus. Donne d'abord aux autres bols." },
      quiz: [
        { q: "Combien d'épis donne la graine du verset ?", c: ["Un", "Sept", "Cent"], r: 1, e: "Elle donne sept épis, et chaque épi a cent grains." },
        { q: "Combien de dattes Aïcha avait-elle ?", c: ["Une seule", "Dix", "Cent"], r: 0, e: "Elle n'avait qu'une datte, et elle l'a donnée." },
        { q: "Quand on donne pour Allah…", c: ["Il nous rend encore plus", "on perd tout", "personne ne le sait"], r: 0, e: "Allah rend encore plus à celui qui donne." }
      ],
      applique: "Je partage mon goûter avec mon frère ou ma sœur.",
      defi: "Remplissez ensemble une boîte de dons : jouets, vêtements ou nourriture, pour ceux qui en ont besoin.",
      parent: ["Aïcha et le grain de raisin (Muwatta 1846, prévu au dossier) est rapporté sans chaîne complète et jugé faible (mauquf da'if, Salim al-Hilali) : retiré. Seul al-Bukhari 1418 est gardé.", "al-Bukhari 1442 parle des anges : texte seulement, aucune image."]
    },
    {
      id: "t12", titre: "Le pèlerinage", court: "Le pèlerinage", decor: "caravane", icone: "i-kaaba",
      but: "Le pèlerinage, c'est un grand voyage vers La Mecque, pour adorer Allah. Des gens arrivent du monde entier. Prépare ta caravane !",
      coran: [
        { v: "22:27", d: "caravane", simple: "Allah a dit d'appeler les gens au pèlerinage. Ils viendront à pied ou sur leur monture, par tous les chemins, même de très loin." }
      ],
      prophete: [
        { titre: "Revenir tout neuf", d: "kaaba", ref: "al-Bukhari 1521",
          texte: "Le Prophète, " + PSL + ", a dit que celui qui fait le pèlerinage pour Allah, sans faire de mal, revient pur, comme le jour où il est né." }
      ],
      compagnons: [
        { titre: "Umar et la Pierre noire", d: "kaaba", ref: "al-Bukhari 1597",
          texte: "Umar s'est approché de la Pierre noire et l'a embrassée. Il a dit : « Je sais que tu es une pierre. Tu ne peux faire ni bien ni mal. Si je n'avais pas vu le Prophète t'embrasser, je ne t'aurais pas embrassée. »" }
      ],
      generations: [],
      portrait: { nom: "Umar ibn al-Khattab", d: "lanternes", ref: "al-Bukhari 1597",
        texte: "Umar ibn al-Khattab était un compagnon du Prophète. Il savait que seul Allah peut aider. S'il a embrassé la Pierre noire, c'est seulement pour faire comme le Prophète." },
      jeu: { type: "caravane", q: "Guide la caravane jusqu'à La Mecque : touche l'oasis suivante sur le chemin.",
        depart: [90, 420], points: [[330, 300], [560, 120], [610, 400], [880, 230], [1060, 430], [1180, 90], [1380, 250]], route: [0, 3, 4, 6],
        bravo: "Bravo ! La caravane est arrivée à La Mecque.", rate: "Ce n'est pas sur le chemin. Suis les pointillés." },
      quiz: [
        { q: "Vers quelle ville va-t-on pour le pèlerinage ?", c: ["La Mecque", "Paris", "Genève"], r: 0, e: "Le pèlerinage se fait à La Mecque." },
        { q: "Qu'a dit Umar à la Pierre noire ?", c: ["Tu es une pierre, tu ne peux faire ni bien ni mal", "Tu es magique", "Tu sais parler"], r: 0, e: "Umar savait que seul Allah peut aider." },
        { q: "Après un bon pèlerinage, on revient…", c: ["pur, comme un bébé", "fâché", "fatigué pour toujours"], r: 0, e: "On revient pur, comme le jour où on est né." }
      ],
      applique: "Je fais comme le Prophète, parce que je l'aime.",
      defi: "Cherchez La Mecque sur une carte ou un globe, et regardez le chemin depuis chez vous.",
      parent: ["Les dessins montrent la Kaaba et des caravanes de loin, sans personne.", "al-Bukhari 1521 : la partie sur la vie de couple n'est pas racontée."]
    }
  ]
});

/* Monde 7 - La prière pas à pas, selon l'école hanafite.
   Même format que data/monde1.js, avec deux étapes en plus :
   - tableau : [{ titre, cols, lignes, note, lire, ref }]
   - paroles : [{ titre, moment, ar, tr, fr, d, ref }] (ar = texte arabe du portail officiel du Diyanet, namaz.diyanet.gov.tr,
     « Sureler ve dualar », partie « Hanefilere göre » ; tr = prononciation ; fr = sens).
   Les textes qui sont des versets (Al-Fatiha, Al-Kawthar, Rabbana…) passent par l'étape Coran, récités par Al-Husary.
   Aucune personne n'est dessinée : les positions sont montrées par des flèches. */
MONDES.push({
  id: "m7", titre: "La prière pas à pas", sous: "Selon l'école hanafite", couleur: "#2f9e62",
  themes: [
    {
      id: "t37", titre: "Combien de rak'at ?", court: "Les rak'at", decor: "tapis", icone: "i-tapis",
      but: "Chaque prière a un nombre de rak'at. Une rak'at, c'est : debout, s'incliner, puis deux prosternations. Apprenons combien on en fait à chaque prière !",
      coran: [
        { v: "20:14", d: "tapis", simple: "Allah dit : c'est Moi, Allah. Adore-Moi, et fais la prière pour te souvenir de Moi." }
      ],
      tableau: [
        { titre: "Les cinq prières", cols: ["Prière", "Sunna avant", "Obligatoire", "Sunna après"],
          lignes: [["Al-Fajr (l'aube)", "2", "2", "–"], ["Az-Zuhr (le midi)", "4", "4", "2"], ["Al-Asr (l'après-midi)", "4", "4", "–"], ["Al-Maghrib (le coucher du soleil)", "–", "3", "2"], ["Al-Isha (la nuit)", "4", "4", "2, puis le witr : 3"]],
          note: "Les rak'at obligatoires sont les mêmes pour tous les musulmans : 2, 4, 4, 3, 4.",
          lire: "Al-Fajr : deux rak'at de sunna, puis deux obligatoires. Az-Zuhr : quatre de sunna, quatre obligatoires, puis deux de sunna. Al-Asr : quatre de sunna, puis quatre obligatoires. Al-Maghrib : trois obligatoires, puis deux de sunna. Al-Isha : quatre de sunna, quatre obligatoires, deux de sunna, puis les trois rak'at du witr.",
          ref: "Encyclopédie islamique TDV, article « Rek'at » (avis hanafite)" }
      ],
      prophete: [
        { titre: "Cinq bains par jour", d: "fontaine", ref: "al-Bukhari 528",
          texte: "Le Prophète, " + PSL + ", a demandé : « Si une rivière passait devant votre porte, et que vous vous y laviez cinq fois par jour, resterait-il de la saleté sur vous ? » Ils ont dit : « Non, plus rien. » Il a dit : « C'est comme les cinq prières : avec elles, Allah efface les fautes. »" },
        { titre: "Priez comme vous m'avez vu prier", d: "tapis", ref: "al-Bukhari 631",
          texte: "Le Prophète a dit : « Priez comme vous m'avez vu prier. » C'est pour ça que les compagnons regardaient bien comment il priait, et qu'ils l'ont appris aux autres." }
      ],
      compagnons: [
        { titre: "Vingt jours pour apprendre", d: "chemin", ref: "al-Bukhari 631",
          texte: "Malik ibn al-Huwayrith et ses amis étaient des jeunes. Ils sont restés vingt jours chez le Prophète pour apprendre. Il était très doux avec eux. Quand il a vu que leur famille leur manquait, il leur a dit : « Rentrez chez vous, et enseignez-leur. Priez comme vous m'avez vu prier. »" }
      ],
      portrait: { nom: "Malik ibn al-Huwayrith", d: "chemin", ref: "al-Bukhari 631",
        texte: "Malik ibn al-Huwayrith était un jeune compagnon. Il a appris la prière auprès du Prophète en vingt jours, puis il est rentré l'enseigner à sa famille." },
      jeu: { type: "paires", q: "Relie chaque prière à son nombre de rak'at obligatoires.",
        items: [{ g: "Al-Fajr", d: "ciel0", t: "2 rak'at" }, { g: "Az-Zuhr", d: "ciel1", t: "4 rak'at" }, { g: "Al-Maghrib", d: "ciel3", t: "3 rak'at" }, { g: "Al-Isha", d: "ciel4", t: "4 rak'at, puis le witr" }],
        bravo: "Bravo ! Tu connais les rak'at obligatoires." },
      quiz: [
        { q: "Combien de rak'at obligatoires à Al-Fajr ?", c: ["2", "4", "3"], r: 0, e: "Al-Fajr a deux rak'at obligatoires." },
        { q: "Combien de rak'at obligatoires à Al-Maghrib ?", c: ["3", "2", "4"], r: 0, e: "Al-Maghrib a trois rak'at obligatoires." },
        { q: "Après Al-Isha, on prie aussi…", c: ["le witr", "Al-Fajr", "rien"], r: 0, e: "Après Al-Isha, on prie le witr : trois rak'at." }
      ],
      applique: "Avant chaque prière, je dis combien de rak'at je vais faire.",
      defi: "Aujourd'hui, à chaque prière, dis à tes parents combien de rak'at obligatoires on fait.",
      parent: ["Nombres de rak'at selon l'école hanafite (encyclopédie TDV, article « Rek'at ») : sunna mu'akkada avant Al-Fajr (2), avant Az-Zuhr (4), après Az-Zuhr, Al-Maghrib et Al-Isha (2) ; sunna non mu'akkada avant Al-Asr et Al-Isha (4). Le witr (3 rak'at) est wajib chez les hanafites.", "Les rak'at obligatoires (2, 4, 4, 3, 4) sont les mêmes dans toutes les écoles ; les sunnas et le witr varient selon l'école."]
    },
    {
      id: "t38", titre: "Debout : commencer la prière", court: "Commencer", decor: "p-debout", icone: "p-takbir",
      but: "La prière commence debout, tourné vers la Kaaba. On dit Allahu akbar, puis on récite. Voyons quoi, et dans quel ordre.",
      coran: [
        { v: "16:98", d: "livre", simple: "Avant de lire le Coran, on demande à Allah de nous protéger du Diable : c'est A'oudhou billah." },
        { v: "108:1", d: "etoile1", simple: "Après Al-Fatiha, on récite une petite sourate. Par exemple Al-Kawthar : Allah a donné au Prophète beaucoup de bien…" },
        { v: "108:2", d: "tapis", simple: "…alors prie pour ton Seigneur, et fais le sacrifice." },
        { v: "108:3", d: "etoile1", simple: "Celui qui déteste le Prophète, c'est lui qui n'aura rien de bon." }
      ],
      paroles: [
        { titre: "L'intention", moment: "avant de commencer", d: "p-debout", ref: "Diyanet, portail de la prière",
          fr: "Debout, tourné vers la Kaaba, on décide dans son cœur quelle prière on fait, pour Allah. Par exemple : la prière obligatoire d'Al-Fajr." },
        { titre: "Allahu akbar", moment: "pour commencer", ar: "اَللّٰهُ اَكْبَرُ", tr: "Allâhou akbar", d: "p-takbir", ref: "Diyanet, portail de la prière",
          fr: "Allah est le plus grand. En le disant, on lève les mains, puis on les pose l'une sur l'autre." },
        { titre: "Subhanaka", moment: "debout, au début de la 1re rak'at", ar: "سُبْحَانَكَ اَللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالٰى جَدُّكَ وَلاَ اِلٰهَ غَيْرُكَ", tr: "Soubhânaka llâhoumma wa bihamdika, wa tabâraka smouka, wa ta'âlâ jaddouka, wa lâ ilâha ghayrouk", d: "i-sub", ref: "Diyanet ; Abu Dawud 776",
          fr: "Gloire à Toi, ô Allah, et louange à Toi. Ton nom est béni, Ta grandeur est très haute, et il n'y a pas d'autre dieu que Toi." },
        { titre: "A'oudhou… Bismillah", moment: "debout, avant Al-Fatiha", tr: "A'oudhou billâhi mina ch-chaytâni r-rajîm. Bismillâhi r-rahmâni r-rahîm", d: "i-bism", ref: "Diyanet (Eûzü-besmele) ; Coran 16:98 et 1:1",
          fr: "Je demande à Allah de me protéger du Diable maudit. Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
        { titre: "Al-Fatiha, puis une sourate", moment: "debout", d: "livre", ref: "Diyanet ; al-Bukhari 756",
          fr: "On récite Al-Fatiha, puis une autre sourate, comme Al-Kawthar ou Al-Ikhlas. Tu as appris Al-Fatiha dans le premier monde !" }
      ],
      prophete: [
        { titre: "Sans Al-Fatiha, pas de prière", d: "livre", ref: "al-Bukhari 756",
          texte: "Le Prophète, " + PSL + ", a dit : celui qui ne récite pas Al-Fatiha dans sa prière, sa prière ne compte pas. C'est pour ça qu'on la récite à chaque rak'at." },
        { titre: "Il commençait par Subhanaka", d: "tapis", ref: "Abu Dawud 776",
          texte: "Aïcha raconte que lorsque le Prophète commençait sa prière, il disait : « Subhanaka Allahumma wa bihamdika, wa tabaraka smuka, wa ta'ala jadduka, wa la ilaha ghayruk. »" }
      ],
      compagnons: [
        { titre: "Umar le disait à voix haute", d: "lanternes", ref: "Muslim 399",
          texte: "Umar ibn al-Khattab disait parfois Subhanaka à voix haute au début de la prière, pour que les gens derrière lui l'apprennent." }
      ],
      portrait: { nom: "Umar ibn al-Khattab", d: "lanternes", ref: "Muslim 399",
        texte: "Umar était un grand compagnon du Prophète, et le deuxième calife après Abu Bakr. Il guidait souvent la prière, et il aidait les gens à bien l'apprendre." },
      jeu: { type: "ordre", q: "Remets le début de la prière dans l'ordre.",
        items: [{ i: "p-takbir", t: "Allahu akbar" }, { i: "i-sub", t: "Subhanaka" }, { i: "i-bism", t: "A'oudhou… Bismillah" }, { i: "livre", t: "Al-Fatiha" }, { i: "etoile", t: "Une sourate" }],
        bravo: "Bravo ! Allahu akbar, Subhanaka, A'oudhou et Bismillah, Al-Fatiha, puis une sourate." },
      quiz: [
        { q: "Que dit-on pour commencer la prière ?", c: ["Allahu akbar", "Bonjour", "Amin"], r: 0, e: "On commence en disant : Allahu akbar." },
        { q: "Qu'est-ce qu'on récite juste après Allahu akbar ?", c: ["Subhanaka", "At-Tahiyyat", "Le salam"], r: 0, e: "Au début, on récite Subhanaka." },
        { q: "Quelle sourate récite-t-on à chaque rak'at ?", c: ["Al-Fatiha", "Al-Baqara", "Aucune"], r: 0, e: "On récite Al-Fatiha à chaque rak'at." }
      ],
      applique: "Je récite Subhanaka avec mes parents, doucement, mot par mot.",
      defi: "Apprends Subhanaka par cœur avec tes parents cette semaine.",
      parent: ["Subhanaka : texte du Diyanet (partie hanafite). Le Diyanet ajoute entre parenthèses « wa jalla thana'uk », qui n'est pas affiché ici.", "Muslim 399 (numéro sunnah.com ; 892 dans hadith-api) : la chaîne entre Abda et Umar est discutée par les savants ; la formule est aussi rapportée du Prophète par Abu Dawud 776, sahih selon al-Albani.", "A'oudhou : aucune source officielle avec le texte arabe n'a été lue, il est donc montré seulement en prononciation.", "Diyanet : position des mains différente pour les hommes (sous le nombril) et pour les femmes (sur la poitrine)."]
    },
    {
      id: "t39", titre: "S'incliner et se prosterner", court: "Ruku et sujud", decor: "p-sujud", icone: "p-ruku",
      but: "Dans chaque rak'at, on s'incline une fois et on se prosterne deux fois. À chaque position, on dit une belle parole pour Allah.",
      coran: [
        { v: "56:96", d: "p-ruku", simple: "Glorifie le nom de ton Seigneur, l'Immense. En s'inclinant, on dit justement : Subhana rabbiya l-'azim." },
        { v: "87:1", d: "p-sujud", simple: "Glorifie le nom de ton Seigneur, le Très-Haut. En se prosternant, on dit : Subhana rabbiya l-a'la." }
      ],
      paroles: [
        { titre: "En s'inclinant", moment: "le ruku, 3 fois", ar: "سُبْحَانَ رَبِّيَ الْعَظِيمِ", tr: "Soubhâna rabbiya l-'azîm", d: "p-ruku", ref: "Diyanet ; Muslim 772",
          fr: "Gloire à mon Seigneur, l'Immense. On le dit trois fois, le dos bien droit, les mains sur les genoux." },
        { titre: "En se relevant", moment: "en se redressant", tr: "Sami'a llâhou liman hamidah… Rabbanâ laka l-hamd", d: "p-debout", ref: "Diyanet ; al-Bukhari 796",
          fr: "Allah entend celui qui Le loue. Puis, debout : notre Seigneur, à Toi la louange." },
        { titre: "En se prosternant", moment: "le sujud, 3 fois", ar: "سُبْحَانَ رَبِّيَ الْأَعْلٰى", tr: "Soubhâna rabbiya l-a'lâ", d: "p-sujud", ref: "Diyanet ; Muslim 772",
          fr: "Gloire à mon Seigneur, le Très-Haut. On le dit trois fois, le front et le nez posés par terre." },
        { titre: "Entre les deux prosternations", moment: "assis un court instant", tr: "Allâhou akbar", d: "p-assis", ref: "Diyanet, portail de la prière",
          fr: "On dit Allahu akbar en se relevant, on reste assis le temps de dire « Subhan Allah », puis Allahu akbar, et on se prosterne une deuxième fois." }
      ],
      prophete: [
        { titre: "La prière de la nuit", d: "nuit4", ref: "Muslim 772",
          texte: "Hudhayfa a prié la nuit avec le Prophète, " + PSL + ". En s'inclinant, le Prophète disait : « Subhana rabbiya l-'azim ». En se relevant : « Sami'a llahu liman hamidah ». Et en se prosternant : « Subhana rabbiya l-a'la »." },
        { titre: "Derrière l'imam", d: "tapis", ref: "al-Bukhari 796",
          texte: "Le Prophète a dit : quand l'imam dit « Sami'a llahu liman hamidah », dites : « Allahumma rabbana laka l-hamd »." }
      ],
      compagnons: [
        { titre: "Hudhayfa a bien regardé", d: "nuit2", ref: "Muslim 772",
          texte: "Hudhayfa ibn al-Yaman a prié une longue nuit derrière le Prophète. Il a bien écouté ce qu'il disait à chaque position, et il l'a raconté pour que nous puissions faire pareil." }
      ],
      portrait: { nom: "Hudhayfa ibn al-Yaman", d: "nuit4", ref: "Muslim 772",
        texte: "Hudhayfa était un compagnon du Prophète. Il aimait prier la nuit avec lui. Grâce à lui, nous savons ce que le Prophète disait en s'inclinant et en se prosternant." },
      jeu: { type: "paires", q: "Relie chaque position à sa parole.",
        items: [{ g: "S'incliner", d: "p-ruku", t: "Subhana rabbiya l-'azim" }, { g: "Se relever", d: "p-debout", t: "Sami'a llahu liman hamidah" }, { g: "Se prosterner", d: "p-sujud", t: "Subhana rabbiya l-a'la" }, { g: "Commencer", d: "p-takbir", t: "Allahu akbar" }],
        bravo: "Bravo ! Tu sais ce qu'on dit à chaque position." },
      quiz: [
        { q: "Que dit-on en s'inclinant ?", c: ["Subhana rabbiya l-'azim", "Subhana rabbiya l-a'la", "Amin"], r: 0, e: "En s'inclinant : Subhana rabbiya l-'azim." },
        { q: "Combien de fois le dit-on ?", c: ["3 fois", "1 fois", "10 fois"], r: 0, e: "On le dit trois fois." },
        { q: "Combien de prosternations dans une rak'at ?", c: ["2", "1", "4"], r: 0, e: "Dans chaque rak'at, on se prosterne deux fois." }
      ],
      applique: "Quand je prie, je dis les paroles calmement, sans me presser.",
      defi: "Montre à tes parents les paroles du ruku et du sujud.",
      parent: ["Muslim 772 : numéro sunnah.com (1814 dans hadith-api).", "« Sami'a llahu liman hamidah » : pas de texte arabe sur la page officielle lue, donc seulement en prononciation.", "Diyanet : en groupe, l'imam dit « Sami'a llahu liman hamidah » et ceux qui prient derrière lui disent « Rabbana laka l-hamd » (al-Bukhari 796)."]
    },
    {
      id: "t40", titre: "Assis : At-Tahiyyat", court: "At-Tahiyyat", decor: "p-assis", icone: "i-tahiyyat",
      but: "À la fin de la prière, on s'assoit et on récite At-Tahiyyat, puis Salli, Barik et les invocations Rabbana. Puis on dit le salam.",
      coran: [
        { v: "2:201", d: "lanternes", simple: "Rabbana atina : Seigneur, donne-nous du bien dans ce monde et dans l'autre, et protège-nous du feu. On le dit assis, à la fin de la prière." },
        { v: "14:41", d: "maison", simple: "Rabbana ighfir li : Seigneur, pardonne-moi, pardonne à mes parents et aux croyants. On le dit aussi à la fin." }
      ],
      paroles: [
        { titre: "At-Tahiyyat", moment: "assis, à chaque position assise", ar: "اَلتَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ اَلسَّلاَمُ عَلَيْكَ اَيُّهَا النَّبِىُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ اَلسَّلاَمُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِينَ اَشْهَدُ اَنْ لاَ اِلٰهَ اِلاَّ اللّٰهُ وَاَشْهَدُ اَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", tr: "At-tahiyyâtou lillâhi wa s-salawâtou wa t-tayyibât. As-salâmou 'alayka ayyouha n-nabiyyou wa rahmatou llâhi wa barakâtouh. As-salâmou 'alaynâ wa 'alâ 'ibâdi llâhi s-sâlihîn. Ach-hadou an lâ ilâha illa llâh, wa ach-hadou anna Mouhammadan 'abdouhou wa rasoulouh", d: "p-assis", ref: "Diyanet (version hanafite) ; al-Bukhari 6265",
          fr: "Les salutations, les prières et les bonnes choses sont pour Allah. Que la paix soit sur toi, ô Prophète, avec la miséricorde d'Allah et Ses bénédictions. Que la paix soit sur nous et sur les bons serviteurs d'Allah. J'atteste qu'il n'y a pas d'autre dieu qu'Allah, et j'atteste que Muhammad est Son serviteur et Son messager." },
        { titre: "Salli", moment: "assis, à la fin", ar: "اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى اٰلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى اِبْرَاهِيمَ وَعَلٰى اٰلِ اِبْرَاهِيمَ اِنَّكَ حَمِيدٌ مَجِيدٌ", tr: "Allâhoumma salli 'alâ Mouhammadin wa 'alâ âli Mouhammad, kamâ sallayta 'alâ Ibrâhîma wa 'alâ âli Ibrâhîm, innaka hamîdoun majîd", d: "i-salli", ref: "Diyanet ; al-Bukhari 3370",
          fr: "Ô Allah, honore Muhammad et la famille de Muhammad, comme Tu as honoré Ibrahim et la famille d'Ibrahim. Tu es digne de louange et plein de gloire." },
        { titre: "Barik", moment: "assis, à la fin", ar: "اَللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَعَلٰى اٰلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلٰى اِبْرَاهِيمَ وَعَلٰى اٰلِ اِبْرَاهِيمَ اِنَّكَ حَمِيدٌ مَجِيدٌ", tr: "Allâhoumma bârik 'alâ Mouhammadin wa 'alâ âli Mouhammad, kamâ bârakta 'alâ Ibrâhîma wa 'alâ âli Ibrâhîm, innaka hamîdoun majîd", d: "i-barik", ref: "Diyanet ; al-Bukhari 3370",
          fr: "Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrahim et la famille d'Ibrahim. Tu es digne de louange et plein de gloire." },
        { titre: "Le salam", moment: "pour finir", tr: "As-salâmou 'alaykoum wa rahmatou llâh", d: "p-salamd", ref: "Diyanet, portail de la prière",
          fr: "Que la paix soit sur vous, avec la miséricorde d'Allah. On le dit en tournant la tête à droite, puis encore une fois en tournant la tête à gauche. La prière est finie !" }
      ],
      prophete: [
        { titre: "Comment prier sur le Prophète ?", d: "lanternes", ref: "al-Bukhari 3370",
          texte: "Les compagnons ont demandé au Prophète, " + PSL + " : « Comment devons-nous prier sur toi ? » Il leur a appris : « Dites : Allahumma salli 'ala Muhammad… » et « Allahumma barik 'ala Muhammad… », jusqu'à « innaka hamidun majid »." },
        { titre: "Son invocation préférée", d: "etoile1", ref: "al-Bukhari 6389",
          texte: "Anas raconte que l'invocation que le Prophète disait le plus souvent était : « Rabbana atina fi d-dunya hasanatan, wa fi l-akhirati hasanatan, wa qina 'adhaba n-nar »." }
      ],
      compagnons: [
        { titre: "Ma main dans ses mains", d: "coeur", ref: "al-Bukhari 6265",
          texte: "Abdullah ibn Mas'ud raconte : le Prophète m'a appris At-Tahiyyat comme il m'apprenait une sourate du Coran, ma main entre ses deux mains. C'est cette version d'Ibn Mas'ud que récitent les hanafites." },
        { titre: "Un beau cadeau", d: "lanternes", ref: "al-Bukhari 3370",
          texte: "Ka'b ibn Ujra a dit à un ami : « Veux-tu que je te fasse un cadeau ? » Et le cadeau, c'était… Salli et Barik, appris du Prophète !" }
      ],
      portrait: { nom: "Ka'b ibn Ujra", d: "lanternes", ref: "al-Bukhari 3370",
        texte: "Ka'b ibn Ujra était un compagnon du Prophète. Pour lui, une parole apprise du Prophète était le plus beau des cadeaux, et il aimait l'offrir aux autres." },
      jeu: { type: "ordre", q: "Remets la fin de la prière dans l'ordre.",
        items: [{ i: "i-tahiyyat", t: "At-Tahiyyat" }, { i: "i-salli", t: "Salli" }, { i: "i-barik", t: "Barik" }, { i: "i-rabbana", t: "Rabbana" }, { i: "p-salamd", t: "Salam à droite" }, { i: "p-salamg", t: "Salam à gauche" }],
        bravo: "Bravo ! At-Tahiyyat, Salli, Barik, Rabbana, puis le salam à droite et à gauche." },
      quiz: [
        { q: "Qui a appris At-Tahiyyat, sa main dans celles du Prophète ?", c: ["Ibn Mas'ud", "Personne", "Un roi"], r: 0, e: "C'est Abdullah ibn Mas'ud." },
        { q: "Après At-Tahiyyat, à la fin, on récite…", c: ["Salli et Barik", "Subhanaka", "Al-Fatiha"], r: 0, e: "On récite Salli et Barik, puis Rabbana." },
        { q: "Pour finir, on dit le salam…", c: ["à droite puis à gauche", "seulement en haut", "on ne dit rien"], r: 0, e: "On dit le salam à droite, puis à gauche." }
      ],
      applique: "J'apprends At-Tahiyyat, une phrase chaque jour.",
      defi: "Récite Salli et Barik avec tes parents ce soir.",
      parent: ["At-Tahiyyat : version d'Ibn Mas'ud (al-Bukhari 6265), celle des hanafites selon le Diyanet.", "Diyanet : dans la dernière position assise, on récite At-Tahiyyat, Salli, Barik et les invocations Rabbana (2:201 et 14:41), puis le salam à droite et à gauche.", "Les invocations Rabbana sont des versets : elles sont récitées par Al-Husary, jamais par la voix de synthèse."]
    },
    {
      id: "t41", titre: "Une prière de 4 rak'at", court: "4 rak'at", decor: "p-debout", icone: "p-sujud",
      but: "Az-Zuhr, Al-Asr et Al-Isha ont 4 rak'at obligatoires. On s'assoit deux fois : après la 2e rak'at, et à la fin. Suivons-la pas à pas !",
      coran: [
        { v: "2:238", d: "tapis", simple: "Allah nous demande de bien garder nos prières, et de nous tenir debout devant Lui, calmes et humbles." }
      ],
      tableau: [
        { titre: "Les 4 rak'at obligatoires d'Az-Zuhr", cols: ["Rak'at", "Debout, on récite…", "Ensuite…"],
          lignes: [["1re", "Subhanaka, A'oudhou, Bismillah, Al-Fatiha, une sourate", "ruku, 2 sujud"], ["2e", "Al-Fatiha, une sourate", "ruku, 2 sujud, assis : At-Tahiyyat"], ["3e", "Al-Fatiha seulement", "ruku, 2 sujud"], ["4e", "Al-Fatiha seulement", "ruku, 2 sujud, assis : At-Tahiyyat, Salli, Barik, Rabbana, salam"]],
          note: "Dans les rak'at obligatoires, la sourate en plus se récite seulement dans les deux premières.",
          lire: "Première rak'at : Subhanaka, A'oudhou, Bismillah, Al-Fatiha et une sourate. Deuxième rak'at : Al-Fatiha et une sourate, puis on s'assoit pour At-Tahiyyat. Troisième et quatrième rak'at : Al-Fatiha seulement. À la fin, assis : At-Tahiyyat, Salli, Barik, Rabbana, puis le salam.",
          ref: "Diyanet, portail de la prière ; encyclopédie TDV, article « Namaz » (avis hanafite)" }
      ],
      prophete: [
        { titre: "Retourne prier", d: "tapis", ref: "al-Bukhari 757",
          texte: "Un homme a prié très vite, puis il est venu saluer le Prophète, " + PSL + ". Le Prophète lui a dit : « Retourne prier, car tu n'as pas prié. » C'est arrivé trois fois. L'homme a dit : « Apprends-moi ! » Le Prophète lui a dit : « Dis Allahu akbar, récite, puis incline-toi jusqu'à être calme. Relève-toi bien droit. Prosterne-toi jusqu'à être calme, puis assieds-toi calmement. Et fais pareil dans toute ta prière. »" }
      ],
      compagnons: [
        { titre: "Abu Hurayra a raconté", d: "livre", ref: "al-Bukhari 757",
          texte: "C'est Abu Hurayra qui a raconté l'histoire de l'homme qui priait trop vite. Grâce à lui, nous savons qu'il faut être calme dans chaque position." }
      ],
      portrait: { nom: "Abu Hurayra", d: "livre", ref: "al-Bukhari 757",
        texte: "Abu Hurayra était un compagnon qui restait très souvent près du Prophète pour apprendre. Il a raconté beaucoup de choses sur la prière et sur la vie du Prophète." },
      jeu: { type: "histoire", q: "Tu pries Az-Zuhr, 4 rak'at. Allume les lampes : choisis ce qu'on récite.", oui: "Oui ! C'est juste.",
        items: [
          { s: "1re rak'at, debout, après Allahu akbar :", c: ["Subhanaka, A'oudhou, Bismillah, Al-Fatiha, une sourate", "At-Tahiyyat et le salam"], r: 0 },
          { s: "Après la 2e rak'at, tu t'assois :", c: ["Tu dis le salam tout de suite.", "Tu récites At-Tahiyyat, puis tu te relèves."], r: 1 },
          { s: "3e et 4e rak'at, debout :", c: ["Al-Fatiha seulement", "Subhanaka et deux sourates"], r: 0 },
          { s: "À la fin, assis :", c: ["At-Tahiyyat, Salli, Barik, Rabbana, puis le salam", "Rien, tu pars."], r: 0 }
        ],
        bravo: "Bravo ! Tu sais faire une prière de 4 rak'at.", rate: "Pas tout à fait. Regarde bien le tableau et essaie encore." },
      quiz: [
        { q: "Combien de fois s'assoit-on dans une prière de 4 rak'at ?", c: ["2 fois", "1 fois", "4 fois"], r: 0, e: "On s'assoit après la 2e rak'at, et à la fin." },
        { q: "Dans la 3e rak'at obligatoire, on récite…", c: ["Al-Fatiha seulement", "Subhanaka", "At-Tahiyyat debout"], r: 0, e: "Dans les rak'at 3 et 4 obligatoires : Al-Fatiha seulement." },
        { q: "Le Prophète a dit à l'homme pressé…", c: ["Retourne prier", "C'est parfait", "Va plus vite"], r: 0, e: "Il lui a dit : Retourne prier, et sois calme." }
      ],
      applique: "Quand je prie, je reste calme dans chaque position.",
      defi: "Prie Az-Zuhr avec un parent, et compte les rak'at avec tes doigts.",
      parent: ["Encyclopédie TDV, article « Namaz » : chez les hanafites, Al-Fatiha est wajib à chaque rak'at ; la sourate en plus est wajib dans les deux premières rak'at des prières obligatoires, et dans toutes les rak'at du witr et des prières surérogatoires.", "Première position assise : At-Tahiyyat seulement (encyclopédie TDV : « le temps de réciter At-Tahiyyat »).", "Dans les sunnas de 4 rak'at, on récite une sourate à chaque rak'at ; les détails propres aux sunnas non mu'akkada (Al-Asr, Al-Isha) ne sont pas présentés aux enfants."]
    },
    {
      id: "t42", titre: "Al-Isha et le witr", court: "Le witr", decor: "nuit4", icone: "i-lune",
      but: "Le soir, on prie Al-Isha, puis le witr : 3 rak'at, avec une invocation spéciale, le qunut. Chez les hanafites, le witr est wajib : on ne l'oublie pas !",
      coran: [
        { v: "17:79", d: "nuit4", simple: "Allah parle de la prière de la nuit : prier la nuit est une très belle chose en plus des prières obligatoires." }
      ],
      tableau: [
        { titre: "La prière de la nuit, dans l'ordre", cols: ["Ordre", "Prière", "Rak'at"],
          lignes: [["1", "Sunna avant Al-Isha", "4"], ["2", "Al-Isha obligatoire", "4"], ["3", "Sunna après Al-Isha", "2"], ["4", "Le witr", "3"]],
          note: "Dans la 3e rak'at du witr, après Al-Fatiha et une sourate, avant de s'incliner, on récite le qunut à voix basse.",
          lire: "D'abord quatre rak'at de sunna, puis les quatre rak'at obligatoires d'Al-Isha, puis deux rak'at de sunna, et enfin les trois rak'at du witr. Dans la troisième rak'at du witr, après Al-Fatiha et une sourate, avant de s'incliner, on récite le qunut à voix basse.",
          ref: "Encyclopédie TDV, articles « Rek'at » et « Kunut » (avis hanafite)" }
      ],
      paroles: [
        { titre: "Le qunut (1)", moment: "witr, 3e rak'at, avant le ruku", ar: "اَللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ وَنُؤْمِنُ بِكَ وَنَتُوبُ اِلَيْكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِى عَلَيْكَ اْلخَيْرَ كُلَّهُ نَشْكُرُكَ وَلاَ نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ", tr: "Allâhoumma innâ nasta'înouka wa nastaghfirouka wa nastahdîk, wa nou'minou bika wa natoûbou ilayk, wa natawakkalou 'alayk, wa nouthnî 'alayka l-khayra koullah, nachkourouka wa lâ nakfourouk, wa nakhla'ou wa natrouko man yafjourouk", d: "i-qunut", ref: "Diyanet (qunut hanafite)",
          fr: "Ô Allah, nous Te demandons de l'aide, Ton pardon et Ta guidance. Nous croyons en Toi et nous revenons vers Toi. Nous avons confiance en Toi, et nous Te louons pour tout le bien. Nous Te remercions, nous ne sommes pas ingrats, et nous nous éloignons de celui qui Te désobéit." },
        { titre: "Le qunut (2)", moment: "juste après", ar: "اَللَّهُمَّ اِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّى وَنَسْجُدُ وَاِلَيْكَ نَسْعٰى وَنَحْفِدُ نَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ اِنَّ عَذَابَكَ بِاْلكُفَّارِ مُلْحِقٌ", tr: "Allâhoumma iyyâka na'boud, wa laka nousallî wa nasjoud, wa ilayka nas'â wa nahfid, narjoû rahmataka wa nakhchâ 'adhâbak, inna 'adhâbaka bil-kouffâri moulhiq", d: "i-qunut", ref: "Diyanet (qunut hanafite)",
          fr: "Ô Allah, c'est Toi que nous adorons. C'est pour Toi que nous prions et devant Toi que nous nous prosternons. Vers Toi nous nous dépêchons. Nous espérons Ta miséricorde et nous craignons Ta punition, qui atteint ceux qui refusent de croire." }
      ],
      prophete: [
        { titre: "Le witr en dernier", d: "nuit2", ref: "al-Bukhari 998",
          texte: "Le Prophète, " + PSL + ", a dit : « Faites du witr votre dernière prière de la nuit. »" }
      ],
      compagnons: [
        { titre: "Quatre, quatre, puis trois", d: "lanternes", ref: "al-Bukhari 1147",
          texte: "On a demandé à Aïcha comment le Prophète priait la nuit. Elle a dit : il priait quatre rak'at, très belles et très longues, puis encore quatre, puis trois. Elle lui a demandé : « Tu dors avant le witr ? » Il a dit : « Mes yeux dorment, mais mon cœur ne dort pas. »" }
      ],
      portrait: { nom: "Aïcha", d: "lanternes", ref: "al-Bukhari 1147",
        texte: "Aïcha était l'épouse du Prophète. Elle connaissait très bien sa prière de la nuit, et elle l'a racontée pour que nous puissions l'apprendre." },
      jeu: { type: "ordre", q: "Remets la prière du soir dans l'ordre.",
        items: [{ i: "etoile", t: "4 rak'at de sunna" }, { i: "i-lune", t: "Al-Isha : 4 obligatoires" }, { i: "i-lanterne", t: "2 rak'at de sunna" }, { i: "i-qunut", t: "Le witr : 3 rak'at" }],
        bravo: "Bravo ! Sunna, Al-Isha, sunna, puis le witr en dernier." },
      quiz: [
        { q: "Combien de rak'at pour le witr chez les hanafites ?", c: ["3", "1", "2"], r: 0, e: "Le witr a trois rak'at, avec un seul salam." },
        { q: "Quand récite-t-on le qunut ?", c: ["Dans la 3e rak'at du witr, avant le ruku", "Au début d'Al-Fajr", "Jamais"], r: 0, e: "Dans la 3e rak'at du witr, avant de s'incliner." },
        { q: "Le witr se prie…", c: ["après Al-Isha, en dernier", "avant Al-Fajr obligatoire, au réveil seulement", "à midi"], r: 0, e: "On prie le witr après Al-Isha : c'est la dernière prière de la nuit." }
      ],
      applique: "Ce soir, je n'oublie pas le witr après Al-Isha.",
      defi: "Prie Al-Isha et le witr avec tes parents, et apprenez ensemble le début du qunut.",
      parent: ["Witr : wajib chez les hanafites, 3 rak'at avec un seul salam (encyclopédie TDV, articles « Rek'at » et « Kunut »).", "Qunut : chez les hanafites, dans la dernière rak'at du witr, avant le ruku, à voix basse. Le texte vient du portail du Diyanet ; l'encyclopédie TDV précise que les hanafites le rapportent d'Umar (at-Tahawi), une parole de compagnon et non un hadith du Prophète.", "Le witr peut se prier jusqu'à l'aube ; il est montré ici juste après Al-Isha, comme c'est l'habitude."]
    }
  ]
});

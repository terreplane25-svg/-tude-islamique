/* Monde 5 - Une journée lumineuse : la Sunna au quotidien.
   Même format que data/monde1.js. Hadiths racontés avec des mots simples à partir du texte vérifié
   (sunnah.com / hadith-api) ; versets : clés de CORAN (data/versets.js). */
MONDES.push({
  id: "m5", titre: "Une journée lumineuse", sous: "La Sunna au quotidien", couleur: "#ffb04a",
  themes: [
    {
      id: "t25", titre: "À table", court: "À table", decor: "table", icone: "i-soupe",
      but: "Manger, c'est un cadeau d'Allah. Le Prophète nous a appris de jolis gestes pour bien manger.",
      coran: [
        { v: "7:31", d: "table", simple: "Allah nous dit : mangez et buvez, mais sans exagérer. On mange à sa faim, sans gaspiller, car Allah n'aime pas l'excès." }
      ],
      prophete: [
        { titre: "Il ne critiquait jamais un plat", d: "table", ref: "al-Bukhari 5409",
          texte: "Abu Hurayra raconte que le Prophète, " + PSL + ", n'a jamais critiqué un plat. S'il l'aimait, il le mangeait. S'il ne l'aimait pas, il le laissait, sans rien dire de méchant." },
        { titre: "Dire merci à Allah", d: "dattes", ref: "Muslim 2734",
          texte: "Le Prophète a dit qu'Allah est content de Son serviteur qui mange, puis Le remercie en disant : Al-hamdu lillah ; et qui boit, puis Le remercie en disant : Al-hamdu lillah." }
      ],
      compagnons: [
        { titre: "La leçon d'Umar, enfant", d: "table", ref: "al-Bukhari 5376",
          texte: "Umar ibn Abi Salama était un petit garçon qui vivait chez le Prophète. À table, sa main allait partout dans le plat. Le Prophète lui a dit doucement : « Mon garçon, dis Bismillah, mange avec ta main droite, et mange ce qui est devant toi. » Umar a dit : depuis ce jour, je mange toujours comme ça." }
      ],
      portrait: { nom: "Umar ibn Abi Salama", d: "maison", ref: "al-Bukhari 5376",
        texte: "Umar ibn Abi Salama était le fils d'Umm Salama, une épouse du Prophète. Il a grandi chez le Prophète. Il a retenu ses conseils toute sa vie, et il les a transmis pour nous." },
      jeu: { type: "ordre", q: "Remets les gestes du repas dans l'ordre.",
        items: [{ i: "i-bism", t: "Je dis : Bismillah" }, { i: "i-main", t: "Je mange avec la main droite" }, { i: "i-soupe", t: "Je prends ce qui est devant moi" }, { i: "i-hamd", t: "Je dis : Al-hamdu lillah" }],
        bravo: "Bravo ! Bismillah, la main droite, ce qui est devant moi, et Al-hamdu lillah." },
      quiz: [
        { q: "Que dit-on avant de manger ?", c: ["Bismillah", "Au revoir", "Rien"], r: 0, e: "Avant de manger, on dit : Bismillah." },
        { q: "Si le Prophète n'aimait pas un plat…", c: ["il le laissait sans critiquer", "il disait : c'est mauvais", "il le jetait"], r: 0, e: "Il le laissait, sans rien dire de méchant." },
        { q: "Avec quelle main mange-t-on ?", c: ["La main droite", "La main gauche", "Les pieds"], r: 0, e: "On mange avec la main droite." }
      ],
      applique: "Au prochain repas, je dis Bismillah, et je dis Al-hamdu lillah à la fin.",
      defi: "Aujourd'hui, ne critique aucun plat. Et dis merci à la personne qui a cuisiné.",
      parent: ["Muslim 2734 : numéro de sunnah.com (6932 dans la numérotation de hadith-api).", "Le lavage des mains avant le repas n'est pas présenté comme une sunna dans ce thème : il n'a pas de source vérifiée ici."]
    },
    {
      id: "t26", titre: "Dormir et se réveiller", court: "Dormir", decor: "nuit4", icone: "i-lune",
      but: "Le sommeil est un cadeau d'Allah pour nous reposer. Le Prophète disait de belles paroles avant de dormir et en se réveillant.",
      coran: [
        { v: "78:9", d: "nuit4", simple: "Allah a fait le sommeil pour que nous nous reposions. Après une bonne nuit, nous avons de nouveau des forces." }
      ],
      prophete: [
        { titre: "Le soir et le matin", d: "nuit2", ref: "al-Bukhari 6312",
          texte: "Quand le Prophète, " + PSL + ", se couchait, il disait : « Bismika Allahumma amutu wa ahya » : c'est en Ton nom, ô Allah, que je m'endors et que je me réveille. Et le matin, il disait : « Al-hamdu lillahi alladhi ahyana » : louange à Allah qui nous a réveillés." },
        { titre: "Les trois sourates", d: "etoile1", ref: "al-Bukhari 5017",
          texte: "Aïcha raconte que chaque soir, en se couchant, le Prophète joignait les mains, soufflait dedans, et récitait les sourates Al-Ikhlas, Al-Falaq et An-Nas. Puis il passait ses mains sur son corps, en commençant par la tête et le visage. Il le faisait trois fois." }
      ],
      compagnons: [
        { titre: "Mieux qu'un serviteur", d: "lanternes", ref: "al-Bukhari 5361",
          texte: "Fatima, la fille du Prophète, travaillait beaucoup à la maison. Elle est venue demander un serviteur. Le soir, le Prophète est venu la voir avec Ali, et il a dit : « Je vais vous apprendre quelque chose de mieux. Quand vous vous couchez, dites trente-trois fois Subhan Allah, trente-trois fois Al-hamdu lillah, et trente-quatre fois Allahu akbar. »" }
      ],
      portrait: { nom: "Fatima et Ali", d: "maison", ref: "al-Bukhari 5361",
        texte: "Fatima était la fille du Prophète, et Ali était son mari et le cousin du Prophète. Ils vivaient simplement et travaillaient dur. Le Prophète les aimait beaucoup, et il leur a appris ces paroles pour le soir." },
      jeu: { type: "allumer", vue: "etoiles", q: "Allume une étoile pour chaque parole du soir.", bouton: "Je le dis !", oui: "Une étoile s'allume !",
        items: [{ t: "Bismika Allahumma amutu wa ahya" }, { t: "Je récite les sourates Al-Ikhlas, Al-Falaq et An-Nas." }, { t: "Subhan Allah" }, { t: "Al-hamdu lillah" }, { t: "Allahu akbar" }],
        bravo: "Bravo ! Le ciel est plein d'étoiles. Bonne nuit !" },
      quiz: [
        { q: "Pourquoi Allah nous a-t-Il donné le sommeil ?", c: ["Pour nous reposer", "Pour nous ennuyer", "Pour rien"], r: 0, e: "Le sommeil est un repos." },
        { q: "Quelles sourates le Prophète récitait-il le soir ?", c: ["Al-Ikhlas, Al-Falaq et An-Nas", "Aucune", "Seulement la plus longue"], r: 0, e: "Il récitait Al-Ikhlas, Al-Falaq et An-Nas." },
        { q: "Combien de fois dit-on Allahu akbar le soir ?", c: ["Trente-quatre fois", "Une fois", "Cent fois"], r: 0, e: "On dit trente-quatre fois Allahu akbar." }
      ],
      applique: "Ce soir, avant de dormir, je dis les paroles du soir.",
      defi: "Ce soir, dis les paroles du soir avec tes parents, puis Al-hamdu lillah au réveil.",
      parent: ["al-Bukhari 5017 : on peut réciter les trois sourates avec l'enfant, ou les lui faire écouter.", "al-Bukhari 5361 : l'ordre des formules (34 Allahu akbar, 33 Al-hamdu lillah, 33 Subhan Allah) varie selon les versions."]
    },
    {
      id: "t27", titre: "Se souvenir d'Allah", court: "Le rappel", decor: "jardin", icone: "i-fleur",
      but: "Se souvenir d'Allah, c'est penser à Lui et dire de belles paroles. Ça rend le cœur calme et heureux.",
      coran: [
        { v: "13:28", d: "coeur", simple: "Quand on se souvient d'Allah, le cœur devient calme et tranquille. C'est en pensant à Allah que les cœurs s'apaisent." }
      ],
      prophete: [
        { titre: "Le vivant et le mort", d: "jardin", ref: "al-Bukhari 6407",
          texte: "Le Prophète, " + PSL + ", a dit : celui qui se souvient de son Seigneur, et celui qui ne s'en souvient pas, c'est comme la différence entre quelqu'un de vivant et quelqu'un de mort. Le rappel d'Allah fait vivre le cœur." }
      ],
      compagnons: [
        { titre: "Quatre paroles très lourdes", d: "etoile1", ref: "Muslim 2726",
          texte: "Juwayriya, une épouse du Prophète, est restée assise le matin à invoquer Allah. Le Prophète est revenu plus tard et l'a trouvée au même endroit. Il lui a appris des paroles qui pèsent très lourd, comme : « Subhan Allah wa bi hamdihi, autant de fois que le nombre de Ses créatures »." }
      ],
      portrait: { nom: "Juwayriya", d: "lanternes", ref: "Muslim 2726",
        texte: "Juwayriya était une épouse du Prophète. Elle aimait beaucoup se souvenir d'Allah, surtout le matin. Grâce à elle, nous connaissons ces belles paroles que le Prophète lui a apprises." },
      jeu: { type: "allumer", vue: "fleurs", q: "Plante une fleur pour chaque parole du rappel.", bouton: "Je le dis !", oui: "Une fleur pousse !",
        items: [{ t: "Subhan Allah" }, { t: "Al-hamdu lillah" }, { t: "Allahu akbar" }, { t: "Subhan Allah wa bi hamdihi" }],
        bravo: "Bravo ! Ton jardin est plein de fleurs. Le rappel d'Allah fait fleurir le cœur." },
      quiz: [
        { q: "Qu'est-ce qui apaise les cœurs ?", c: ["Le souvenir d'Allah", "Crier", "Les écrans"], r: 0, e: "C'est en se souvenant d'Allah que les cœurs s'apaisent." },
        { q: "Celui qui se souvient d'Allah est comme…", c: ["quelqu'un de vivant", "une pierre", "quelqu'un qui dort"], r: 0, e: "Il est comme quelqu'un de vivant." },
        { q: "Où peut-on dire Subhan Allah ?", c: ["Partout, sur le chemin ou à la maison", "Seulement à la mosquée", "Jamais"], r: 0, e: "On peut se souvenir d'Allah partout." }
      ],
      applique: "Je dis Subhan Allah, Al-hamdu lillah et Allahu akbar quand je marche.",
      defi: "Sur le chemin de l'école, dis dix fois une belle parole du rappel.",
      parent: ["Muwatta de Malik 493 (parole d'Abu ad-Darda prévue dans le dossier) : mawquf jugé faible. Remplacé par Muslim 2726 (Juwayriya), numéro de sunnah.com (6913 dans hadith-api).", "Muslim 2726 : la formule complète est plus longue ; seule la première partie est citée."]
    },
    {
      id: "t28", titre: "Les animaux et la nature", court: "Les animaux", decor: "puits", icone: "i-oiseau",
      but: "Les animaux et les plantes sont des créatures d'Allah. Être doux avec eux, c'est une bonne action.",
      coran: [
        { v: "6:38", d: "oiseau", simple: "Les animaux qui marchent sur la terre et les oiseaux qui volent vivent en groupes, comme nous. Allah connaît chacun d'eux." }
      ],
      prophete: [
        { titre: "Le chien qui avait soif", d: "puits", ref: "al-Bukhari 2466",
          texte: "Le Prophète, " + PSL + ", a raconté : un homme avait très soif. Il est descendu dans un puits pour boire. En remontant, il a vu un chien qui avait tellement soif qu'il léchait la terre mouillée. Il est redescendu, a rempli sa chaussure d'eau, et l'a donnée au chien. Allah l'a remercié et lui a pardonné. On a demandé : « Même pour les animaux, il y a une récompense ? » Il a dit : « Oui, pour tout être vivant. »" },
        { titre: "Planter un arbre", d: "plante", ref: "al-Bukhari 2320",
          texte: "Le Prophète a dit : quand un musulman plante un arbre ou sème une graine, et qu'un oiseau, une personne ou un animal en mange, c'est une aumône pour lui." }
      ],
      compagnons: [
        { titre: "Ibn Umar protège l'oiseau", d: "oiseau", ref: "Muslim 1958",
          texte: "Ibn Umar est passé devant des jeunes qui avaient attaché un oiseau pour tirer dessus avec des flèches. Quand ils l'ont vu, ils sont partis. Ibn Umar a dit : « Qui a fait ça ? Le Prophète a condamné très fort celui qui prend un être vivant comme cible. »" }
      ],
      generations: [
        { titre: "Sa'id était là", d: "livre", ref: "Muslim 1958",
          texte: "C'est Sa'id ibn Jubayr qui a raconté cette histoire. Il était avec Ibn Umar ce jour-là. Il a retenu la leçon, et il l'a transmise pour que tout le monde sache qu'on ne fait pas souffrir les animaux." }
      ],
      portrait: { nom: "Sa'id ibn Jubayr", d: "livre", ref: "Muslim 1958",
        texte: "Sa'id ibn Jubayr a vécu après les compagnons. Il accompagnait Ibn Umar, il regardait et il écoutait. Puis il a transmis ce qu'il avait vu et entendu." },
      jeu: { type: "allumer", vue: "eau", q: "Donne à boire à chaque animal.", bouton: "Donner à boire", oui: "Il boit ! C'est une bonne action.",
        items: [{ t: "Le chat a soif." }, { t: "Le petit oiseau a soif." }, { t: "Le chien a soif." }, { t: "Le mouton a soif." }],
        bravo: "Bravo ! Tous les animaux ont bu. Allah aime qu'on soit doux avec eux." },
      quiz: [
        { q: "Pourquoi Allah a-t-Il remercié l'homme du puits ?", c: ["Il a donné à boire au chien", "Il a couru vite", "Il a dormi"], r: 0, e: "Il a donné à boire au chien qui avait soif." },
        { q: "Si un oiseau mange les fruits de mon arbre…", c: ["c'est une aumône pour moi", "je me fâche", "ce n'est rien"], r: 0, e: "C'est une aumône pour celui qui a planté l'arbre." },
        { q: "Avec les animaux, je suis…", c: ["doux", "méchant", "brutal"], r: 0, e: "On est doux avec les animaux." }
      ],
      applique: "Je suis doux avec les animaux, et je prends soin des plantes.",
      defi: "Arrose une plante, ou mets de l'eau pour les oiseaux.",
      parent: ["Muslim 1958 : numéro de sunnah.com (5062 dans hadith-api). Le texte parle d'un oiseau ; la malédiction est formulée doucement pour les enfants."]
    },
    {
      id: "t29", titre: "Mon temps et mon savoir", court: "Mon temps", decor: "sablier", icone: "livre",
      but: "Le temps est un trésor. On l'utilise pour apprendre, aider, prier et jouer, sans le gaspiller.",
      coran: [
        { v: "20:114", d: "livre", simple: "Allah apprend au Prophète cette belle invocation : « Mon Seigneur, augmente mon savoir ! » Nous aussi, nous pouvons la dire." },
        { v: "103:1", d: "sablier", simple: "Allah jure par le temps : le temps est très précieux." },
        { v: "103:2", d: "sablier", simple: "L'homme perd beaucoup s'il gaspille son temps…" },
        { v: "103:3", d: "lanternes", simple: "…sauf ceux qui croient, font de bonnes actions, se conseillent la vérité et la patience." }
      ],
      prophete: [
        { titre: "Deux trésors", d: "sablier", ref: "al-Bukhari 6412",
          texte: "Le Prophète, " + PSL + ", a dit : il y a deux cadeaux que beaucoup de gens gaspillent : la santé et le temps libre." }
      ],
      compagnons: [
        { titre: "Comme un voyageur", d: "chemin", ref: "al-Bukhari 6416",
          texte: "Le Prophète a pris Ibn Umar par l'épaule et lui a dit : « Sois dans ce monde comme un étranger, ou comme un voyageur. » Ibn Umar disait ensuite : « Le soir, n'attends pas le matin. Le matin, n'attends pas le soir. Profite de ta santé avant d'être malade. »" }
      ],
      portrait: { nom: "Abdullah ibn Umar", d: "chemin", ref: "al-Bukhari 6416",
        texte: "Abdullah ibn Umar était le fils d'Umar. Tout jeune, il a appris beaucoup auprès du Prophète. Il a retenu ce conseil : ne pas remettre les bonnes actions à plus tard." },
      jeu: { type: "histoire", vue: "sablier", q: "Remplis le sablier : choisis comment utiliser ton temps.", oui: "Oui ! Du bon sable dans le sablier.",
        items: [
          { s: "Tu as une heure de temps libre.", c: ["Je lis un livre, puis je joue dehors.", "Je regarde l'écran jusqu'à ne plus avoir les yeux ouverts."], r: 0 },
          { s: "Tu as appris quelque chose de nouveau à l'école.", c: ["Je l'oublie tout de suite.", "Je l'explique à mon petit frère."], r: 1 },
          { s: "C'est l'heure de la prière.", c: ["Je prie maintenant.", "Je dis : plus tard, plus tard…"], r: 0 },
          { s: "Tu as fini tes devoirs en avance.", c: ["J'aide Maman à ranger.", "Je m'ennuie et je râle."], r: 0 }
        ],
        bravo: "Bravo ! Ton sablier est plein de bonnes actions.", rate: "Ce choix gaspille le temps. Essaie encore." },
      quiz: [
        { q: "Quels sont les deux trésors que beaucoup gaspillent ?", c: ["La santé et le temps libre", "Les jouets et les bonbons", "Les chaussures"], r: 0, e: "La santé et le temps libre." },
        { q: "Quelle invocation dit-on pour apprendre ?", c: ["Mon Seigneur, augmente mon savoir", "Je ne veux rien savoir", "Rien"], r: 0, e: "On dit : Mon Seigneur, augmente mon savoir !" },
        { q: "Ibn Umar disait : le matin…", c: ["n'attends pas le soir", "dors encore", "attends demain"], r: 0, e: "Le matin, n'attends pas le soir pour faire le bien." }
      ],
      applique: "J'apprends une chose nouvelle, et je l'enseigne à quelqu'un.",
      defi: "Apprends une chose aujourd'hui, et enseigne-la à quelqu'un de ta famille.",
      parent: ["Muwatta de Malik 1856 (conseil attribué à Luqman, prévu dans le dossier) : maqtu jugé faible. Retiré, avec l'étape « 2e et 3e générations » et le portrait de Malik ibn Anas. Portrait remplacé par Ibn Umar (al-Bukhari 6416)."]
    },
    {
      id: "t30", titre: "L'équilibre", court: "L'équilibre", decor: "balance", icone: "i-coeur",
      but: "L'islam est une religion facile. On prie, on apprend, on joue et on dort : chaque chose à sa place.",
      coran: [
        { v: "28:77", d: "balance", simple: "Allah nous dit : cherche le Paradis avec ce qu'Allah t'a donné, mais n'oublie pas ta part de cette vie. Et fais le bien, comme Allah est bon avec toi." }
      ],
      prophete: [
        { titre: "La religion est facile", d: "chemin", ref: "al-Bukhari 39",
          texte: "Le Prophète, " + PSL + ", a dit : la religion est facile. Celui qui veut trop en faire, en se fatiguant, n'y arrivera pas. Alors faites de votre mieux, avancez doucement, et réjouissez-vous." }
      ],
      compagnons: [
        { titre: "Salman et Abu ad-Darda", d: "lanternes", ref: "al-Bukhari 1968",
          texte: "Salman est allé voir son ami Abu ad-Darda. Celui-ci jeûnait tous les jours et priait toute la nuit, sans s'occuper de sa famille. Salman lui a dit : « Ton Seigneur a un droit sur toi, ton corps a un droit sur toi, ta famille a un droit sur toi. Donne à chacun son droit. » Le Prophète a dit : « Salman a dit vrai. »" },
        { titre: "Pour ne pas vous lasser", d: "livre", ref: "al-Bukhari 70",
          texte: "Ibn Mas'ud faisait un rappel aux gens une fois par semaine, le jeudi. Quelqu'un a demandé : « Pourquoi pas tous les jours ? » Il a répondu : « Je ne veux pas vous lasser. Le Prophète faisait attention à ne pas nous lasser. »" }
      ],
      portrait: { nom: "Salman", d: "desert", ref: "al-Bukhari 1968",
        texte: "Salman était un compagnon du Prophète. Il était sage, et il donnait de bons conseils à ses amis. Le Prophète a dit de son conseil : « Salman a dit vrai. »" },
      jeu: { type: "vraifaux", q: "Est-ce que cette journée est bien équilibrée ? Allume la bonne lanterne.", lv: "Équilibré", lf: "Pas équilibré", okv: "Oui, c'est bien équilibré !", okf: "Oui, ce n'est pas équilibré.",
        items: [{ t: "Je prie, je vais à l'école, je joue, puis je dors à l'heure.", v: 1 }, { t: "Je joue toute la nuit et je dors à l'école.", v: 0 }, { t: "Je travaille bien, puis je me repose un peu.", v: 1 }, { t: "Je ne mange pas et je ne dors pas pour prier plus.", v: 0 }, { t: "Je passe du temps avec ma famille.", v: 1 }],
        bravo: "Bravo ! Tu sais équilibrer ta journée." },
      quiz: [
        { q: "La religion est…", c: ["facile", "impossible", "fatigante"], r: 0, e: "Le Prophète a dit : la religion est facile." },
        { q: "Salman a dit : ton corps a…", c: ["un droit sur toi", "aucune importance", "trop de sommeil"], r: 0, e: "Ton corps a un droit sur toi : il faut manger et dormir." },
        { q: "Ibn Mas'ud faisait le rappel une fois par semaine pour…", c: ["ne pas lasser les gens", "se reposer seulement", "rien"], r: 0, e: "Il ne voulait pas lasser les gens." }
      ],
      applique: "Je fais chaque chose à son heure : la prière, l'école, le jeu et le sommeil.",
      defi: "Ce soir, couche-toi à l'heure, sans qu'on ait besoin de te le répéter.",
      parent: ["al-Bukhari 1968 : le récit original mentionne l'aspect négligé d'Umm ad-Darda ; il est résumé par « sans s'occuper de sa famille »."]
    }
  ]
});

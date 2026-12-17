/* Monde 3 - La montagne du bon caractère : devenir meilleur.
   Même format que data/monde1.js. Hadiths racontés avec des mots simples à partir du texte vérifié
   (sunnah.com / hadith-api) ; versets : clés de CORAN (data/versets.js). */
MONDES.push({
  id: "m3", titre: "La montagne du bon caractère", sous: "Devenir meilleur", couleur: "#7a5fd0",
  themes: [
    {
      id: "t13", titre: "Dire la vérité", court: "Dire la vérité", decor: "lumiere", icone: "i-lanterne",
      but: "Dire la vérité, c'est comme allumer une lumière sur son chemin. Viens éclairer le chemin de la vérité !",
      coran: [
        { v: "9:119", d: "lumiere", simple: "Allah demande aux croyants d'être avec ceux qui disent la vérité." }
      ],
      prophete: [
        { titre: "La vérité mène au bien", d: "chemin", ref: "al-Bukhari 6094",
          texte: "Le Prophète, " + PSL + ", a dit que la vérité mène au bien, et que le bien mène au Paradis. Celui qui dit toujours la vérité devient quelqu'un de vrai. Et le mensonge mène au mal." }
      ],
      compagnons: [
        { titre: "Ka'b dit la vérité", d: "desert", ref: "al-Bukhari 4418",
          texte: "Un jour, Ka'b n'est pas parti avec le Prophète, alors qu'il aurait pu. Au retour, beaucoup de gens ont inventé des excuses. Ka'b, lui, a dit la vérité : « Je n'avais aucune excuse. » C'était difficile. Mais Allah lui a pardonné, et Ka'b a dit : « Allah m'a sauvé grâce à la vérité. »" }
      ],
      generations: [],
      portrait: { nom: "Ka'b ibn Malik", d: "lanternes", ref: "al-Bukhari 4418",
        texte: "Ka'b ibn Malik était un compagnon du Prophète. Il parlait très bien, et il aurait pu inventer une belle excuse. Mais il a choisi de dire la vérité. Ensuite, il a décidé de toujours dire la vérité, toute sa vie." },
      jeu: { type: "histoire", q: "Que fais-tu ? Choisis la bonne réponse.",
        items: [
          { s: "Tu as cassé un verre. Maman demande : qui l'a cassé ?", c: ["Je dis : c'est moi, pardon.", "Je dis : c'est le chat."], r: 0 },
          { s: "Tu n'as pas encore rangé ta chambre. Papa demande si c'est fait.", c: ["Je dis : oui, c'est fait.", "Je dis : pas encore, j'y vais."], r: 1 },
          { s: "Tu trouves une pièce par terre, à l'école.", c: ["Je la donne à la maîtresse.", "Je dis que c'est la mienne."], r: 0 }
        ],
        bravo: "Bravo ! Le chemin de la vérité est tout éclairé.", rate: "Hmm… est-ce que c'est la vérité ? Essaie encore." },
      quiz: [
        { q: "Où mène la vérité ?", c: ["Au bien", "Au mal", "Nulle part"], r: 0, e: "La vérité mène au bien." },
        { q: "Qu'a fait Ka'b ?", c: ["Il a dit la vérité", "Il a inventé une excuse", "Il s'est caché"], r: 0, e: "Ka'b a dit la vérité, même si c'était difficile." },
        { q: "Si je fais une bêtise, je…", c: ["dis la vérité", "accuse quelqu'un d'autre", "me cache"], r: 0, e: "Je dis la vérité, même si c'est difficile." }
      ],
      applique: "Si je fais une bêtise, je le dis, même si c'est difficile.",
      defi: "Toute la journée, dis la vérité, même pour les petites choses. Le soir, racontez-vous un moment où c'était difficile.",
      parent: ["La parole d'Ibn Mas'ud tirée du Muwatta (n° 1826) est rapportée sans chaîne complète et jugée faible (mauquf da'if, Salim al-Hilali) : remplacée par l'histoire de Ka'b ibn Malik (al-Bukhari 4418). Ibn Mas'ud reste présent : c'est lui qui rapporte al-Bukhari 6094.", "L'histoire de Ka'b est longue (l'expédition de Tabuk, la mise à l'écart) : elle est très résumée."]
    },
    {
      id: "t14", titre: "L'intention, puis l'action", court: "L'intention", decor: "coeur", icone: "i-coeur",
      but: "Avant de faire une action, on a une idée dans le cœur : c'est l'intention. Une bonne intention allume une lumière dans le cœur.",
      coran: [
        { v: "98:5", d: "coeur", simple: "Allah nous demande de L'adorer avec un cœur sincère : on fait les choses pour Lui." }
      ],
      prophete: [
        { titre: "Tout dépend de l'intention", d: "coeur", ref: "al-Bukhari 1",
          texte: "Le Prophète, " + PSL + ", a dit que la récompense des actions dépend de l'intention. Chacun reçoit selon ce qu'il voulait dans son cœur." }
      ],
      compagnons: [
        { titre: "Umar transmet le hadith", d: "livre", ref: "al-Bukhari 1",
          texte: "Ce hadith, c'est Umar ibn al-Khattab qui l'a entendu du Prophète, et qui l'a transmis. L'imam al-Bukhari l'a placé tout au début de son grand livre de hadiths." }
      ],
      generations: [],
      jeu: { type: "vraifaux", q: "Pour Allah, ou pour frimer ? Allume la bonne lanterne.", lv: "Pour Allah", lf: "Pour frimer", okv: "Oui, c'est pour Allah !", okf: "Oui, c'est pour frimer.",
        items: [{ t: "J'aide Mamie, sans le dire à personne.", v: 1 }, { t: "Je prie seulement quand on me regarde.", v: 0 }, { t: "Je donne un jouet pour faire plaisir à Allah.", v: 1 }, { t: "Je partage seulement pour qu'on dise que je suis génial.", v: 0 }, { t: "Je range ma chambre pour faire plaisir à mes parents et à Allah.", v: 1 }],
        bravo: "Bravo ! Tu sais reconnaître une bonne intention." },
      quiz: [
        { q: "De quoi dépend la récompense d'une action ?", c: ["De l'intention", "De la couleur", "Du bruit"], r: 0, e: "La récompense dépend de l'intention." },
        { q: "Qui a transmis ce hadith ?", c: ["Umar", "Un roi", "Personne"], r: 0, e: "C'est Umar ibn al-Khattab qui l'a transmis." },
        { q: "Une bonne action faite en secret…", c: ["compte pour Allah", "ne compte pas", "est interdite"], r: 0, e: "Allah voit tout : une bonne action faite en secret compte pour Lui." }
      ],
      applique: "Avant de faire quelque chose de bien, je pense : je le fais pour Allah.",
      defi: "Fais une bonne action en secret, sans la raconter. Allah la voit.",
      parent: ["La parole d'al-Qasim (Muwatta 1835), prévue au dossier, est rapportée par Malik sous la forme « il m'est parvenu que », sans chaîne complète : elle n'est pas utilisée, et le portrait d'al-Qasim non plus.", "al-Bukhari 1 parle aussi de l'émigration (hijra) : la leçon ne garde que le début."]
    },
    {
      id: "t15", titre: "Maîtriser sa colère", court: "Maîtriser sa colère", decor: "volcan", icone: "i-volcan",
      but: "La colère, c'est comme un volcan qui veut exploser. Mais on peut le calmer ! Viens apprendre comment.",
      coran: [
        { v: "3:134", d: "volcan", simple: "Allah aime ceux qui retiennent leur colère et qui pardonnent aux autres." }
      ],
      prophete: [
        { titre: "Ne te mets pas en colère", d: "orage", ref: "al-Bukhari 6116",
          texte: "Un homme a demandé un conseil au Prophète, " + PSL + ". Il a répondu : « Ne te mets pas en colère. » L'homme a redemandé plusieurs fois, et le Prophète a répété : « Ne te mets pas en colère. »" },
        { titre: "Le vrai fort", d: "rocher", ref: "al-Bukhari 6114",
          texte: "Le Prophète a dit : le fort, ce n'est pas celui qui fait tomber les autres. Le vrai fort, c'est celui qui se maîtrise quand il est en colère." }
      ],
      compagnons: [
        { titre: "Abu Bakr et Umar font la paix", d: "arcenciel", ref: "al-Bukhari 3661",
          texte: "Un jour, Abu Bakr et Umar se sont disputés. Abu Bakr a parlé durement. Puis il l'a regretté, et il a demandé pardon. Umar a d'abord refusé. Puis lui aussi l'a regretté, et il est parti chercher Abu Bakr. Et Abu Bakr a dit au Prophète : « C'est moi qui avais le plus tort. »" }
      ],
      generations: [],
      portrait: { nom: "Abu Bakr et Umar", d: "lanternes", ref: "al-Bukhari 3661",
        texte: "Abu Bakr et Umar étaient deux grands amis du Prophète. Même les meilleurs amis peuvent se disputer. Mais eux, ils ont vite regretté, et chacun a voulu faire la paix." },
      jeu: { type: "volcan", q: "Le volcan est en colère ! Touche « Respire » pour le calmer.", n: 5,
        bravo: "Bravo ! Le volcan est tout calme. Quand je suis en colère, je respire." },
      quiz: [
        { q: "Qui est vraiment fort ?", c: ["Celui qui se maîtrise", "Celui qui crie le plus", "Celui qui tape"], r: 0, e: "Le vrai fort se maîtrise quand il est en colère." },
        { q: "Quel conseil le Prophète a-t-il répété ?", c: ["Ne te mets pas en colère", "Cours vite", "Mange bien"], r: 0, e: "Il a répété : « Ne te mets pas en colère. »" },
        { q: "Après la dispute, Abu Bakr et Umar…", c: ["ont fait la paix", "ne se sont plus parlé", "ont crié encore"], r: 0, e: "Ils ont regretté, et ils ont fait la paix." }
      ],
      applique: "Quand je suis en colère, je respire doucement, et je me tais un moment.",
      defi: "Une journée entière sans crier, pour toute la famille !",
      parent: ["al-Bukhari 3661 : dans la suite du récit, le Prophète est mécontent d'Umar ; la leçon s'arrête à la réconciliation."]
    },
    {
      id: "t16", titre: "La patience", court: "La patience", decor: "plante", icone: "i-plante",
      but: "Une plante ne pousse pas en un jour. Il faut attendre, et prendre soin d'elle. Ça s'appelle la patience.",
      coran: [
        { v: "2:153", d: "plante", simple: "Quand c'est difficile, on demande l'aide d'Allah, avec la patience et la prière. Allah est avec ceux qui sont patients." }
      ],
      prophete: [
        { titre: "Tout est un bien", d: "arcenciel", ref: "Muslim 2999",
          texte: "Le Prophète, " + PSL + ", a dit que tout est un bien pour le croyant. Quand il est content, il remercie Allah : c'est un bien pour lui. Quand il a un souci et qu'il est patient : c'est aussi un bien pour lui." },
        { titre: "Même une petite épine", d: "plante", ref: "al-Bukhari 5641",
          texte: "Le Prophète a dit que quand un musulman est fatigué, malade ou triste, même pour une petite épine qui le pique, Allah efface un peu de ses fautes." }
      ],
      compagnons: [
        { titre: "Les pas de Bilal", d: "lanternes", ref: "al-Bukhari 1149",
          texte: "Un matin, le Prophète a dit à Bilal : « J'ai entendu tes pas devant moi au Paradis. Quelle bonne action fais-tu ? » Bilal a répondu : « Chaque fois que je fais mes ablutions, le jour ou la nuit, je prie un peu après. »" }
      ],
      generations: [],
      portrait: { nom: "Bilal", d: "ciel0", ref: "al-Bukhari 1149",
        texte: "Bilal était un compagnon du Prophète. Il faisait une petite bonne action, encore et encore, sans jamais s'arrêter. Petit à petit, une petite action devient très grande." },
      jeu: { type: "patience", q: "Attends que le fruit soit bien mûr, puis cueille-le.", tours: 2,
        bravo: "Bravo ! Tu as attendu le bon moment. Ça, c'est la patience.", trop: "Patience ! Le fruit n'est pas encore mûr." },
      quiz: [
        { q: "Avec qui est Allah ?", c: ["Avec les patients", "Avec ceux qui se plaignent", "Avec personne"], r: 0, e: "Allah est avec ceux qui sont patients." },
        { q: "Que faisait Bilal après ses ablutions ?", c: ["Il priait un peu", "Il dormait", "Il jouait"], r: 0, e: "Bilal priait un peu après chaque ablution." },
        { q: "Quand j'attends mon tour, je…", c: ["reste patient", "pousse les autres", "crie"], r: 0, e: "Je reste patient et calme." }
      ],
      applique: "Quand je dois attendre, je reste calme, et je dis : « Allah est avec les patients. »",
      defi: "Attends ton tour sans te plaindre : à table, pour jouer, ou pour parler.",
      parent: ["Le dossier dit « Bilal, connu pour sa fermeté » : les épreuves de Bilal à La Mecque ne sont pas dans al-Bukhari 1149, elles ne sont donc pas racontées.", "Muslim 2999 et al-Bukhari 5641 sont expliqués simplement (« effacer des fautes »)."]
    },
    {
      id: "t17", titre: "Les belles paroles", court: "Les belles paroles", decor: "motsfleurs", icone: "i-fleur",
      but: "Les mots peuvent être des fleurs, ou des épines. Une parole gentille fait du bien. Une parole méchante fait mal.",
      coran: [
        { v: "49:11", d: "motsfleurs", simple: "On ne se moque pas des autres, et on ne donne pas de surnoms méchants. Peut-être que l'autre est meilleur que nous." },
        { v: "17:53", d: "jardin", simple: "Allah demande de dire les plus belles paroles." }
      ],
      prophete: [
        { titre: "Dire du bien, ou se taire", d: "motsfleurs", ref: "al-Bukhari 6018",
          texte: "Le Prophète, " + PSL + ", a dit : celui qui croit en Allah et au Jour dernier, qu'il dise du bien, ou qu'il se taise." }
      ],
      compagnons: [
        { titre: "Dix ans sans un mot dur", d: "maison", ref: "al-Bukhari 6038",
          texte: "Anas a servi le Prophète pendant dix ans. Il a raconté que le Prophète ne lui a jamais dit « Ouf ! », et qu'il ne lui a jamais reproché : « Pourquoi as-tu fait ça ? »" }
      ],
      generations: [],
      portrait: { nom: "Anas ibn Malik", d: "lanternes", ref: "al-Bukhari 6038",
        texte: "Anas ibn Malik a aidé le Prophète pendant dix ans. Il a vu que le Prophète parlait toujours avec douceur, même quand quelque chose n'allait pas." },
      jeu: { type: "vraifaux", q: "Mot fleur, ou mot épine ? Allume la bonne lanterne.", lv: "Mot fleur", lf: "Mot épine", okv: "Oui, c'est un mot fleur !", okf: "Oui, c'est un mot épine.",
        items: [{ t: "Merci beaucoup !", v: 1 }, { t: "T'es nul !", v: 0 }, { t: "Tu veux jouer avec moi ?", v: 1 }, { t: "Va-t'en, je ne veux pas de toi !", v: 0 }, { t: "Bravo, c'est joli !", v: 1 }, { t: "Pardon, je ne l'ai pas fait exprès.", v: 1 }],
        bravo: "Bravo ! Ton jardin de mots est plein de fleurs." },
      quiz: [
        { q: "Que fait-on si on n'a rien de bien à dire ?", c: ["On se tait", "On crie", "On se moque"], r: 0, e: "On dit du bien, ou on se tait." },
        { q: "Combien de temps Anas a-t-il servi le Prophète ?", c: ["Dix ans", "Un jour", "Cent ans"], r: 0, e: "Anas a servi le Prophète pendant dix ans." },
        { q: "Lequel est un mot fleur ?", c: ["Merci", "T'es nul", "Va-t'en"], r: 0, e: "« Merci » est un mot fleur." }
      ],
      applique: "Avant de parler, je me demande : est-ce que c'est gentil ?",
      defi: "Fais un compliment à chaque personne de la famille aujourd'hui.",
      parent: ["Coran 49:12 (le soupçon et la médisance) n'est pas présenté : seulement 49:11 et 17:53.", "al-Bukhari 6018 parle aussi du voisin et de l'invité : la leçon garde la partie sur la parole."]
    },
    {
      id: "t18", titre: "Le sourire et le bon caractère", court: "Le sourire", decor: "soleil", icone: "i-soleil",
      but: "Un sourire, c'est comme un petit soleil. Il réchauffe le cœur des autres. Et c'est une bonne action !",
      coran: [
        { v: "68:4", d: "soleil", simple: "Allah dit au Prophète qu'il a un caractère magnifique." }
      ],
      prophete: [
        { titre: "Les meilleurs", d: "soleil", ref: "al-Bukhari 3559",
          texte: "Le Prophète, " + PSL + ", ne disait jamais de gros mots. Il disait : « Les meilleurs d'entre vous sont ceux qui ont le meilleur caractère. »" },
        { titre: "Un sourire est une aumône", d: "chemin", ref: "at-Tirmidhi 1956",
          texte: "Le Prophète a dit que sourire à son frère est une aumône. Montrer le chemin à quelqu'un qui est perdu, enlever une pierre ou une épine du chemin : ce sont aussi des aumônes." }
      ],
      compagnons: [
        { titre: "Son caractère, c'était le Coran", d: "livre", ref: "Muslim 746",
          texte: "Un homme a demandé à Aïcha comment était le caractère du Prophète. Elle a répondu : « Tu lis le Coran ? Son caractère, c'était le Coran. »" }
      ],
      generations: [
        { titre: "Ibn al-Mubarak explique", d: "soleil", ref: "at-Tirmidhi 2005",
          texte: "Abdullah ibn al-Mubarak a expliqué ce qu'est le bon caractère : un visage souriant, faire de son mieux pour le bien, et ne faire de mal à personne." }
      ],
      portrait: { nom: "Abdullah ibn al-Mubarak", d: "livre", ref: "at-Tirmidhi 2005",
        texte: "Abdullah ibn al-Mubarak était un savant qui a vécu bien après les compagnons. Il a expliqué le bon caractère avec trois choses simples : sourire, faire le bien, et ne pas faire de mal." },
      jeu: { type: "memory", q: "Retrouve les paires de bonnes actions.",
        items: [{ d: "i-soleil", t: "Sourire" }, { d: "i-main", t: "Aider" }, { d: "i-datte", t: "Partager" }, { d: "livre", t: "Apprendre" }],
        bravo: "Bravo ! Tu as trouvé toutes les bonnes actions." },
      quiz: [
        { q: "Sourire à son frère, c'est…", c: ["une aumône", "une bêtise", "interdit"], r: 0, e: "Sourire à son frère est une aumône." },
        { q: "Qui sont les meilleurs ?", c: ["Ceux qui ont le meilleur caractère", "Les plus riches", "Les plus grands"], r: 0, e: "Les meilleurs ont le meilleur caractère." },
        { q: "Selon Aïcha, le caractère du Prophète, c'était…", c: ["le Coran", "la colère", "la fatigue"], r: 0, e: "Aïcha a dit : son caractère, c'était le Coran." }
      ],
      applique: "Je souris aux gens : c'est une aumône.",
      defi: "Offre cinq sourires aujourd'hui, et compte-les avec un parent.",
      parent: ["at-Tirmidhi 1956 : sahih selon al-Albani et Ahmad Shakir ; chaîne hasan selon Zubair Ali Zai.", "at-Tirmidhi 2005 : chaîne sahih selon Zubair Ali Zai.", "Muslim 746 est un long récit (la prière de nuit, le witr) : la leçon garde la phrase sur le caractère."]
    }
  ]
});

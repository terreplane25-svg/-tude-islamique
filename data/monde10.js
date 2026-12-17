/* Monde 10 - Les six piliers de la foi.
   Ordre et consignes du programme Diyanet 7-10 ans : Allah, les prophètes, les livres, les anges, le Jour dernier, le destin.
   Peu d'abstrait ; rien d'effrayant sur l'au-delà ; destin = définitions seulement ; aucune image d'ange ni de personne.
   Hadiths racontés avec des mots simples à partir du texte vérifié (sunnah.com / hadith-api). Versets : clés de CORAN. */
MONDES.push({
  id: "m10", titre: "Les six piliers de la foi", sous: "Ce que croit le musulman", couleur: "#5b4b9a",
  themes: [
    {
      id: "t58", titre: "Les six piliers", court: "Les six piliers", decor: "piliers", icone: "i-maison",
      but: "L'islam a cinq piliers. La foi, elle, en a six ! Ce sont les six choses auxquelles croit le musulman. Viens les découvrir !",
      coran: [
        { v: "2:285", d: "livre", simple: "Le Prophète et les croyants croient en Allah, en Ses anges, en Ses livres et en Ses messagers. Ils disent : nous avons entendu et nous obéissons." }
      ],
      prophete: [
        { titre: "La question de l'inconnu", d: "lanternes", ref: "Muslim 8",
          texte: "Un jour, un homme est venu demander au Prophète, " + PSL + " : « Qu'est-ce que la foi ? » Le Prophète a répondu : « Croire en Allah, en Ses anges, en Ses livres, en Ses messagers, au Jour dernier, et croire au destin, au bien comme au mal. » Ce sont les six piliers de la foi." }
      ],
      compagnons: [
        { titre: "Umar raconte", d: "lumiere", ref: "Muslim 8",
          texte: "Umar a raconté : « Nous étions assis avec le Prophète. Un homme est arrivé, avec des habits très blancs. Il n'avait pas l'air d'avoir voyagé, et personne ne le connaissait. » Après son départ, le Prophète a dit : « Umar, sais-tu qui c'était ? » Umar a répondu : « Allah et Son messager savent mieux. » Le Prophète a dit : « C'était Jibril. Il est venu vous apprendre votre religion. »" }
      ],
      generations: [],
      jeu: { type: "piliers", q: "Touche les six piliers de la foi pour construire la maison.", pil: "un pilier de la foi", non: "Non, ce n'est pas un pilier de la foi.",
        items: [{ t: "Croire en Allah", v: 1 }, { t: "Croire aux anges", v: 1 }, { t: "Croire à la chance", v: 0 }, { t: "Croire aux livres", v: 1 }, { t: "Croire aux prophètes", v: 1 }, { t: "Croire aux fantômes", v: 0 }, { t: "Croire au Jour dernier", v: 1 }, { t: "Croire au destin", v: 1 }],
        bravo: "Bravo ! La maison de la foi tient debout sur ses six piliers." },
      quiz: [
        { q: "Combien la foi a-t-elle de piliers ?", c: ["Cinq", "Six", "Trois"], r: 1, e: "La foi a six piliers." },
        { q: "Qui était l'homme aux habits très blancs ?", c: ["Un voyageur", "Jibril", "Un marchand"], r: 1, e: "C'était Jibril, venu apprendre la religion aux compagnons." },
        { q: "Lequel est un pilier de la foi ?", c: ["Croire aux anges", "Croire aux porte-bonheur", "Croire aux fantômes"], r: 0, e: "Croire aux anges est un pilier de la foi." }
      ],
      applique: "Je pose des questions pour apprendre ma religion, comme les compagnons.",
      defi: "Avec un parent, dis les six piliers de la foi en comptant sur tes doigts.",
      parent: ["Muslim 8 (hadith de Jibril, rapporté par Umar) sert aussi au monde 1 pour la partie sur l'ihsan. Ici, on garde la partie sur la foi.",
        "Les cinq piliers de l'islam (monde 2) sont des actes ; les six piliers de la foi (iman) sont des choses auxquelles on croit."]
    },
    {
      id: "t59", titre: "Croire en Allah", court: "Allah", decor: "etoile1", icone: "etoile",
      but: "Le premier pilier, c'est croire en Allah. Allah est Unique. C'est Lui qui a tout créé.",
      coran: [
        { v: "59:22", d: "nuit2", simple: "Il n'y a pas d'autre dieu qu'Allah. Il connaît ce qu'on voit et ce qu'on ne voit pas. Il est le Tout Miséricordieux." },
        { v: "59:24", d: "jardin", simple: "Allah est le Créateur : c'est Lui qui a fait commencer toute chose. Il a les plus beaux noms. Tout dans le ciel et sur la terre dit Sa gloire." }
      ],
      prophete: [
        { titre: "Les beaux noms d'Allah", d: "etoile1", ref: "al-Bukhari 7392",
          texte: "Le Prophète, " + PSL + ", a dit qu'Allah a quatre-vingt-dix-neuf noms, cent moins un. Celui qui les apprend par cœur entrera au Paradis." }
      ],
      compagnons: [
        { titre: "Mu'adh part au Yémen", d: "caravane", ref: "al-Bukhari 7372",
          texte: "Le Prophète a envoyé son compagnon Mu'adh au Yémen, pour enseigner l'islam. Il lui a dit : « La première chose que tu leur apprendras, c'est qu'Allah est Unique. S'ils l'apprennent, dis-leur qu'il y a cinq prières par jour, puis la zakat pour aider les pauvres. »" }
      ],
      generations: [],
      portrait: { nom: "Mu'adh ibn Jabal", d: "lanternes", ref: "al-Bukhari 7372",
        texte: "Mu'adh ibn Jabal était un compagnon du Prophète. Il connaissait bien la religion. Le Prophète l'a choisi pour aller l'enseigner aux gens du Yémen, en commençant par le plus important : Allah est Unique." },
      jeu: { type: "vraifaux", q: "Vrai ou faux ? Allume la bonne lanterne.",
        items: [{ t: "Allah est Unique.", v: 1 }, { t: "Allah a créé toute chose.", v: 1 }, { t: "Allah ne voit pas la nuit.", v: 0 }, { t: "Allah a de très beaux noms.", v: 1 }, { t: "Allah a besoin de dormir.", v: 0 }],
        bravo: "Bravo ! Tu connais le premier pilier de la foi." },
      quiz: [
        { q: "Combien de noms d'Allah cite le hadith ?", c: ["Dix", "Quatre-vingt-dix-neuf", "Mille"], r: 1, e: "Le hadith parle de quatre-vingt-dix-neuf noms." },
        { q: "Qu'a enseigné Mu'adh en premier ?", c: ["Qu'Allah est Unique", "Le commerce", "La cuisine"], r: 0, e: "Mu'adh a commencé par enseigner qu'Allah est Unique." },
        { q: "Qui a créé toute chose ?", c: ["Les hommes", "Allah", "Le hasard"], r: 1, e: "C'est Allah, le Créateur, qui a créé toute chose." }
      ],
      applique: "Quand je vois une belle chose, je pense à Allah qui l'a créée.",
      defi: "Avec un parent, trouve trois beaux noms d'Allah dans les versets de ce thème.",
      parent: ["Consigne Diyanet 7-10 ans : ne pas entrer dans le détail des noms et attributs d'Allah. Le thème reste simple.",
        "Coran 59:23 n'est pas montré : un de ses noms y est traduit par « l'Orgueilleux », mot difficile à expliquer à un jeune enfant.",
        "al-Bukhari 7392 : « apprendre par cœur » est l'explication donnée dans le texte même ; les savants parlent aussi de comprendre les noms et d'agir avec."]
    },
    {
      id: "t60", titre: "Croire aux prophètes", court: "Les prophètes", decor: "chemin", icone: "i-lanterne",
      but: "Allah a envoyé des prophètes pour montrer le bon chemin aux gens. Le dernier, c'est notre Prophète Muhammad.",
      coran: [
        { v: "4:163", d: "livre", simple: "Allah a donné la révélation à Muhammad, comme à Noé, à Abraham, à Ismaël, à Isaac, à Jacob, à Jésus, à Job, à Jonas, à Aaron et à Salomon. Et Il a donné les Psaumes à David." },
        { v: "33:40", d: "lanternes", simple: "Muhammad est le messager d'Allah, et le dernier des prophètes." }
      ],
      prophete: [
        { titre: "La dernière brique", d: "maison", ref: "al-Bukhari 3535",
          texte: "Le Prophète, " + PSL + ", a dit : « Les prophètes avant moi et moi, c'est comme un homme qui a construit une très belle maison, mais il manque une brique dans un coin. Les gens en font le tour, ils l'admirent, et ils disent : si seulement cette brique était à sa place ! Je suis cette brique : je suis le dernier des prophètes. »" }
      ],
      compagnons: [
        { titre: "Le plus noble", d: "etoile1", ref: "al-Bukhari 3383",
          texte: "Des compagnons ont demandé au Prophète : « Qui est le plus noble des gens ? » Il a répondu : « Celui qui craint le plus Allah. » Ils ont dit que ce n'était pas leur question. Alors il a dit : « Yusuf, prophète d'Allah, fils du prophète Ya'qub, fils du prophète Ishaq, fils d'Ibrahim, l'ami d'Allah. »" }
      ],
      generations: [],
      jeu: { type: "vraifaux", q: "Comment sont les prophètes ? Allume la bonne lanterne.",
        items: [{ t: "Les prophètes disent toujours la vérité.", v: 1 }, { t: "Les prophètes gardent bien ce qu'on leur confie.", v: 1 }, { t: "Les prophètes cachent le message d'Allah.", v: 0 }, { t: "Les prophètes sont intelligents et sages.", v: 1 }, { t: "Il y aura un prophète après Muhammad.", v: 0 }],
        bravo: "Bravo ! Les prophètes sont honnêtes, sages, et ils transmettent le message d'Allah." },
      quiz: [
        { q: "Qui est le dernier des prophètes ?", c: ["Moïse", "Muhammad", "Noé"], r: 1, e: "Muhammad est le dernier des prophètes." },
        { q: "Dans le hadith, le Prophète se compare à quoi ?", c: ["Une brique", "Une porte", "Une fenêtre"], r: 0, e: "Il est la dernière brique qui finit la belle maison." },
        { q: "Qui était le père de Yusuf ?", c: ["Le prophète Ya'qub", "Un roi", "Personne"], r: 0, e: "Yusuf était le fils du prophète Ya'qub." }
      ],
      applique: "Comme les prophètes, je dis la vérité et je garde bien ce qu'on me confie.",
      defi: "Avec un parent, retrouve les noms des prophètes cités dans le verset 4:163.",
      parent: ["Qualités des prophètes, comme on les enseigne dans les manuels hanafites turcs (ilmihal) : sıdk (dire vrai), emanet (être digne de confiance), tebliğ (transmettre le message), fetanet (intelligence), ismet (être protégé des péchés). Le jeu en reprend quatre avec des mots simples.",
        "Coran 16:36 n'a pas été retenu : sa fin parle de punition, trop dure pour ce thème.",
        "Les histoires des prophètes viendront dans le monde 11."]
    },
    {
      id: "t61", titre: "Croire aux livres", court: "Les livres", decor: "livre", icone: "livre",
      but: "Allah a envoyé des livres à certains prophètes. Le dernier livre, c'est le Coran.",
      coran: [
        { v: "3:3", d: "livre", simple: "Allah a fait descendre le Coran avec la vérité. Il confirme les livres d'avant. Avant, Allah avait fait descendre la Torah et l'Évangile." },
        { v: "87:18", d: "plume", simple: "Ce que dit cette sourate se trouvait déjà dans les feuilles anciennes…" },
        { v: "87:19", d: "plume", simple: "…les feuilles d'Abraham et de Moïse." }
      ],
      tableau: [
        { titre: "Les livres et les prophètes", cols: ["Le livre", "Le prophète"],
          lignes: [["La Torah (Tawrat)", "Moïse (Musa)"], ["Les Psaumes (Zabur)", "David (Dawud)"], ["L'Évangile (Injil)", "Jésus (Isa)"], ["Le Coran", "Muhammad"], ["Les feuilles (Suhuf)", "Abraham (Ibrahim) et Moïse"]],
          lire: "La Torah a été donnée à Moïse. Les Psaumes, à David. L'Évangile, à Jésus. Le Coran, à Muhammad. Et des feuilles ont été données à Abraham et à Moïse. Le Coran est le dernier livre.",
          ref: "Coran 3:3, 4:163, 87:18-19" }
      ],
      prophete: [
        { titre: "Le plus beau miracle", d: "livre", ref: "al-Bukhari 4981",
          texte: "Le Prophète, " + PSL + ", a dit que chaque prophète a reçu des miracles, et que les gens ont cru grâce à eux. Mais lui, il a reçu la révélation qu'Allah lui a envoyée : le Coran." }
      ],
      compagnons: [
        { titre: "Le câlin d'Ibn Abbas", d: "coeur", ref: "al-Bukhari 75",
          texte: "Ibn Abbas était un enfant. Un jour, le Prophète l'a pris dans ses bras, et il a dit : « Ô Allah, apprends-lui le Livre. » Ibn Abbas est devenu un très grand savant du Coran." }
      ],
      generations: [],
      portrait: { nom: "Abdullah ibn Abbas", d: "lanternes", ref: "al-Bukhari 75",
        texte: "Abdullah ibn Abbas était le cousin du Prophète. Petit, il a reçu une belle invocation : que Allah lui apprenne le Livre. Plus tard, les gens venaient le voir pour comprendre le Coran." },
      jeu: { type: "paires", q: "Relie chaque livre au prophète qui l'a reçu.",
        items: [{ g: "La Torah", d: "livre", t: "Moïse" }, { g: "Les Psaumes", d: "plume", t: "David" }, { g: "L'Évangile", d: "lampe", t: "Jésus" }, { g: "Le Coran", d: "lumiere", t: "Muhammad" }],
        bravo: "Bravo ! Tu connais les livres d'Allah et leurs prophètes." },
      quiz: [
        { q: "Quel est le dernier livre d'Allah ?", c: ["La Torah", "Le Coran", "Les Psaumes"], r: 1, e: "Le Coran est le dernier livre." },
        { q: "À qui ont été donnés les Psaumes ?", c: ["À David", "À Noé", "À Yusuf"], r: 0, e: "Les Psaumes ont été donnés à David." },
        { q: "Qu'a demandé le Prophète pour Ibn Abbas ?", c: ["Qu'il soit riche", "Qu'Allah lui apprenne le Livre", "Qu'il soit grand"], r: 1, e: "Il a demandé qu'Allah lui apprenne le Livre." }
      ],
      applique: "Je prends soin du Coran : je le pose dans un endroit propre.",
      defi: "Avec un parent, montre où est rangé le Coran à la maison, et lis ensemble une petite sourate.",
      parent: ["La foi musulmane : ces livres venaient d'Allah ; seul le Coran est resté tel qu'il a été révélé. L'appli le dit simplement, sans comparer les religions.",
        "al-Bukhari 4986 (la mise par écrit du Coran) est déjà au monde 6."]
    },
    {
      id: "t62", titre: "Croire aux anges", court: "Les anges", decor: "lumiere", icone: "soleil",
      but: "Les anges sont créés par Allah. On ne les voit pas, mais ils sont là, et ils obéissent toujours à Allah.",
      coran: [
        { v: "82:10", d: "lumiere", simple: "Des gardiens veillent sur nous…" },
        { v: "82:11", d: "plume", simple: "…des anges nobles qui écrivent…" },
        { v: "82:12", d: "livre", simple: "…et qui savent ce que nous faisons." }
      ],
      prophete: [
        { titre: "Les anges de l'aube et de l'après-midi", d: "ciel0", ref: "al-Bukhari 555",
          texte: "Le Prophète, " + PSL + ", a dit que des anges viennent auprès de nous, la nuit et le jour, à tour de rôle. Ils se retrouvent à la prière de l'aube et à la prière de l'après-midi. Quand ils remontent, Allah, qui sait tout, leur demande : « Comment avez-vous laissé Mes serviteurs ? » Ils répondent : « Nous les avons laissés en train de prier, et nous les avons trouvés en train de prier. »" }
      ],
      compagnons: [
        { titre: "Créés de lumière", d: "lumiere", ref: "Muslim 2996",
          texte: "Aïcha, la femme du Prophète, a rapporté qu'il a dit : les anges ont été créés de lumière, les djinns d'une flamme de feu, et Adam de ce qu'Allah nous a décrit dans le Coran." }
      ],
      generations: [],
      jeu: { type: "vraifaux", q: "Vrai ou faux ? Allume la bonne lanterne.",
        items: [{ t: "Les anges sont créés de lumière.", v: 1 }, { t: "Les anges obéissent toujours à Allah.", v: 1 }, { t: "On peut dessiner un ange.", v: 0 }, { t: "Des anges écrivent ce que nous faisons.", v: 1 }, { t: "Les anges désobéissent à Allah.", v: 0 }],
        bravo: "Bravo ! Les anges obéissent à Allah, et ils écrivent nos actions." },
      quiz: [
        { q: "De quoi sont créés les anges ?", c: ["De lumière", "De terre", "D'eau"], r: 0, e: "Les anges sont créés de lumière." },
        { q: "Où les anges se retrouvent-ils ?", c: ["Au marché", "À la prière de l'aube et de l'après-midi", "À la plage"], r: 1, e: "Ils se retrouvent à la prière de l'aube et à la prière de l'après-midi." },
        { q: "Que disent les anges à Allah ?", c: ["Ils dormaient", "Ils priaient", "Ils jouaient"], r: 1, e: "Ils disent : nous les avons laissés en train de prier, et trouvés en train de prier." }
      ],
      applique: "Je fais de belles actions : les anges les écrivent.",
      defi: "Avec un parent, fais la prière de l'aube ou de l'après-midi, au moment où les anges se retrouvent.",
      parent: ["Consigne Diyanet 7-10 ans : parler des qualités et des missions des anges sans détails. Aucun dessin d'ange dans l'appli, comme le veut la règle du programme.",
        "La phrase « on peut dessiner un ange » est marquée fausse pour rester cohérente avec la règle de l'appli : pas de représentation des anges.",
        "Muslim 2996 : la fin parle d'Adam « tel qu'il vous a été décrit », c'est-à-dire créé d'argile."]
    },
    {
      id: "t63", titre: "Croire au Jour dernier", court: "Le Jour dernier", decor: "jardin", icone: "i-fleur",
      but: "Un jour, cette vie finira, et une autre vie commencera. Allah récompensera chaque belle action, même toute petite.",
      coran: [
        { v: "99:7", d: "graine", simple: "Celui qui fait un bien, même aussi petit qu'un grain de poussière, le verra…" },
        { v: "99:8", d: "balance", simple: "…et celui qui fait un mal, même tout petit, le verra aussi." },
        { v: "32:17", d: "jardin", simple: "Personne ne sait quelles belles surprises sont gardées pour les croyants, en récompense de leurs bonnes actions." }
      ],
      prophete: [
        { titre: "Ce qu'aucun œil n'a vu", d: "jardin", ref: "al-Bukhari 3244",
          texte: "Le Prophète, " + PSL + ", a dit qu'Allah a dit : « J'ai préparé pour Mes serviteurs pieux ce qu'aucun œil n'a vu, ce qu'aucune oreille n'a entendu, et ce que personne n'a jamais imaginé. »" }
      ],
      compagnons: [
        { titre: "Avec ceux qu'on aime", d: "coeur", ref: "al-Bukhari 3688",
          texte: "Un homme a demandé au Prophète : « Quand viendra l'Heure ? » Le Prophète a demandé : « Qu'as-tu préparé pour elle ? » L'homme a dit : « Rien, sauf que j'aime Allah et Son messager. » Le Prophète a dit : « Tu seras avec ceux que tu aimes. » Anas a raconté : « Rien ne nous a rendus aussi heureux que cette parole. »" }
      ],
      generations: [],
      portrait: { nom: "Anas ibn Malik", d: "lanternes", ref: "al-Bukhari 3688",
        texte: "Anas ibn Malik était un compagnon du Prophète. Il a dit : « J'aime le Prophète, Abu Bakr et Umar, et j'espère être avec eux grâce à cet amour. »" },
      jeu: { type: "vraifaux", q: "Vrai ou faux ? Allume la bonne lanterne.",
        items: [{ t: "Allah voit même une toute petite bonne action.", v: 1 }, { t: "Une petite bonne action ne compte pas.", v: 0 }, { t: "Au Paradis, il y a des choses que personne n'a jamais vues.", v: 1 }, { t: "Celui qui aime Allah et Son messager sera avec ceux qu'il aime.", v: 1 }],
        bravo: "Bravo ! Chaque bonne action compte, même la plus petite." },
      quiz: [
        { q: "Une toute petite bonne action, est-ce qu'elle compte ?", c: ["Oui", "Non"], r: 0, e: "Oui ! Même un bien aussi petit qu'un grain de poussière, on le verra." },
        { q: "Qu'avait préparé l'homme pour l'Heure ?", c: ["Beaucoup d'argent", "L'amour d'Allah et de Son messager", "Rien du tout"], r: 1, e: "Il aimait Allah et Son messager." },
        { q: "Qu'a dit le Prophète à cet homme ?", c: ["Tu seras avec ceux que tu aimes", "Tu dois partir", "Reviens demain"], r: 0, e: "Il a dit : tu seras avec ceux que tu aimes." }
      ],
      applique: "Je fais de petites bonnes actions chaque jour : un sourire, un merci, un coup de main.",
      defi: "Avec un parent, compte ce soir toutes les petites bonnes actions de ta journée.",
      parent: ["Consigne Diyanet 7-10 ans : parler de l'au-delà sans faire peur. Le thème parle surtout de récompense et d'amour ; l'enfer n'est pas décrit.",
        "Coran 99:8 parle aussi du mal : l'explication reste douce (« on le verra aussi »). À compléter selon l'âge de l'enfant."]
    },
    {
      id: "t64", titre: "Croire au destin", court: "Le destin", decor: "sablier", icone: "i-lune",
      but: "Allah sait tout ce qui s'est passé et tout ce qui va se passer. Chaque chose arrive à son moment. C'est croire au destin.",
      coran: [
        { v: "54:49", d: "etoile1", simple: "Allah a créé toute chose avec une juste mesure." },
        { v: "9:51", d: "lanternes", simple: "Dis : rien ne nous arrivera, sauf ce qu'Allah a écrit pour nous. Il est notre Maître, et c'est en Lui que les croyants mettent leur confiance." }
      ],
      prophete: [
        { titre: "Le croyant fort", d: "rocher", ref: "Muslim 2664",
          texte: "Le Prophète, " + PSL + ", a dit : le croyant fort est meilleur et plus aimé d'Allah que le croyant faible, et il y a du bien en chacun. Cherche ce qui t'est utile, demande l'aide d'Allah, et ne baisse pas les bras. Si quelque chose t'arrive, ne dis pas : « Si j'avais fait ça, ce serait arrivé autrement. » Dis plutôt : « Allah l'a décidé, et Il fait ce qu'Il veut. »" }
      ],
      compagnons: [
        { titre: "Umar et la maladie", d: "caravane", ref: "al-Bukhari 5729",
          texte: "Umar voyageait vers le pays de Sham. On lui a dit qu'une maladie s'y répandait. Il a demandé conseil, puis il a décidé de rentrer. Abu Ubayda lui a dit : « Tu fuis le destin d'Allah ? » Umar a répondu : « Oui, nous passons du destin d'Allah au destin d'Allah. » Il a expliqué : si tes chameaux arrivent dans une vallée avec un côté vert et un côté sec, que tu choisisses l'un ou l'autre, c'est par le destin d'Allah." }
      ],
      generations: [],
      jeu: { type: "vraifaux", q: "Vrai ou faux ? Allume la bonne lanterne.",
        items: [{ t: "Allah sait tout ce qui va arriver.", v: 1 }, { t: "Croire au destin, c'est ne plus rien faire.", v: 0 }, { t: "Je fais des efforts, et je demande l'aide d'Allah.", v: 1 }, { t: "Umar a fait attention à la maladie.", v: 1 }, { t: "Quand ça ne va pas, je dis toujours « si seulement ».", v: 0 }],
        bravo: "Bravo ! On fait des efforts, on fait attention, et on a confiance en Allah." },
      quiz: [
        { q: "Qui sait tout ce qui va arriver ?", c: ["Personne", "Allah", "Les devins"], r: 1, e: "Seul Allah sait tout ce qui va arriver." },
        { q: "Pourquoi Umar est-il rentré ?", c: ["Il avait peur du noir", "Une maladie se répandait là-bas", "Il était fatigué"], r: 1, e: "Une maladie se répandait au pays de Sham." },
        { q: "Que dire quand quelque chose de triste arrive ?", c: ["Si seulement…", "Allah l'a décidé, et Il fait ce qu'Il veut", "Ce n'est pas juste"], r: 1, e: "On dit : Allah l'a décidé, et Il fait ce qu'Il veut." }
      ],
      applique: "Je fais de mon mieux, je demande l'aide d'Allah, et je garde confiance en Lui.",
      defi: "La prochaine fois que quelque chose ne marche pas, dis avec un parent : « Allah l'a décidé, et Il fait ce qu'Il veut. »",
      parent: ["Consigne Diyanet 7-10 ans : seulement les définitions. Kader : Allah sait de toute éternité tout ce qui arrivera. Kaza : les choses arrivent quand leur moment vient, comme Allah l'a su.",
        "al-Bukhari 5729 est long (conseil des émigrés, des Ansar, puis hadith d'Abd ar-Rahman ibn Awf sur l'épidémie) : l'enfant n'en entend que l'essentiel.",
        "Muslim 2653 (le destin écrit avant la création) n'a pas pu être vérifié avec sa source ; il n'est pas utilisé."]
    }
  ]
});

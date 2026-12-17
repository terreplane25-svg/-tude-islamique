/* Monde 11 - Les histoires des prophètes.
   Liste du programme Diyanet 7-10 ans (« Peygamberleri Tanıyorum ») : Adam, Nuh, Ibrahim, Yusuf, Musa, Süleyman, Eyyüb, Yunus, Isa.
   Consignes : sources sahih, pas de détails, métier / rôle / qualité principale (patience d'Ayyub, confiance de Yunus,
   soumission d'Ibrahim), et l'invocation du prophète dans le Coran (ex. Sulayman, an-Naml 27:19).
   Aucune image de prophète ni de personne : seulement des décors (arche, mer, fourmis…).
   Les étapes Prophète / Compagnons sont facultatives ici (listes vides = étape sautée). */
var PAIX = "que la paix soit sur lui";
MONDES.push({
  id: "m11", titre: "Les histoires des prophètes", sous: "Neuf prophètes, neuf belles leçons", couleur: "#2f78b8",
  themes: [
    {
      id: "t65", titre: "Adam, le premier homme", court: "Adam", decor: "jardin", icone: "i-salam",
      but: "Adam, " + PAIX + ", est le premier homme et le premier prophète. Allah lui a appris beaucoup de choses, et la belle salutation des musulmans.",
      coran: [
        { v: "2:31", d: "livre", simple: "Allah a appris à Adam le nom de toutes les choses. Puis Il a demandé aux anges de dire ces noms : eux ne les connaissaient pas." },
        { v: "7:23", d: "nuit2", simple: "Adam et sa femme ont fait une erreur. Ils ont demandé pardon : « Notre Seigneur, nous nous sommes fait du tort. Si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons perdants. » Et Allah leur a pardonné." }
      ],
      prophete: [
        { titre: "La première salutation", d: "lumiere", ref: "al-Bukhari 3326",
          texte: "Le Prophète, " + PSL + ", a raconté : quand Allah a créé Adam, Il lui a dit d'aller saluer un groupe d'anges, et d'écouter leur réponse, car ce serait sa salutation et celle de ses enfants. Adam a dit : « As-salamu alaykum. » Les anges ont répondu : « As-salamu alayka wa rahmatullah. » Ils ont ajouté « wa rahmatullah », la miséricorde d'Allah." }
      ],
      compagnons: [
        { titre: "Saluer tout le monde", d: "quartier", ref: "al-Bukhari 12",
          texte: "Un homme a demandé au Prophète : « Quelles sont les meilleures choses en islam ? » Il a répondu : « Donner à manger, et saluer ceux que tu connais et ceux que tu ne connais pas. »" }
      ],
      generations: [],
      jeu: { type: "histoire", q: "Que dis-tu ? Choisis la bonne réponse.",
        items: [
          { s: "Tu entres dans la maison, ta famille est là.", c: ["Je dis : As-salamu alaykum !", "Je ne dis rien."], r: 0 },
          { s: "Ton ami te dit : As-salamu alaykum.", c: ["Je l'ignore.", "Je réponds : Wa alaykum as-salam !"], r: 1 },
          { s: "Tu as fait une bêtise, comme Adam a fait une erreur.", c: ["Je cache tout.", "Je demande pardon à Allah, et je répare."], r: 1 }
        ],
        bravo: "Bravo ! Tu salues comme Adam, et tu sais demander pardon." },
      quiz: [
        { q: "Qui est le premier homme ?", c: ["Nuh", "Adam", "Musa"], r: 1, e: "Adam est le premier homme, et le premier prophète." },
        { q: "Qu'ont ajouté les anges à la salutation d'Adam ?", c: ["Bonne nuit", "Wa rahmatullah", "Rien"], r: 1, e: "Ils ont ajouté « wa rahmatullah » : et la miséricorde d'Allah." },
        { q: "Qu'a fait Adam après son erreur ?", c: ["Il a demandé pardon", "Il s'est caché", "Il a menti"], r: 0, e: "Adam a demandé pardon à Allah, et Allah lui a pardonné." }
      ],
      applique: "Je dis « As-salamu alaykum » en entrant, et je réponds toujours au salam.",
      defi: "Aujourd'hui, salue avec le salam chaque personne de ta famille.",
      parent: ["al-Bukhari 3326 précise aussi la grande taille d'Adam : ce détail n'est pas raconté.",
        "Coran 7:23 : la faute d'Adam et de son épouse est dite simplement (« une erreur »), en insistant sur le pardon. Le programme Diyanet demande d'éviter les détails."]
    },
    {
      id: "t66", titre: "Nuh et l'arche", court: "Nuh", decor: "arche", icone: "i-bateau",
      but: "Nuh, " + PAIX + ", a appelé son peuple à adorer Allah pendant très longtemps. Allah lui a demandé de construire un grand bateau : l'arche.",
      coran: [
        { v: "11:41", d: "arche", simple: "Nuh a dit : « Montez dans l'arche. Qu'elle avance et qu'elle s'arrête au nom d'Allah. Mon Seigneur pardonne, et Il est très miséricordieux. »" },
        { v: "23:29", d: "arche", simple: "L'invocation de Nuh : « Seigneur, fais-moi descendre à un endroit béni. Tu es le meilleur pour faire arriver à bon port. »" },
        { v: "37:79", d: "arcenciel", simple: "Paix sur Nuh, dans le monde entier !" }
      ],
      prophete: [
        { titre: "Nous serons témoins", d: "lanternes", ref: "al-Bukhari 3339",
          texte: "Le Prophète, " + PSL + ", a dit : au Jour dernier, Allah demandera à Nuh : « As-tu transmis Mon message ? » Il dira : « Oui, mon Seigneur. » Son peuple dira : « Personne n'est venu nous voir. » Alors Nuh dira que Muhammad et sa communauté sont ses témoins. Et nous, les musulmans, nous dirons : oui, Nuh a bien transmis le message." }
      ],
      compagnons: [],
      generations: [],
      jeu: { type: "ordre", q: "Remets l'histoire de Nuh dans l'ordre.",
        items: [{ d: "quartier", t: "Nuh appelle son peuple" }, { d: "i-bateau", t: "Il construit l'arche" }, { d: "orage", t: "La grande pluie" }, { d: "arcenciel", t: "L'arche arrive en paix" }],
        bravo: "Bravo ! Nuh a été patient, et Allah l'a sauvé." },
      quiz: [
        { q: "Qu'a construit Nuh ?", c: ["Une maison", "Une arche, un grand bateau", "Un pont"], r: 1, e: "Nuh a construit l'arche, un grand bateau." },
        { q: "Que dit Nuh en montant dans l'arche ?", c: ["Au nom d'Allah", "Vite, vite !", "Rien"], r: 0, e: "Il a dit : qu'elle avance et s'arrête au nom d'Allah." },
        { q: "Qui sera témoin pour Nuh ?", c: ["Personne", "Les musulmans", "Les oiseaux"], r: 1, e: "Muhammad et sa communauté seront témoins que Nuh a transmis le message." }
      ],
      applique: "Quand je monte en voiture ou dans un bus, je dis « Bismillah », comme Nuh.",
      defi: "Avec un parent, fabrique un petit bateau en papier et dis « Bismillah » en le posant sur l'eau.",
      parent: ["Le programme Diyanet demande de ne pas entrer dans les détails : le déluge et la perte du peuple de Nuh ne sont pas racontés ici.",
        "Coran 11:44 (fin du déluge) n'a pas été retenu : sa fin parle de la perte des injustes. 37:79 sert de conclusion."]
    },
    {
      id: "t67", titre: "Ibrahim, l'ami d'Allah", court: "Ibrahim", decor: "kaaba", icone: "i-kaaba",
      but: "Ibrahim, " + PAIX + ", faisait toujours confiance à Allah. Avec son fils Ismaïl, il a construit la Kaaba.",
      coran: [
        { v: "2:131", d: "etoile1", simple: "Allah a dit à Ibrahim : « Soumets-toi. » Il a répondu tout de suite : « Je me soumets au Seigneur de l'univers. »" },
        { v: "2:127", d: "kaaba", simple: "Ibrahim et Ismaïl élevaient les murs de la Kaaba. Ils disaient : « Notre Seigneur, accepte ceci de notre part. Tu entends tout et Tu sais tout. »" }
      ],
      prophete: [
        { titre: "Allah ne nous abandonnera pas", d: "desert", ref: "al-Bukhari 3364",
          texte: "Le Prophète, " + PSL + ", a raconté : Ibrahim a laissé sa femme Hajar et son bébé Ismaïl près de la Kaaba, dans une vallée sans personne, sur l'ordre d'Allah. Hajar a demandé : « Est-ce Allah qui te l'a ordonné ? » Il a dit : « Oui. » Elle a dit : « Alors Il ne nous abandonnera pas. » Plus tard, quand l'eau a manqué, elle a couru sept fois entre les collines de Safa et Marwa. Et Allah a fait jaillir l'eau de Zamzam." }
      ],
      compagnons: [],
      generations: [],
      jeu: { type: "vraifaux", q: "Vrai ou faux ? Allume la bonne lanterne.",
        items: [{ t: "Ibrahim et Ismaïl ont construit la Kaaba.", v: 1 }, { t: "Hajar a fait confiance à Allah.", v: 1 }, { t: "Ibrahim a refusé d'obéir à Allah.", v: 0 }, { t: "Allah a fait jaillir l'eau de Zamzam.", v: 1 }, { t: "On fait confiance à Allah seulement quand tout va bien.", v: 0 }],
        bravo: "Bravo ! Comme Ibrahim et Hajar, on fait confiance à Allah." },
      quiz: [
        { q: "Qui a construit la Kaaba avec Ibrahim ?", c: ["Son fils Ismaïl", "Personne", "Un roi"], r: 0, e: "Ibrahim et son fils Ismaïl ont élevé les murs de la Kaaba." },
        { q: "Qu'a dit Hajar ?", c: ["J'ai peur", "Alors Allah ne nous abandonnera pas", "Je pars"], r: 1, e: "Hajar a dit : alors Allah ne nous abandonnera pas." },
        { q: "Combien de fois Hajar a-t-elle couru entre Safa et Marwa ?", c: ["Trois fois", "Sept fois", "Une fois"], r: 1, e: "Sept fois. Les pèlerins le font encore aujourd'hui." }
      ],
      applique: "Quand c'est difficile, je fais de mon mieux et je fais confiance à Allah.",
      defi: "Avec un parent, bois un verre d'eau en disant « Bismillah », et parle de l'eau de Zamzam.",
      parent: ["al-Bukhari 3364 est très long (installation à La Mecque, tribu de Jurhum, visites d'Ibrahim) : on garde la confiance de Hajar, Safa et Marwa, et Zamzam.",
        "Le texte dit qu'un ange a fait jaillir l'eau : l'appli dit simplement « Allah a fait jaillir l'eau ».",
        "L'invocation d'Ibrahim pour ses parents (Coran 14:41) est déjà au monde 7."]
    },
    {
      id: "t68", titre: "Yusuf, le patient", court: "Yusuf", decor: "etoile1", icone: "etoile",
      but: "Yusuf, " + PAIX + ", a vécu beaucoup d'épreuves. Il est resté patient et honnête, et Allah l'a élevé. Il gardait les réserves de tout un pays.",
      coran: [
        { v: "12:4", d: "nuit2", simple: "Yusuf a dit à son père : « J'ai vu en rêve onze étoiles, le soleil et la lune, qui se prosternaient devant moi. »" },
        { v: "12:55", d: "epis", simple: "Yusuf a dit au roi : « Confie-moi les réserves du pays. Je sais bien les garder, et je m'y connais. » C'était son travail : bien garder la nourriture de tout le monde." },
        { v: "12:101", d: "lanternes", simple: "L'invocation de Yusuf : « Seigneur, Tu m'as donné beaucoup, et Tu m'as appris à comprendre les rêves. Tu es mon protecteur, dans cette vie et dans l'autre. Fais-moi mourir musulman, et mets-moi avec les gens bons. »" }
      ],
      prophete: [
        { titre: "La moitié de la beauté", d: "lumiere", ref: "Muslim 162",
          texte: "Le Prophète, " + PSL + ", a raconté son voyage de la nuit dans les cieux. Il a dit qu'il a vu Yusuf, à qui on avait donné la moitié de la beauté. Yusuf l'a bien accueilli, et il a fait une invocation pour lui." }
      ],
      compagnons: [],
      generations: [],
      jeu: { type: "allumer", vue: "etoiles", q: "Allume une étoile pour chaque qualité de Yusuf.", bouton: "Moi aussi !", oui: "Une étoile s'allume !",
        items: [{ t: "Il est patient." }, { t: "Il dit la vérité." }, { t: "Il fait bien son travail." }, { t: "Il pardonne à ses frères." }, { t: "Il remercie Allah." }],
        bravo: "Bravo ! Le ciel brille, comme les qualités de Yusuf." },
      quiz: [
        { q: "Qu'a vu Yusuf en rêve ?", c: ["Onze étoiles, le soleil et la lune", "Un lion", "La mer"], r: 0, e: "Il a vu onze étoiles, le soleil et la lune." },
        { q: "Quel travail a demandé Yusuf ?", c: ["Garder les réserves du pays", "Être berger", "Construire un bateau"], r: 0, e: "Il a demandé à garder les réserves du pays." },
        { q: "Qu'a fait Yusuf avec ses frères ?", c: ["Il s'est vengé", "Il leur a pardonné", "Il est parti"], r: 1, e: "Yusuf a pardonné à ses frères." }
      ],
      applique: "Je fais bien mon travail, même quand personne ne me regarde, comme Yusuf.",
      defi: "Ce soir, avec un parent, regarde le ciel et compte les étoiles que tu vois.",
      parent: ["Le pardon de Yusuf à ses frères (Coran 12:90-92) est raconté au monde 6 ; ici il est seulement rappelé dans le jeu.",
        "Muslim 162 (voyage nocturne) : l'appli ne garde que la rencontre avec Yusuf.",
        "L'histoire du puits et de la prison est laissée aux parents, selon l'âge de l'enfant."]
    },
    {
      id: "t69", titre: "Musa, le berger", court: "Musa", decor: "moutons", icone: "i-mouton",
      but: "Musa, " + PAIX + ", a été berger : il gardait des moutons. Allah lui a parlé, et l'a envoyé auprès de Pharaon. Musa a demandé de l'aide à Allah.",
      coran: [
        { v: "20:18", d: "moutons", simple: "Musa a dit : « C'est mon bâton. Je m'appuie dessus, et je fais tomber les feuilles pour mes moutons. »" },
        { v: "20:25", d: "lumiere", simple: "L'invocation de Musa : « Seigneur, ouvre-moi la poitrine », c'est-à-dire : donne-moi du courage et le cœur tranquille…" },
        { v: "20:26", d: "chemin", simple: "« …facilite-moi ma mission… »" },
        { v: "20:27", d: "plume", simple: "« …dénoue le nœud de ma langue… »" },
        { v: "20:28", d: "quartier", simple: "« …pour qu'ils comprennent ce que je dis. »" }
      ],
      prophete: [
        { titre: "Le jour d'Achoura", d: "ramadan", ref: "al-Bukhari 2004",
          texte: "Quand le Prophète, " + PSL + ", est arrivé à Médine, il a vu des gens jeûner le jour d'Achoura. Ils ont dit : « C'est le jour où Allah a sauvé Musa et son peuple, alors Musa a jeûné ce jour-là. » Le Prophète a dit : « Nous sommes plus proches de Musa. » Il a jeûné ce jour, et il a demandé aux musulmans de le jeûner." }
      ],
      compagnons: [],
      generations: [],
      jeu: { type: "ordre", q: "Remets l'invocation de Musa dans l'ordre. Le récitant te la lira.",
        items: [{ v: "20:25" }, { v: "20:26" }, { v: "20:27" }, { v: "20:28" }],
        bravo: "Bravo ! Tu connais l'invocation de Musa.", rate: "Pas encore ce verset. Écoute bien, et cherche le verset suivant." },
      quiz: [
        { q: "Que faisait Musa avec son bâton ?", c: ["Il faisait tomber les feuilles pour ses moutons", "Il jouait au ballon", "Rien"], r: 0, e: "Il s'appuyait dessus, et faisait tomber les feuilles pour ses moutons." },
        { q: "Que demande Musa dans son invocation ?", c: ["Des bonbons", "Du courage et des mots clairs", "De dormir"], r: 1, e: "Il demande qu'Allah lui ouvre la poitrine, facilite sa mission et dénoue sa langue." },
        { q: "Quel jour Allah a-t-Il sauvé Musa ?", c: ["Le jour d'Achoura", "Le jour de l'Aïd", "Un lundi"], r: 0, e: "C'est le jour d'Achoura." }
      ],
      applique: "Avant une chose difficile, je dis l'invocation de Musa, apprise avec le récitant.",
      defi: "Avant d'aller à l'école ou de parler devant les autres, demande l'aide d'Allah avec un parent.",
      parent: ["Le Prophète a dit que tous les prophètes ont gardé des moutons (al-Bukhari 2262, déjà au monde 6).",
        "Le jeûne d'Achoura (10 muharram) est une sunna. Pharaon et la mer ouverte ne sont pas racontés en détail."]
    },
    {
      id: "t70", titre: "Sulayman et la fourmi", court: "Sulayman", decor: "fourmis", icone: "i-fourmi",
      but: "Sulayman, " + PAIX + ", était un prophète et un roi. Allah lui avait appris le langage des oiseaux. Un jour, il a entendu une petite fourmi…",
      coran: [
        { v: "27:16", d: "oiseau", simple: "Sulayman était le fils de Dawud. Il a dit : « On nous a appris le langage des oiseaux, et on nous a donné beaucoup de choses. C'est une grande grâce d'Allah. »" },
        { v: "27:18", d: "fourmis", simple: "Ils sont arrivés à la vallée des fourmis. Une fourmi a dit : « Fourmis, rentrez dans vos maisons ! Sulayman et son armée pourraient vous écraser sans le faire exprès. »" },
        { v: "27:19", d: "jardin", simple: "Sulayman a souri. Il a dit : « Seigneur, aide-moi à Te remercier pour Tes bienfaits, sur moi et sur mes parents, et à faire le bien que Tu aimes. Fais-moi entrer, par Ta miséricorde, parmi Tes serviteurs vertueux. »" }
      ],
      prophete: [
        { titre: "Le travail de Dawud", d: "i-main", ref: "al-Bukhari 2072",
          texte: "Le Prophète, " + PSL + ", a dit que le meilleur repas, c'est celui qu'on gagne avec le travail de ses mains. Et le prophète Dawud, le père de Sulayman, mangeait de ce qu'il gagnait avec ses mains." }
      ],
      compagnons: [],
      generations: [],
      jeu: { type: "attrape", q: "Comme Sulayman, dis merci à Allah : touche chaque bienfait.",
        items: [{ d: "i-coeur", t: "mes parents" }, { d: "i-pomme", t: "la nourriture" }, { d: "i-maison", t: "ma maison" }, { d: "i-oiseau", t: "les animaux" }, { d: "i-eau", t: "l'eau" }, { d: "livre", t: "le savoir" }],
        bravo: "Al-hamdu lillah ! Comme Sulayman, tu remercies Allah pour Ses bienfaits." },
      quiz: [
        { q: "Quel langage Sulayman comprenait-il ?", c: ["Le langage des oiseaux", "Aucun", "Celui des poissons seulement"], r: 0, e: "Allah lui avait appris le langage des oiseaux." },
        { q: "Qu'a fait Sulayman en entendant la fourmi ?", c: ["Il s'est fâché", "Il a souri et remercié Allah", "Il a couru"], r: 1, e: "Il a souri, et il a remercié Allah." },
        { q: "Comment Dawud gagnait-il sa nourriture ?", c: ["Avec le travail de ses mains", "Il ne travaillait pas", "Il demandait aux autres"], r: 0, e: "Dawud mangeait de ce qu'il gagnait avec ses mains." }
      ],
      applique: "Je fais attention aux petites bêtes, et je remercie Allah pour mes parents.",
      defi: "Avec un parent, observe des fourmis dehors sans les écraser, et dis « Al-hamdu lillah ».",
      parent: ["L'invocation de Sulayman (Coran 27:19) est celle que cite le programme Diyanet.",
        "Métier de Dawud : Allah lui a appris à fabriquer des cottes de mailles (Coran 21:80)."]
    },
    {
      id: "t71", titre: "Ayyub, le très patient", court: "Ayyub", decor: "fontaine", icone: "goutte",
      but: "Ayyub, " + PAIX + ", a été très malade pendant longtemps. Il ne s'est jamais fâché contre Allah. Il a été patient, et Allah l'a guéri.",
      coran: [
        { v: "21:83", d: "nuit2", simple: "Ayyub a appelé son Seigneur : « Le mal m'a touché, et Toi, Tu es le plus miséricordieux de tous. »" },
        { v: "38:42", d: "fontaine", simple: "Allah lui a dit : « Frappe le sol avec ton pied : voici une eau fraîche pour te laver et pour boire. »" },
        { v: "21:84", d: "jardin", simple: "Allah l'a exaucé : Il a enlevé son mal, et lui a rendu sa famille, et encore plus. C'est un rappel pour ceux qui adorent Allah." }
      ],
      prophete: [
        { titre: "Les sauterelles d'or", d: "lumiere", ref: "al-Bukhari 279",
          texte: "Le Prophète, " + PSL + ", a raconté : un jour, des sauterelles en or sont tombées près d'Ayyub. Il s'est mis à les ramasser. Allah lui a dit : « Ayyub, ne t'ai-Je pas assez donné ? » Ayyub a répondu : « Si, mon Seigneur ! Mais je ne peux jamais me passer de Tes bienfaits. »" }
      ],
      compagnons: [],
      generations: [],
      jeu: { type: "patience", q: "Patient comme Ayyub : attends que le fruit soit mûr.", tours: 2,
        bravo: "Bravo ! Tu as attendu le bon moment. Ayyub était patient, et Allah l'a récompensé.", trop: "Patience ! Le fruit n'est pas encore mûr." },
      quiz: [
        { q: "Quelle est la grande qualité d'Ayyub ?", c: ["La patience", "La vitesse", "La force"], r: 0, e: "Ayyub est connu pour sa patience." },
        { q: "Qu'a dit Ayyub à Allah quand il était malade ?", c: ["Ce n'est pas juste", "Tu es le plus miséricordieux", "Rien"], r: 1, e: "Il a dit : le mal m'a touché, et Tu es le plus miséricordieux de tous." },
        { q: "Qu'a fait Allah pour Ayyub ?", c: ["Il l'a guéri et lui a rendu sa famille", "Rien", "Il l'a oublié"], r: 0, e: "Allah l'a guéri, et lui a rendu sa famille, et encore plus." }
      ],
      applique: "Quand je suis malade ou triste, je suis patient et je demande à Allah.",
      defi: "La prochaine fois que tu attends (le repas, ton tour), attends calmement et dis « Ya Allah, donne-moi la patience ».",
      parent: ["Le programme Diyanet cite justement la patience d'Ayyub. La maladie n'est pas décrite : les récits détaillés ne viennent pas de sources sahih.",
        "al-Bukhari 279 précise qu'Ayyub se lavait : l'appli dit seulement que des sauterelles d'or sont tombées près de lui.",
        "Coran 38:44 (« Nous l'avons trouvé endurant ») n'est pas montré : son début demande une explication pour adultes."]
    },
    {
      id: "t72", titre: "Yunus et la baleine", court: "Yunus", decor: "mer", icone: "i-baleine",
      but: "Yunus, " + PAIX + ", est parti fâché, sans attendre l'ordre d'Allah. Il s'est retrouvé dans le ventre d'une baleine, dans le noir. Et il a fait une très belle invocation.",
      coran: [
        { v: "21:87", d: "mer", simple: "Yunus est parti fâché. Puis, dans le noir, il a appelé : « Il n'y a pas de dieu à part Toi. Gloire à Toi ! J'ai été parmi les injustes. »" },
        { v: "21:88", d: "lumiere", simple: "Allah l'a exaucé, et l'a sauvé de sa tristesse. C'est ainsi qu'Allah sauve les croyants." },
        { v: "37:146", d: "plante", simple: "Sur la plage, Allah a fait pousser une plante au-dessus de lui, pour le protéger." }
      ],
      prophete: [
        { titre: "L'invocation qui est exaucée", d: "nuit2", ref: "at-Tirmidhi 3505 (sahih)",
          texte: "Le Prophète, " + PSL + ", a dit : l'invocation de Yunus dans le ventre de la baleine était : (لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبۡحَٰنَكَ إِنِّي كُنتُ مِنَ ٱلظَّٰلِمِينَ) « Il n'y a pas de dieu à part Toi. Gloire à Toi ! J'ai été parmi les injustes. » Aucun musulman ne demande quelque chose avec cette invocation, sans qu'Allah lui réponde." }
      ],
      compagnons: [],
      generations: [],
      jeu: { type: "ordre", q: "Remets l'histoire de Yunus dans l'ordre.",
        items: [{ d: "arche", t: "Yunus part en bateau" }, { d: "mer", t: "Dans la baleine, il invoque Allah" }, { d: "soleil", t: "Allah le sauve sur la plage" }, { d: "plante", t: "Une plante le protège" }],
        bravo: "Bravo ! Yunus a fait confiance à Allah, et Allah l'a sauvé." },
      quiz: [
        { q: "Où était Yunus quand il a invoqué Allah ?", c: ["Dans le ventre d'une baleine", "Sur une montagne", "Dans une maison"], r: 0, e: "Il était dans le ventre de la baleine, dans le noir." },
        { q: "Allah a-t-Il répondu à Yunus ?", c: ["Oui, Il l'a sauvé", "Non"], r: 0, e: "Oui ! Allah l'a exaucé et l'a sauvé." },
        { q: "Que dit l'invocation de Yunus ?", c: ["Il n'y a pas de dieu à part Toi, gloire à Toi", "Je veux rentrer", "Rien"], r: 0, e: "« Il n'y a pas de dieu à part Toi. Gloire à Toi ! J'ai été parmi les injustes. »" }
      ],
      applique: "Quand j'ai un souci, je dis l'invocation de Yunus et je fais confiance à Allah.",
      defi: "Avec un parent, écoute plusieurs fois le verset 21:87 récité, et apprends l'invocation de Yunus.",
      parent: ["Dans le hadith, l'invocation est affichée en arabe (texte du Coran 21:87) et n'est pas lue par la voix française : seul Al-Husary récite le verset.",
        "at-Tirmidhi 3505 : sahih (Ahmad Shakir, al-Albani), isnad sahih (Zubair Ali Zai).",
        "Le programme Diyanet cite la confiance (tevekkül) de Yunus. Le Prophète a dit aussi : « Que personne ne dise que je suis meilleur que Yunus fils de Matta » (al-Bukhari 3395)."]
    },
    {
      id: "t73", titre: "Isa, fils de Maryam", court: "Isa", decor: "dattes", icone: "i-datte",
      but: "Isa, " + PAIX + ", est né sans père, par la volonté d'Allah. Bébé, il a parlé pour dire qu'il est le serviteur d'Allah. Il était très bon avec sa mère, Maryam.",
      coran: [
        { v: "19:30", d: "etoile1", simple: "Le bébé Isa a parlé : « Je suis le serviteur d'Allah. Il m'a donné le Livre, et Il a fait de moi un prophète. »" },
        { v: "19:32", d: "coeur", simple: "« …et Il m'a rendu bon avec ma mère. Il ne m'a fait ni dur, ni malheureux. »" }
      ],
      prophete: [
        { titre: "Les prophètes sont des frères", d: "lanternes", ref: "al-Bukhari 3443",
          texte: "Le Prophète, " + PSL + ", a dit : « Je suis le plus proche d'Isa, fils de Maryam, dans cette vie et dans l'autre. Les prophètes sont des frères : leurs mères sont différentes, mais leur religion est une seule. »" }
      ],
      compagnons: [],
      generations: [],
      jeu: { type: "vraifaux", q: "Vrai ou faux ? Allume la bonne lanterne.",
        items: [{ t: "Isa est un prophète et le serviteur d'Allah.", v: 1 }, { t: "Isa a parlé quand il était bébé.", v: 1 }, { t: "Isa était bon avec sa mère.", v: 1 }, { t: "Les prophètes avaient chacun une religion différente.", v: 0 }, { t: "Les musulmans aiment Isa.", v: 1 }],
        bravo: "Bravo ! Les musulmans aiment tous les prophètes, et Isa en fait partie." },
      quiz: [
        { q: "Comment s'appelle la mère d'Isa ?", c: ["Maryam", "Hajar", "Aïcha"], r: 0, e: "La mère d'Isa s'appelle Maryam." },
        { q: "Qu'a dit Isa bébé ?", c: ["Je suis le serviteur d'Allah", "J'ai faim", "Rien"], r: 0, e: "Il a dit : je suis le serviteur d'Allah, Il a fait de moi un prophète." },
        { q: "Pour le Prophète, les prophètes sont comme…", c: ["Des frères", "Des inconnus", "Des rivaux"], r: 0, e: "Les prophètes sont des frères, leur religion est une seule." }
      ],
      applique: "Comme Isa, je suis doux et bon avec ma mère.",
      defi: "Aujourd'hui, fais une surprise gentille à ta maman : un dessin, un câlin, un coup de main.",
      parent: ["Coran 19:30-32 : seulement 19:30 et 19:32 sont montrés (19:31 parle de la prière et de la zakat, déjà vues).",
        "La foi musulmane : Isa est un prophète et serviteur d'Allah, né de Maryam sans père. Le thème reste positif, sans comparaison avec d'autres religions."]
    }
  ]
});

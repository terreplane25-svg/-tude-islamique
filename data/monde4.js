/* Monde 4 - Le village des cœurs : vivre avec les autres.
   Même format que data/monde1.js. Hadiths racontés avec des mots simples à partir du texte vérifié
   (sunnah.com / hadith-api) ; versets : clés de CORAN (data/versets.js). */
MONDES.push({
  id: "m4", titre: "Le village des cœurs", sous: "Vivre avec les autres", couleur: "#e5484d",
  themes: [
    {
      id: "t19", titre: "Mes parents", court: "Mes parents", decor: "maison", icone: "i-coeur",
      but: "Nos parents prennent soin de nous depuis que nous sommes tout petits. Allah nous demande d'être très bons avec eux.",
      coran: [
        { v: "17:23", d: "maison", simple: "Allah nous demande d'être bons avec nos parents. On ne leur dit pas « Ouf ! », on ne les brusque pas, et on leur parle avec des mots doux." },
        { v: "17:24", d: "lanternes", simple: "On est doux avec eux, et on demande à Allah : « Seigneur, fais-leur miséricorde, comme ils m'ont élevé quand j'étais petit. »" },
        { v: "31:14", d: "jardin", simple: "Une maman se donne beaucoup de peine pour porter et nourrir son bébé. Allah nous demande de Le remercier, et de remercier aussi nos parents." }
      ],
      prophete: [
        { titre: "Ta mère, ta mère, ta mère", d: "maison", ref: "al-Bukhari 5971",
          texte: "Un homme a demandé au Prophète, " + PSL + " : « Qui mérite le plus que je sois bon avec lui ? » Il a répondu : « Ta mère. » « Et ensuite ? » « Ta mère. » « Et ensuite ? » « Ta mère. » « Et ensuite ? » « Ton père. »" }
      ],
      compagnons: [
        { titre: "L'âne et le turban", d: "desert", ref: "Muslim 2552",
          texte: "En voyage, Ibn Umar a rencontré un homme du désert. Il lui a donné son âne et son turban. Les gens se sont étonnés. Il a expliqué : le père de cet homme était un ami de son père, Umar. Et le Prophète a dit que la plus belle bonté, c'est d'être bon avec les amis de son père." }
      ],
      generations: [
        { titre: "L'invocation de l'enfant", d: "etoile1", ref: "Muwatta de Malik 507",
          texte: "Sa'id ibn al-Musayyib disait que l'invocation d'un enfant élève son parent, même après sa mort. En le disant, il levait les mains vers le ciel." },
        { titre: "Uways et sa mère", d: "desert", ref: "Muslim 2542",
          texte: "Le Prophète avait annoncé qu'un homme du Yémen, appelé Uways, viendrait un jour. Il était très bon avec sa mère. Le Prophète a dit à Umar : « Si tu le rencontres, demande-lui de prier Allah pour toi. » Des années plus tard, Umar l'a rencontré, et Uways a prié pour lui." }
      ],
      portrait: { nom: "Uways al-Qarani", d: "lanternes", ref: "Muslim 2542",
        texte: "Uways al-Qarani vivait au Yémen avec sa mère, et il prenait très bien soin d'elle. Le Prophète a dit qu'il serait parmi les meilleurs de ceux qui viendraient après les compagnons, et il a parlé de sa bonté envers sa mère." },
      jeu: { type: "vraifaux", q: "Est-ce que ça fait plaisir à tes parents ? Allume la bonne lanterne.", lv: "Ça fait plaisir", lf: "Ça fait de la peine", okv: "Oui, ça fait plaisir !", okf: "Oui, ça fait de la peine.",
        items: [{ t: "Je mets la table, sans qu'on me le demande.", v: 1 }, { t: "Je claque la porte quand je ne suis pas content.", v: 0 }, { t: "Je fais un câlin à Maman.", v: 1 }, { t: "Je dis « Ouf ! » quand Papa me demande quelque chose.", v: 0 }, { t: "Je prie Allah pour mes parents.", v: 1 }],
        bravo: "Bravo ! Tu sais faire plaisir à tes parents." },
      quiz: [
        { q: "Qui le Prophète a-t-il cité trois fois ?", c: ["La mère", "Le voisin", "Le roi"], r: 0, e: "Il a dit trois fois : ta mère, puis : ton père." },
        { q: "Que demande-t-on à Allah pour nos parents ?", c: ["Sa miséricorde", "Des bonbons", "Rien"], r: 0, e: "On dit : Seigneur, fais-leur miséricorde." },
        { q: "Uways était connu pour…", c: ["sa bonté envers sa mère", "sa force", "ses jouets"], r: 0, e: "Uways était très bon avec sa mère." }
      ],
      applique: "Je rends un service à mes parents, sans qu'on me le demande.",
      defi: "Rends un service à tes parents sans qu'on te le demande, puis dis-leur une phrase douce.",
      parent: ["Muwatta 507 (Sa'id ibn al-Musayyib) : maqtu sahih selon Salim al-Hilali.", "Muslim 2542 : la maladie d'Uways (une tache sur la peau) n'est pas racontée."]
    },
    {
      id: "t20", titre: "Se réconcilier", court: "Se réconcilier", decor: "pont", icone: "i-pont",
      but: "Une dispute, c'est comme un pont cassé entre deux amis. Faire la paix, c'est réparer le pont !",
      coran: [
        { v: "49:10", d: "pont", simple: "Les croyants sont des frères. Quand deux frères se disputent, on les aide à faire la paix." }
      ],
      prophete: [
        { titre: "Comme pour soi", d: "coeur", ref: "al-Bukhari 13",
          texte: "Le Prophète, " + PSL + ", a dit : aucun de vous n'a vraiment la foi, tant qu'il ne veut pas pour son frère ce qu'il veut pour lui-même." },
        { titre: "Mieux que le jeûne", d: "pont", ref: "Abu Dawud 4919",
          texte: "Le Prophète a demandé : « Voulez-vous que je vous dise ce qui est meilleur que le jeûne, la prière et l'aumône ? » Il a répondu : « C'est réconcilier les gens. »" }
      ],
      compagnons: [
        { titre: "Demander pardon en premier", d: "arcenciel", ref: "al-Bukhari 3661",
          texte: "Abu Bakr s'était disputé avec Umar. C'est lui qui est allé demander pardon en premier. Ensuite, Umar aussi a regretté, et il est parti le chercher pour faire la paix." }
      ],
      generations: [
        { titre: "Ce qui vaut mieux", d: "livre", ref: "Muwatta de Malik 1639",
          texte: "Sa'id ibn al-Musayyib a demandé : « Voulez-vous que je vous dise ce qui vaut mieux que beaucoup de prières et d'aumônes ? » Il a répondu : « Réconcilier les gens. Et attention à la haine : elle abîme la religion. »" }
      ],
      portrait: { nom: "Sa'id ibn al-Musayyib", d: "livre", ref: "Muwatta de Malik 507 et 1639",
        texte: "Sa'id ibn al-Musayyib a vécu après les compagnons. C'était un grand savant. Il enseignait que faire la paix entre les gens est une très belle action, et que l'enfant qui prie pour ses parents leur fait du bien." },
      jeu: { type: "histoire", vue: "pont", q: "Répare le pont : choisis les mots qui font la paix.", oui: "Oui ! Une planche de plus.",
        items: [
          { s: "Tu t'es disputé avec ta sœur.", c: ["Pardon, je ne voulais pas te faire de peine.", "C'est de ta faute !"], r: 0 },
          { s: "Ton ami est fâché contre toi.", c: ["Je ne te parle plus !", "On fait la paix ? Je t'aime bien."], r: 1 },
          { s: "Deux amis se disputent devant toi.", c: ["Je les aide à faire la paix.", "Je crie plus fort qu'eux."], r: 0 }
        ],
        bravo: "Bravo ! Le pont est réparé. Les amis peuvent se retrouver.", rate: "Ce mot ne répare pas le pont. Essaie encore." },
      quiz: [
        { q: "Les croyants sont…", c: ["des frères", "des ennemis", "des inconnus"], r: 0, e: "Les croyants sont des frères." },
        { q: "Qu'est-ce qui vaut mieux que beaucoup d'aumônes ?", c: ["Réconcilier les gens", "Se disputer", "Bouder"], r: 0, e: "Réconcilier les gens vaut mieux que beaucoup d'aumônes." },
        { q: "Après une dispute, je…", c: ["fais la paix", "boude toute la semaine", "me venge"], r: 0, e: "Après une dispute, je fais la paix." }
      ],
      applique: "Après une dispute, je fais la paix avant le soir.",
      defi: "Si tu t'es disputé aujourd'hui, fais la paix avant d'aller dormir.",
      parent: ["Abu Dawud 4919 : sahih selon al-Albani, faible selon Zubair Ali Zai (comme noté dans le dossier).", "Muwatta 1639 : maqtu sahih selon Salim al-Hilali."]
    },
    {
      id: "t21", titre: "Mes voisins", court: "Mes voisins", decor: "quartier", icone: "i-maison",
      but: "Les voisins habitent tout près de nous. Allah et Son Prophète nous demandent d'être très gentils avec eux.",
      coran: [
        { v: "4:36", d: "quartier", simple: "Allah nous demande d'être bons avec nos parents, notre famille, les pauvres, et aussi avec nos voisins : ceux qui habitent tout près, et ceux qui habitent plus loin." }
      ],
      prophete: [
        { titre: "Gabriel et le voisin", d: "quartier", ref: "al-Bukhari 6015",
          texte: "Le Prophète, " + PSL + ", a dit que l'ange Gabriel lui a tellement recommandé d'être bon avec le voisin, qu'il a pensé que le voisin allait recevoir une part de l'héritage, comme la famille." }
      ],
      compagnons: [
        { titre: "Le voisin d'Abdullah", d: "maison", ref: "at-Tirmidhi 1943",
          texte: "Abdullah ibn Amr avait fait préparer de la viande pour sa famille. En rentrant, il a demandé deux fois : « Avez-vous donné une part à notre voisin juif ? » Car il avait entendu le Prophète parler du voisin." }
      ],
      generations: [
        { titre: "Mujahid raconte", d: "livre", ref: "at-Tirmidhi 1943",
          texte: "Cette histoire, c'est Mujahid qui l'a vue et racontée. Grâce à lui, on sait qu'Abdullah prenait soin de son voisin, même s'il n'avait pas la même religion." }
      ],
      portrait: { nom: "Mujahid", d: "livre", ref: "at-Tirmidhi 1943",
        texte: "Mujahid a vécu après les compagnons. Il a appris auprès d'eux, et il a raconté ce qu'il avait vu, pour que les autres apprennent aussi." },
      jeu: { type: "portes", q: "Porte chaque plat à la bonne porte.",
        items: [{ d: "i-soupe", t: "Porte la soupe à la maison bleue.", p: 1 }, { d: "i-datte", t: "Porte les dattes à la maison jaune.", p: 2 }, { d: "i-pain", t: "Porte le pain à la maison rouge.", p: 0 }],
        oui: "Merci ! Le voisin est content.", rate: "Ce n'est pas la bonne maison. Regarde bien la couleur.", bravo: "Bravo ! Tous les voisins ont reçu leur plat." },
      quiz: [
        { q: "Qui a beaucoup recommandé le voisin au Prophète ?", c: ["L'ange Gabriel", "Un marchand", "Personne"], r: 0, e: "C'est l'ange Gabriel." },
        { q: "Qu'a demandé Abdullah en rentrant ?", c: ["Si on avait donné une part au voisin", "Où était son jouet", "Ce qu'il y avait à la télé"], r: 0, e: "Il a demandé si on avait donné une part au voisin." },
        { q: "Un bon voisin…", c: ["partage et aide", "fait du bruit la nuit", "se moque des autres"], r: 0, e: "Un bon voisin partage et aide." }
      ],
      applique: "Je dis bonjour à mes voisins, et je ne fais pas trop de bruit.",
      defi: "Offrez quelque chose à un voisin : un gâteau, un dessin, ou un petit mot.",
      parent: ["at-Tirmidhi 1943 : sahih selon al-Albani et Ahmad Shakir, chaîne sahih selon Zubair Ali Zai.", "al-Bukhari 6015 parle de l'ange Gabriel : texte seulement, aucune image."]
    },
    {
      id: "t22", titre: "Petits et grands", court: "Petits et grands", decor: "oiseau", icone: "i-oiseau",
      but: "Le Prophète était tendre avec les petits, et il respectait les grands. Il jouait même avec les enfants !",
      coran: [
        { v: "17:24", d: "lanternes", simple: "On est doux et humble avec ceux qui nous ont élevés, et on prie pour eux." }
      ],
      prophete: [
        { titre: "Un bisou pour al-Hasan", d: "maison", ref: "al-Bukhari 5997",
          texte: "Le Prophète, " + PSL + ", a fait un bisou à son petit-fils, al-Hasan. Un homme a dit : « J'ai dix enfants, et je n'en ai jamais embrassé un seul. » Le Prophète a dit : « Celui qui n'est pas tendre avec les autres, on ne sera pas tendre avec lui. »" },
        { titre: "Les petits et les grands", d: "arcenciel", ref: "at-Tirmidhi 1920",
          texte: "Le Prophète a dit : il n'est pas des nôtres, celui qui n'est pas tendre avec nos petits, et qui ne respecte pas nos grands." },
        { titre: "Abu Umayr et son oiseau", d: "oiseau", ref: "al-Bukhari 6129",
          texte: "Le Prophète parlait avec les enfants. Il demandait au petit frère d'Anas : « Ô Abu Umayr, qu'est devenu ton petit oiseau ? »" }
      ],
      compagnons: [
        { titre: "Anas salue les enfants", d: "chemin", ref: "al-Bukhari 6247",
          texte: "Un jour, Anas est passé devant des enfants, et il les a salués. Il a dit : « Le Prophète faisait comme ça. »" }
      ],
      generations: [],
      portrait: { nom: "Anas ibn Malik", d: "lanternes", ref: "al-Bukhari 6247",
        texte: "Anas ibn Malik avait vu le Prophète saluer les enfants. Alors lui aussi saluait les enfants, pour suivre son exemple." },
      jeu: { type: "cache", oiseau: 1, q: "Où se cache le petit oiseau ? Choisis un buisson.", tours: 2,
        bravo: "Bravo ! Tu as trouvé le petit oiseau.", rate: "Pas ici. Cherche encore !", encore: "Encore une fois : où est l'oiseau maintenant ?" },
      quiz: [
        { q: "Avec qui le Prophète parlait-il et jouait-il ?", c: ["Avec les enfants", "Avec personne", "Seulement avec les grands"], r: 0, e: "Le Prophète parlait et jouait avec les enfants." },
        { q: "Comment se comporte-t-on avec les grands ?", c: ["On les respecte", "On se moque d'eux", "On les ignore"], r: 0, e: "On respecte les grands." },
        { q: "Comment s'appelait le petit frère d'Anas ?", c: ["Abu Umayr", "Bilal", "Umar"], r: 0, e: "Il s'appelait Abu Umayr, et il avait un petit oiseau." }
      ],
      applique: "Je suis doux avec les petits, et je respecte les grands.",
      defi: "Demande à un grand-parent ou à un aîné de te raconter son enfance.",
      parent: ["Coran 17:24 parle des parents : ici, il sert à parler de la douceur envers ceux qui nous ont élevés.", "at-Tirmidhi 1920 : sahih selon al-Albani et Ahmad Shakir ; hasan selon Zubair Ali Zai."]
    },
    {
      id: "t23", titre: "Le salam", court: "Le salam", decor: "marche", icone: "i-salam",
      but: "« As-salamu alaykum » veut dire : que la paix soit sur vous. C'est la salutation des musulmans. Elle fait grandir l'amour !",
      coran: [
        { v: "4:86", d: "marche", simple: "Quand quelqu'un nous salue, on répond avec une salutation aussi belle, ou encore plus belle." }
      ],
      prophete: [
        { titre: "Répandez le salam", d: "coeur", ref: "Muslim 54",
          texte: "Le Prophète, " + PSL + ", a dit : vous n'entrerez pas au Paradis tant que vous n'aurez pas la foi, et vous n'aurez pas la foi tant que vous ne vous aimerez pas. Voulez-vous savoir ce qui fait grandir l'amour ? Répandez le salam entre vous." },
        { titre: "Qui salue en premier ?", d: "chemin", ref: "al-Bukhari 6231",
          texte: "Le Prophète a dit : le plus jeune salue le plus âgé, celui qui marche salue celui qui est assis, et le petit groupe salue le grand groupe." }
      ],
      compagnons: [
        { titre: "Au marché pour saluer", d: "marche", ref: "Muwatta de Malik 1761",
          texte: "Le matin, Ibn Umar allait au marché. Il n'achetait rien et ne vendait rien. Il saluait tous ceux qu'il rencontrait : les marchands, les pauvres, tout le monde." }
      ],
      generations: [
        { titre: "At-Tufayl s'étonne", d: "marche", ref: "Muwatta de Malik 1761",
          texte: "At-Tufayl accompagnait Ibn Umar. Il lui a demandé : « Pourquoi aller au marché, si tu n'achètes rien ? » Ibn Umar a répondu : « Nous sortons seulement pour saluer les gens que nous rencontrons. »" }
      ],
      portrait: { nom: "Abdullah ibn Umar", d: "lanternes", ref: "Muwatta de Malik 1761",
        texte: "Abdullah ibn Umar, le fils d'Umar, était un compagnon du Prophète. Il aimait tellement le salam qu'il allait au marché juste pour saluer les gens." },
      jeu: { type: "histoire", q: "Quelle est la bonne salutation ? Choisis.", oui: "Oui ! C'est une belle salutation.",
        items: [
          { s: "Quelqu'un te dit : « As-salamu alaykum ».", c: ["Je réponds : « Wa alaykum as-salam ».", "Je ne réponds rien."], r: 0 },
          { s: "Tu arrives à la maison.", c: ["J'entre sans rien dire.", "Je dis : « As-salamu alaykum » !"], r: 1 },
          { s: "Tu passes devant Grand-père, qui est assis.", c: ["Je le salue en premier.", "J'attends qu'il me salue."], r: 0 }
        ],
        bravo: "Bravo ! Tu sais répandre le salam.", rate: "Hmm… est-ce la meilleure salutation ? Essaie encore." },
      quiz: [
        { q: "Que répond-on à « As-salamu alaykum » ?", c: ["Wa alaykum as-salam", "Au revoir", "Rien"], r: 0, e: "On répond : Wa alaykum as-salam." },
        { q: "Qui salue en premier ?", c: ["Le plus jeune", "Le plus âgé", "Personne"], r: 0, e: "Le plus jeune salue le plus âgé." },
        { q: "Pourquoi Ibn Umar allait-il au marché ?", c: ["Pour saluer les gens", "Pour acheter des bonbons", "Pour courir"], r: 0, e: "Il y allait seulement pour saluer les gens." }
      ],
      applique: "Je dis « As-salamu alaykum » quand j'arrive, et je réponds toujours au salam.",
      defi: "Demain matin, salue chaque personne de la famille avec « As-salamu alaykum ».",
      parent: ["Muwatta 1761 : mauquf sahih selon Salim al-Hilali. Le surnom moqueur qu'Ibn Umar donne à at-Tufayl n'est pas raconté."]
    },
    {
      id: "t24", titre: "L'invité et le partage", court: "L'invité", decor: "lampe", icone: "i-lanterne",
      but: "Quand un invité arrive, on l'accueille bien, et on partage avec lui. Les gens de Médine étaient les champions de l'accueil !",
      coran: [
        { v: "59:9", d: "lampe", simple: "Les gens de Médine aimaient ceux qui venaient chez eux. Ils leur donnaient même avant eux-mêmes, alors qu'ils avaient peu." }
      ],
      prophete: [
        { titre: "Bien accueillir l'invité", d: "maison", ref: "al-Bukhari 6018",
          texte: "Le Prophète, " + PSL + ", a dit : celui qui croit en Allah et au Jour dernier, qu'il accueille bien son invité." }
      ],
      compagnons: [
        { titre: "La lampe éteinte", d: "lampe", ref: "al-Bukhari 3798",
          texte: "Un homme pauvre est venu voir le Prophète. Un homme de Médine l'a invité chez lui, mais il n'y avait que le repas des enfants. Sa femme a fait dormir les enfants. Puis elle a éteint la lampe, en faisant semblant de la réparer. Dans le noir, l'invité a mangé, et eux ont fait semblant de manger. Le lendemain, le Prophète leur a dit qu'Allah s'était émerveillé de leur geste." },
        { titre: "Sa'd partage", d: "marche", ref: "al-Bukhari 3780",
          texte: "Quand Abd ar-Rahman est arrivé à Médine sans rien, le Prophète l'a fait frère de Sa'd. Sa'd lui a proposé de partager tous ses biens. Abd ar-Rahman l'a remercié, et il a demandé : « Où est le marché ? » Il est allé travailler, et il a vite gagné sa vie." }
      ],
      generations: [],
      portrait: { nom: "Les Auxiliaires de Médine", d: "lampe", ref: "Coran 59:9 ; al-Bukhari 3798 et 3780",
        texte: "Les Auxiliaires, ce sont les habitants de Médine qui ont accueilli les musulmans venus de La Mecque. Ils ont partagé leurs maisons et leurs biens. Allah parle d'eux dans le Coran." },
      jeu: { type: "attrape", pre: "Pour notre invité : ", q: "Prépare le plateau de l'invité : touche chaque bonne chose.",
        items: [{ d: "i-datte", t: "des dattes" }, { d: "goutte", t: "de l'eau" }, { d: "i-soupe", t: "une soupe chaude" }, { d: "i-pain", t: "du pain" }, { d: "i-pomme", t: "des fruits" }],
        bravo: "Bravo ! Le plateau est prêt. Bienvenue à notre invité !" },
      quiz: [
        { q: "Qu'a fait la femme avec la lampe ?", c: ["Elle l'a éteinte", "Elle l'a cassée", "Elle l'a vendue"], r: 0, e: "Elle a éteint la lampe, pour que l'invité mange sans gêne." },
        { q: "Qu'a demandé Abd ar-Rahman ?", c: ["Où est le marché", "Donne-moi tout", "Rien du tout"], r: 0, e: "Il a demandé où était le marché, pour aller travailler." },
        { q: "Quand un invité arrive, je…", c: ["l'accueille avec le sourire", "me cache", "lui demande de partir"], r: 0, e: "J'accueille l'invité avec le sourire." }
      ],
      applique: "Quand un invité arrive, je lui dis bonjour, et je lui propose à boire.",
      defi: "Prépare un goûter pour quelqu'un de la famille, ou pour un invité.",
      parent: ["al-Bukhari 3780 : la proposition de Sa'd au sujet de ses épouses n'est pas racontée.", "al-Bukhari 3798 : « Allah s'est émerveillé » ; le texte dit qu'Allah a ri, ou s'est étonné."]
    }
  ]
});

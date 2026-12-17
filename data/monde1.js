/* Monde 1 - Le jardin des signes : Allah et Son Livre.
   Niveau unique « débutant » : les enfants ne connaissent rien, sauf qu'il n'y a qu'un seul Dieu.
   Versets : clés de CORAN (data/versets.js, texte copié depuis QuranEnc, jamais à la main).
   Hadiths : racontés avec des mots simples à partir du texte vérifié sur sunnah.com (degré noté dans « ref »).
   Champs d'un thème : id, titre, court, decor, but, coran[{v, simple, d}], prophete/compagnons/generations[{titre, texte, ref, d}],
   portrait{nom, texte, ref, d} (facultatif), jeu{type, ...}, quiz[{q, c, r, e}], applique, defi, parent (notes pour l'espace parent). */
var PSL = "paix et bénédiction sur lui";
MONDES.push({
  id: "m1", titre: "Le jardin des signes", sous: "Allah et Son Livre", couleur: "#2f9e62",
  themes: [
    {
      id: "t1", titre: "Al-Fatiha, l'ouverture", court: "Al-Fatiha", decor: "porte", icone: "porte",
      but: "Le Coran est le livre d'Allah. Il est fait de chapitres, qu'on appelle des sourates. La première sourate s'appelle Al-Fatiha : l'ouverture. Viens ouvrir la porte !",
      coran: [
        { v: "1:1", d: "porte", simple: "On commence avec le nom d'Allah. Sa miséricorde est immense." },
        { v: "1:2", d: "monde", simple: "On remercie et on loue Allah. C'est Lui qui a tout créé et qui prend soin de tout." },
        { v: "1:3", d: "pluie", simple: "Allah est plein de miséricorde envers Ses créatures." },
        { v: "1:4", d: "balance", simple: "Un jour, Allah jugera chacun avec justice. Ce jour-là, tout Lui appartient." },
        { v: "1:5", d: "tapis", simple: "On adore Allah seul. Et c'est à Lui que l'on demande de l'aide." },
        { v: "1:6", d: "chemin", simple: "On demande à Allah de nous guider sur le bon chemin." },
        { v: "1:7", d: "jardin", simple: "C'est le chemin de ceux qu'Allah a comblés de bienfaits. On demande à ne pas s'en éloigner." }
      ],
      prophete: [
        { titre: "La plus grande sourate", d: "livre", ref: "al-Bukhari 4474",
          texte: "Le Prophète Muhammad, " + PSL + ", a dit à un compagnon qu'Al-Fatiha est la plus grande sourate du Coran." },
        { titre: "Allah répond", d: "monde", ref: "Muslim 395",
          texte: "Le Prophète, " + PSL + ", a raconté qu'Allah répond quand on récite Al-Fatiha dans la prière. Quand on dit « Louange à Allah, Seigneur de l'Univers », Allah dit : « Mon serviteur M'a loué. »" }
      ],
      compagnons: [
        { titre: "Les voyageurs et le chef", d: "desert", ref: "al-Bukhari 5736",
          texte: "Des compagnons du Prophète voyageaient. Le chef d'une tribu a été piqué et il avait très mal. Un compagnon a récité Al-Fatiha, et le chef a guéri. Avant de garder le cadeau qu'on leur offrait, les compagnons ont demandé au Prophète si c'était permis. Il a souri." },
        { titre: "Et chez le médecin ?", d: "jardin", ref: "al-Bukhari 5678",
          texte: "Le Prophète, " + PSL + ", a aussi dit qu'Allah n'a créé aucune maladie sans créer aussi son remède. Alors on prie Allah, et on va aussi chez le médecin." }
      ],
      generations: [],
      jeu: { type: "ordre", q: "Remets les images dans l'ordre des versets",
        items: [{ d: "porte", t: "Au nom d'Allah" }, { d: "monde", t: "Louange à Allah" }, { d: "pluie", t: "Le Tout Miséricordieux" }, { d: "balance", t: "Maître du Jour" }],
        bravo: "Bravo ! Les quatre premiers versets sont dans le bon ordre." },
      quiz: [
        { q: "Combien de versets y a-t-il dans Al-Fatiha ?", c: ["Trois", "Sept", "Dix"], r: 1, e: "Al-Fatiha a sept versets." },
        { q: "Que veut dire « Al-Fatiha » ?", c: ["L'ouverture", "La montagne", "La nuit"], r: 0, e: "Al-Fatiha veut dire « l'ouverture »." },
        { q: "À qui demande-t-on de nous guider ?", c: ["À un ami", "À personne", "À Allah"], r: 2, e: "On demande à Allah de nous guider." }
      ],
      applique: "Quand quelque chose me rend heureux, je dis « Al-hamdu lillah » : louange à Allah.",
      defi: "Écoute Al-Fatiha avec quelqu'un de ta famille, et essaie de dire le premier verset avec lui.",
      parent: ["Basmala : comptée comme premier verset dans le texte utilisé (QuranEnc) ; ce n'est pas le cas dans toutes les écoles.", "Récitation d'Al-Fatiha derrière l'imam : avis différents selon les écoles (Muslim 395 rapporte l'avis d'Abu Hurayra).", "Le récit de la guérison est accompagné d'al-Bukhari 5678 : on se soigne aussi."]
    },
    {
      id: "t2", titre: "Allah est Unique", court: "Allah est Unique", decor: "nuit4", icone: "etoile",
      but: "Allah est Unique : il n'y en a pas deux. Une petite sourate le dit très bien. Elle s'appelle Al-Ikhlas.",
      coran: [
        { v: "112:1", d: "nuit1", simple: "Allah est Un. Il est unique, il n'y en a pas d'autre." },
        { v: "112:2", d: "nuit2", simple: "C'est à Allah qu'on demande tout ce dont on a besoin." },
        { v: "112:3", d: "nuit3", simple: "Allah n'a pas d'enfant, et Il n'est l'enfant de personne." },
        { v: "112:4", d: "nuit4", simple: "Rien ni personne n'est comme Allah." }
      ],
      prophete: [
        { titre: "Un tiers du Coran", d: "livre", ref: "al-Bukhari 5013",
          texte: "Un homme récitait Al-Ikhlas encore et encore. Le Prophète, " + PSL + ", a dit que cette petite sourate vaut un tiers du Coran !" },
        { titre: "Allah l'aime", d: "tapis", ref: "al-Bukhari 7375",
          texte: "Un compagnon finissait toujours sa récitation par Al-Ikhlas. Il a expliqué : « Elle parle du Tout Miséricordieux, et j'aime la réciter. » Le Prophète a dit : « Dites-lui qu'Allah l'aime. »" }
      ],
      compagnons: [
        { titre: "Allah est Vivant", d: "nuit4", ref: "al-Bukhari 3668",
          texte: "Quand le Prophète est mort, les gens étaient très tristes. Abu Bakr les a consolés. Il leur a rappelé que celui qui adore Allah sait qu'Allah est Vivant, et qu'Il ne meurt jamais." }
      ],
      generations: [],
      portrait: { nom: "Abu Bakr", d: "lanternes", ref: "al-Bukhari 3668",
        texte: "Abu Bakr était un compagnon très proche du Prophète. Le jour où tout le monde pleurait, il a parlé avec calme. Il a rappelé qu'on adore Allah seul, et il a récité le Coran." },
      jeu: { type: "vraifaux", q: "Vrai ou faux ? Allume la bonne lanterne.",
        items: [{ t: "Allah est Unique.", v: 1 }, { t: "Il y a deux Allah.", v: 0 }, { t: "Rien n'est comme Allah.", v: 1 }, { t: "Allah a un enfant.", v: 0 }, { t: "On demande à Allah ce dont on a besoin.", v: 1 }],
        bravo: "Bravo ! Tu connais bien la sourate Al-Ikhlas." },
      quiz: [
        { q: "Comment s'appelle la sourate qui dit qu'Allah est Un ?", c: ["Al-Fatiha", "Al-Ikhlas", "Al-Baqara"], r: 1, e: "C'est la sourate Al-Ikhlas." },
        { q: "Le Prophète a dit qu'Al-Ikhlas vaut…", c: ["un tiers du Coran", "une seule page", "rien du tout"], r: 0, e: "Elle vaut un tiers du Coran." },
        { q: "Est-ce que quelque chose ressemble à Allah ?", c: ["Oui", "Un peu", "Non, rien"], r: 2, e: "Rien ni personne n'est comme Allah." }
      ],
      applique: "Quand je regarde les étoiles, je pense à Allah, l'Unique.",
      defi: "Ce soir, écoute la sourate Al-Ikhlas avec un parent avant de dormir.",
      parent: ["al-Bukhari 3668 se passe le jour de la mort du Prophète : le texte reste doux et court."]
    },
    {
      id: "t3", titre: "Allah me voit et m'entend", court: "Allah me voit", decor: "rocher", icone: "graine",
      but: "Allah voit tout et entend tout. Même ce qui est tout petit, et même ce qui est bien caché.",
      coran: [
        { v: "31:16", d: "rocher", simple: "Dans ce verset, un père parle à son enfant. Il lui dit : même une toute petite graine, cachée au fond d'un rocher, Allah la connaît et peut la faire venir." }
      ],
      prophete: [
        { titre: "Comme si tu Le voyais", d: "lanternes", ref: "Muslim 8",
          texte: "Un jour, un homme est venu poser des questions au Prophète, " + PSL + ". Le Prophète a expliqué : adore Allah comme si tu Le voyais. Car même si tu ne Le vois pas, Lui te voit." }
      ],
      compagnons: [
        { titre: "Le conseil à Ibn Abbas", d: "chemin", ref: "at-Tirmidhi 2516 (hasan)",
          texte: "Ibn Abbas était un jeune garçon. Un jour, il était derrière le Prophète, qui lui a dit : « Ô garçon ! Sois attentif à Allah, Il te protégera. Quand tu demandes, demande à Allah. »" }
      ],
      generations: [],
      portrait: { nom: "Ibn Abbas", d: "livre", ref: "at-Tirmidhi 2516",
        texte: "Ibn Abbas était encore un enfant quand le Prophète lui a donné ces conseils. Il les a retenus, et il les a transmis. C'est grâce à lui que nous les connaissons aujourd'hui !" },
      jeu: { type: "cache", q: "Où est cachée la petite graine ? Choisis un rocher.", tours: 2,
        rate: "Pas ici ! Toi, tu ne sais pas où elle est… Allah, Lui, le sait.", bravo: "Tu l'as trouvée ! Personne ne la voyait, mais Allah, Lui, la voyait." },
      quiz: [
        { q: "Est-ce qu'Allah voit ce qui est caché ?", c: ["Oui", "Non", "Seulement le jour"], r: 0, e: "Allah voit tout, même ce qui est caché." },
        { q: "Dans le verset, où est cachée la graine ?", c: ["Dans un sac", "Au fond d'un rocher", "Dans la mer"], r: 1, e: "Elle est au fond d'un rocher, et Allah la connaît." },
        { q: "Qui a reçu ces conseils du Prophète quand il était enfant ?", c: ["Abu Bakr", "Personne", "Ibn Abbas"], r: 2, e: "C'est Ibn Abbas." }
      ],
      applique: "Même quand personne ne me voit, je fais le bien, parce qu'Allah me voit.",
      defi: "Fais une bonne action que personne ne voit.",
      parent: ["Coran 31:16 : c'est Luqman qui parle à son fils (versets 31:13 à 31:19).", "at-Tirmidhi 2516 : jugé hasan (Darussalam, sur sunnah.com)."]
    },
    {
      id: "t4", titre: "Merci Allah", court: "Merci Allah", decor: "arcenciel", icone: "soleil",
      but: "Allah nous donne beaucoup de bienfaits : le soleil, l'eau, la nourriture, la famille… Aujourd'hui, on apprend à dire merci.",
      coran: [
        { v: "14:7", d: "arcenciel", simple: "Allah nous dit : si vous êtes reconnaissants, Je vous donnerai encore plus." },
        { v: "55:1", d: "soleil", simple: "Allah est le Tout Miséricordieux : Il est très bon avec nous." },
        { v: "55:2", d: "livre", simple: "Allah nous a fait cadeau du Coran." },
        { v: "55:3", d: "jardin", simple: "C'est Allah qui a créé l'être humain." },
        { v: "55:4", d: "monde", simple: "Allah nous a appris à parler. Savoir parler, c'est un bienfait !" }
      ],
      prophete: [
        { titre: "Dire merci aux gens", d: "maison", ref: "Abu Dawud 4811 (sahih)",
          texte: "Le Prophète, " + PSL + ", a dit : celui qui ne remercie pas les gens ne remercie pas Allah." }
      ],
      compagnons: [
        { titre: "La question d'Aïcha", d: "nuit4", ref: "al-Bukhari 4837",
          texte: "Aïcha, l'épouse du Prophète, le voyait prier très longtemps la nuit. Elle lui a demandé pourquoi. Il a répondu : « Ne devrais-je pas aimer être un serviteur reconnaissant ? »" }
      ],
      generations: [
        { titre: "Quand le tonnerre gronde", d: "orage", ref: "Muwatta de Malik 1836",
          texte: "Amir était le petit-fils d'az-Zubayr, un compagnon. Quand il entendait le tonnerre, il arrêtait de parler, et il disait : « Gloire à Celui que le tonnerre glorifie par Sa louange. »" }
      ],
      portrait: { nom: "Aïcha", d: "lanternes", ref: "al-Bukhari 4837, 7375, 3668",
        texte: "Aïcha était l'épouse du Prophète. Elle a raconté beaucoup de moments de sa vie, comme ses longues prières de la nuit. Grâce à elle, nous savons comment il vivait." },
      jeu: { type: "attrape", q: "Touche chaque bienfait pour le mettre dans ton panier.",
        items: [{ d: "i-soleil", t: "le soleil" }, { d: "i-eau", t: "l'eau" }, { d: "i-pomme", t: "les fruits" }, { d: "i-arbre", t: "les arbres" }, { d: "i-maison", t: "la maison" }, { d: "i-lune", t: "la lune" }],
        bravo: "Ton panier est plein ! Al-hamdu lillah pour tous ces bienfaits." },
      quiz: [
        { q: "Que dit-on pour remercier Allah ?", c: ["Bonjour", "Al-hamdu lillah", "Au revoir"], r: 1, e: "On dit « Al-hamdu lillah » : louange à Allah." },
        { q: "Si on est reconnaissant, Allah nous donne…", c: ["encore plus", "moins", "rien"], r: 0, e: "Allah a dit qu'Il donne encore plus à ceux qui sont reconnaissants." },
        { q: "Le Prophète a dit : celui qui ne remercie pas les gens…", c: ["est très fort", "a toujours raison", "ne remercie pas Allah"], r: 2, e: "Il ne remercie pas Allah. Alors on dit merci à tout le monde !" }
      ],
      applique: "Je dis « Al-hamdu lillah » pour les bienfaits, et je dis merci aux gens qui m'aident.",
      defi: "À table, chacun cite trois bienfaits.",
      parent: ["Coran 55:1-9 est prévu dans le dossier ; les débutants voient 55:1-4 (le reste est dans data/versets.js).", "Retiré : l'histoire du pain d'Aïcha (Muwatta 1845), jugée faible (mauquf da'if, Salim al-Hilali). Remplacée par al-Bukhari 4837.", "Muwatta 1836 (Amir ibn Abdillah ibn az-Zubayr) : mauquf, jugé sahih par Salim al-Hilali. La fin de la parole (avertissement) n'est pas montrée aux enfants.", "Abu Dawud 4811 : jugé sahih par al-Albani."]
    },
    {
      id: "t5", titre: "Le Coran, mon guide", court: "Le Coran, mon guide", decor: "livre", icone: "livre",
      but: "Le Coran est le livre d'Allah. Il nous guide, comme une lumière sur le chemin.",
      coran: [
        { v: "96:1", d: "livre", simple: "Le premier mot de cette sourate est : Lis ! Apprendre, c'est important." },
        { v: "96:2", d: "jardin", simple: "C'est Allah qui a créé l'être humain." },
        { v: "96:3", d: "soleil", simple: "Allah est le plus Généreux." },
        { v: "96:4", d: "plume", simple: "Allah a appris aux gens à écrire avec la plume." },
        { v: "96:5", d: "livre", simple: "Allah nous apprend ce que nous ne savions pas." },
        { v: "2:2", d: "chemin", simple: "Le Coran est un livre sûr. Il guide ceux qui font attention à Allah." }
      ],
      prophete: [
        { titre: "Les meilleurs", d: "livre", ref: "al-Bukhari 5027",
          texte: "Le Prophète, " + PSL + ", a dit : les meilleurs d'entre vous sont ceux qui apprennent le Coran et qui l'enseignent." },
        { titre: "Chaque lettre compte", d: "plume", ref: "at-Tirmidhi 2910 (hasan)",
          texte: "Le Prophète a dit : pour chaque lettre du Coran qu'on lit, on reçoit une récompense, et cette récompense vaut dix fois plus. Alif est une lettre, Lam est une lettre, Mim est une lettre." }
      ],
      compagnons: [
        { titre: "D'abord la foi", d: "lanternes", ref: "Ibn Majah 61 (sahih)",
          texte: "Jundub était un jeune compagnon. Il raconte : « Nous étions des jeunes avec le Prophète. Nous avons appris la foi, puis nous avons appris le Coran, et notre foi a grandi. »" }
      ],
      generations: [],
      jeu: { type: "paires", q: "Relie chaque sourate à ce qu'elle nous a appris.",
        items: [{ g: "Al-Fatiha", d: "porte", t: "L'ouverture" }, { g: "Al-Ikhlas", d: "etoile1", t: "Allah est Un" }, { g: "Al-Alaq", d: "livre", t: "Lis !" }, { g: "Ar-Rahman", d: "soleil", t: "Le Tout Miséricordieux" }],
        bravo: "Bravo ! Tu connais déjà quatre sourates." },
      quiz: [
        { q: "Quel est le premier mot de la sourate Al-Alaq ?", c: ["Mange !", "Lis !", "Dors !"], r: 1, e: "Le premier mot est : Lis !" },
        { q: "D'après le Prophète, qui sont les meilleurs ?", c: ["Ceux qui apprennent le Coran et l'enseignent", "Les plus grands", "Les plus riches"], r: 0, e: "Ce sont ceux qui apprennent le Coran et qui l'enseignent." },
        { q: "Pour une lettre du Coran, la récompense vaut…", c: ["zéro", "deux fois plus", "dix fois plus"], r: 2, e: "Elle vaut dix fois plus." }
      ],
      applique: "J'écoute un peu de Coran chaque jour, et j'apprends un mot nouveau.",
      defi: "Cinq minutes d'écoute du Coran en famille.",
      parent: ["Retiré : Ibn Umar met huit ans à apprendre Al-Baqara (Muwatta 480), jugé faible (mauquf da'if, Salim al-Hilali). Pas de petit portrait pour ce thème.", "Ibn Majah 61 : sahih (Darussalam). at-Tirmidhi 2910 : hasan (Darussalam)."]
    },
    {
      id: "t6", titre: "Revenir vers Allah", court: "Revenir vers Allah", decor: "pluie", icone: "goutte",
      but: "Tout le monde fait des erreurs. Allah aime que l'on revienne vers Lui et qu'on Lui demande pardon.",
      coran: [
        { v: "39:53", d: "pluie", simple: "Allah dit à Ses serviteurs : ne perdez jamais espoir en la miséricorde d'Allah. Allah pardonne." }
      ],
      prophete: [
        { titre: "Soixante-dix fois", d: "tapis", ref: "al-Bukhari 6307",
          texte: "Le Prophète, " + PSL + ", demandait pardon à Allah plus de soixante-dix fois par jour." },
        { titre: "Le voyageur et sa monture", d: "desert", ref: "al-Bukhari 6308",
          texte: "Le Prophète a raconté : un voyageur perd sa monture, avec sa nourriture et son eau. Il la cherche partout, puis il s'endort. Quand il se réveille, elle est là, à côté de lui ! Allah est encore plus content quand quelqu'un revient vers Lui." }
      ],
      compagnons: [
        { titre: "Le conseil d'Ibn Mas'ud", d: "chemin", ref: "al-Bukhari 6308",
          texte: "Ibn Mas'ud, un compagnon, expliquait que le croyant prend ses fautes au sérieux. Il ne fait pas comme si ce n'était rien : il demande pardon." }
      ],
      generations: [],
      portrait: { nom: "Ibn Mas'ud", d: "livre", ref: "al-Bukhari 6308, at-Tirmidhi 2910",
        texte: "Abdullah ibn Mas'ud était un compagnon du Prophète. Il a transmis beaucoup de ses paroles, comme celle sur les lettres du Coran, et il donnait aussi ses propres conseils." },
      jeu: { type: "taches", q: "Touche chaque tache et dis : « Astaghfirullah », je demande pardon à Allah.",
        bravo: "Tout est propre ! Allah aime ceux qui reviennent vers Lui." },
      quiz: [
        { q: "Que veut dire « Astaghfirullah » ?", c: ["Bonne nuit", "Merci", "Je demande pardon à Allah"], r: 2, e: "Cela veut dire : je demande pardon à Allah." },
        { q: "Combien de fois par jour le Prophète demandait-il pardon ?", c: ["Plus de soixante-dix fois", "Jamais", "Une fois par an"], r: 0, e: "Plus de soixante-dix fois par jour." },
        { q: "Après une erreur, que fait-on ?", c: ["On se cache", "On demande pardon", "On abandonne"], r: 1, e: "On demande pardon, et on ne perd jamais espoir." }
      ],
      applique: "Quand je fais une erreur, je demande pardon à Allah, et aussi à la personne.",
      defi: "Demande pardon à quelqu'un.",
      parent: ["al-Bukhari 6308 : l'image d'Ibn Mas'ud (la montagne qui pourrait tomber) n'est pas montrée aux enfants, pour éviter la peur."]
    }
  ]
});

/* Monde 12 - Je lis l'arabe : lettres attachées et lecture de mots.
   Inspiré de la leçon 2 de la Qaida Nouraniya (« huruf murakkabat », lettres attachées) et de l'Elif-Ba de la Diyanet
   (chaque lettre au début, au milieu et à la fin du mot ; les 6 lettres qui ne s'attachent pas à la suivante).
   Étape lettres : f:1 = formes début / milieu / fin calculées par le moteur ; cache:1 = la lecture (en français) est cachée
   jusqu'au bouton « Montrer la lecture » : l'enfant essaie d'abord tout seul.
   Jeu « histoire » : un mot arabe entre parenthèses + choix de lectures. Jeu « trouve » : une forme entre parenthèses. */
var RATE_FORME = "Pas celle-ci. Regarde bien les points et la forme, puis essaie encore.";
var LIS = "Lis tout seul, de droite à gauche, puis appuie sur « Montrer la lecture ».";
MONDES.push({
  id: "m12", titre: "Je lis l'arabe", sous: "Lettres attachées et premiers mots", couleur: "#1d6b45",
  themes: [
    {
      id: "t74", titre: "Les lettres se donnent la main", court: "Lettres attachées", decor: "livre", icone: "l-بـ",
      but: "Dans un mot arabe, les lettres s'attachent, comme des enfants qui se donnent la main. Elles changent un peu de forme selon leur place.",
      coran: [
        { v: "96:1", d: "livre", simple: "Le tout premier mot du Coran envoyé au Prophète, c'est : « Lis ! » Regarde ce verset : dans chaque mot, les lettres sont attachées." }
      ],
      lettres: [
        { l: "ببب", nom: "Trois Ba attachés", son: "Voici trois Ba qui se donnent la main. Le premier, au début ; le deuxième, au milieu ; le dernier, à la fin.", h: ["بـ", "ـبـ", "ـب"], hl: ["au début", "au milieu", "à la fin"] },
        { l: "ب", f: 1, nom: "Ba change de forme", son: "Au début et au milieu, Ba devient tout petit. À la fin, il retrouve sa forme de petit bateau.", forme: "Le point reste toujours en dessous." },
        { l: "د", nom: "Six lettres qui lâchent la main", son: "Alif, Dal, Dhal, Ra, Zay et Waw s'attachent à la lettre d'avant, mais jamais à la lettre d'après.", h: ["ا", "د", "ذ", "ر", "ز", "و"], hl: ["alif", "dal", "dhal", "ra", "zay", "waw"] },
        { l: "دَرَسَ", nom: "Un mot avec des petits trous", son: "Dal et Ra lâchent la main : il y a de petits espaces dans ce mot. Mais c'est bien un seul mot ! Il veut dire « il a étudié ». " + LIS, h: ["دَ", "رَ", "سَ"], hl: ["da", "ra", "sa"], cache: 1 }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "trouve", q: "Trouve les lettres qui lâchent la main.",
        items: [{ l: "د", p: "Trouve Dal : il ne s'attache pas à la lettre d'après." }, { l: "ر", p: "Trouve Ra : lui non plus ne s'attache pas." }, { l: "و", p: "Trouve Waw : lui aussi lâche la main." }, { l: "ا", p: "Trouve Alif, le trait tout droit." }],
        aussi: ["ب", "س", "م"],
        bravo: "Bravo ! Alif, Dal, Ra et Waw lâchent la main de la lettre d'après.", rate: RATE_FORME },
      quiz: [
        { q: "Dans un mot arabe, les lettres sont…", c: ["Attachées", "Toujours séparées", "Écrites de haut en bas"], r: 0, e: "Les lettres d'un mot s'attachent." },
        { q: "Combien de lettres lâchent la main de la lettre d'après ?", c: ["Six", "Deux", "Toutes"], r: 0, e: "Six : Alif, Dal, Dhal, Ra, Zay et Waw." },
        { q: "Quand Ba est au début d'un mot, il devient…", c: ["Tout petit", "Très grand", "Invisible"], r: 0, e: "Au début et au milieu, Ba devient tout petit, mais garde son point." }
      ],
      applique: "Je regarde un mot arabe et je compte les lettres attachées.",
      defi: "Avec un parent, écris trois Ba attachés, puis trois Ra séparés.",
      parent: ["Inspiré de la Qaida Nouraniya (leçon 2, « lettres composées ») et de l'Elif-Ba de la Diyanet (formes au début, au milieu, à la fin ; lettres qui ne s'attachent pas à la suivante).",
        "Le trait d'union arabe (ـ) montre de quel côté la lettre s'attache.",
        "Voix française coupée : prononcez les mots avec l'enfant. Le bouton « Montrer la lecture » affiche la lecture en lettres françaises."]
    },
    {
      id: "t75", titre: "Ba, Ta, Tha, Noun, Ya", court: "Les dents", decor: "l-ن", icone: "l-ن",
      but: "Ces cinq lettres se ressemblent beaucoup au début et au milieu d'un mot : une petite dent. Seuls les points changent !",
      coran: [
        { v: "108:1", d: "livre", simple: "Allah a donné au Prophète Al-Kawthar, une immense abondance de bien. Dans ce verset, cherche Noun et Ya au milieu des mots : ce sont de petites dents avec des points." }
      ],
      lettres: [
        { l: "ب", f: 1, nom: "Ba", son: "Une petite dent avec un point dessous." },
        { l: "ت", f: 1, nom: "Ta", son: "Une petite dent avec deux points dessus." },
        { l: "ث", f: 1, nom: "Tha", son: "Une petite dent avec trois points dessus." },
        { l: "ن", f: 1, nom: "Noun", son: "Au début et au milieu, Noun ressemble à Ba, avec un point dessus. À la fin, il redevient rond comme un bol." },
        { l: "ي", f: 1, nom: "Ya", son: "Au début et au milieu, une petite dent avec deux points dessous. À la fin, Ya a une grande queue." },
        { l: "بَيْتٌ", nom: "Lis ce mot", son: "Ba, Ya, Ta : un mot qui veut dire « une maison ». " + LIS, h: ["بَ", "يْ", "تٌ"], hl: ["ba", "y", "toun"], cache: 1 }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "trouve", q: "Quelle lettre se cache dans cette forme ?",
        items: [{ l: "ن", p: "(نـ) Quelle lettre est-ce ?" }, { l: "ي", p: "(ـيـ) Quelle lettre est-ce ?" }, { l: "ت", p: "(ـتـ) Quelle lettre est-ce ?" }, { l: "ث", p: "(ـث) Quelle lettre est-ce ?" }],
        aussi: ["ب"],
        bravo: "Bravo ! Tu reconnais les petites dents grâce à leurs points.", rate: RATE_FORME },
      quiz: [
        { q: "Au milieu d'un mot, comment reconnaît-on Ba, Ta, Tha, Noun et Ya ?", c: ["Grâce aux points", "Grâce à la couleur", "On ne peut pas"], r: 0, e: "Grâce au nombre et à la place des points." },
        { q: "À la fin d'un mot, Noun devient…", c: ["Rond comme un bol", "Un trait droit", "Une boucle"], r: 0, e: "À la fin, Noun redevient rond comme un bol." },
        { q: "Combien de points a Ya au milieu d'un mot ?", c: ["Deux dessous", "Un dessus", "Trois dessus"], r: 0, e: "Ya a deux points dessous." }
      ],
      applique: "Quand je vois une petite dent, je regarde ses points pour savoir quelle lettre c'est.",
      defi: "Avec un parent, cherche dans un Coran ou un livre arabe trois petites dents, et dis quelle lettre c'est.",
      parent: ["Les lettres « à dent » (ب ت ث ن ي) ont la même forme au début et au milieu : l'Elif-Ba de la Diyanet les fait distinguer par les points.",
        "Coran 108:1 est récité par Al-Husary ; l'enfant cherche seulement les formes des lettres dans le texte."]
    },
    {
      id: "t76", titre: "Jim, Ha, Kha, Ayn, Ghayn", court: "Les crochets", decor: "l-ع", icone: "l-ع",
      but: "Jim, Ha et Kha gardent la même tête partout. Ayn et Ghayn, eux, changent beaucoup selon leur place !",
      coran: [
        { v: "1:2", d: "livre", simple: "Louange à Allah, Seigneur de l'univers. Dans ce verset, cherche la lettre Ha au début d'un mot, et la lettre Ayn au milieu." }
      ],
      lettres: [
        { l: "ج", f: 1, nom: "Jim", son: "Le point reste dans le ventre de la lettre, à toutes les places." },
        { l: "ح", f: 1, nom: "Ha", son: "La même forme, sans aucun point." },
        { l: "خ", f: 1, nom: "Kha", son: "La même forme, avec un point dessus." },
        { l: "ع", f: 1, nom: "Ayn", son: "Au début, une petite bouche ouverte. Au milieu, une boucle fermée. À la fin, il retrouve sa queue." },
        { l: "غ", f: 1, nom: "Ghayn", son: "Comme Ayn, avec un point dessus." },
        { l: "جَعَلَ", nom: "Lis ce mot", son: "Jim, Ayn, Lam : un mot qui veut dire « il a fait ». " + LIS, h: ["جَ", "عَ", "لَ"], hl: ["dja", "'a", "la"], cache: 1 }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "trouve", q: "Quelle lettre se cache dans cette forme ?",
        items: [{ l: "ع", p: "(ـعـ) Quelle lettre est-ce ?" }, { l: "خ", p: "(خـ) Quelle lettre est-ce ?" }, { l: "ح", p: "(ـحـ) Quelle lettre est-ce ?" }, { l: "غ", p: "(ـغ) Quelle lettre est-ce ?" }],
        aussi: ["ج"],
        bravo: "Bravo ! Même quand Ayn change de forme, tu le reconnais.", rate: RATE_FORME },
      quiz: [
        { q: "Où est le point de Jim ?", c: ["Dans son ventre", "Au-dessus", "Il n'en a pas"], r: 0, e: "Le point de Jim est dans son ventre." },
        { q: "Quelle lettre devient une boucle fermée au milieu d'un mot ?", c: ["Ayn", "Jim", "Kha"], r: 0, e: "Au milieu, Ayn devient une petite boucle fermée." },
        { q: "Quelle est la différence entre Ayn et Ghayn ?", c: ["Ghayn a un point dessus", "Ghayn est plus grand", "Aucune"], r: 0, e: "Ghayn, c'est Ayn avec un point dessus." }
      ],
      applique: "Je regarde bien la forme de Ayn : elle change, mais c'est toujours la même lettre.",
      defi: "Avec un parent, écris Ayn au début, au milieu et à la fin d'un mot.",
      parent: ["Ayn et Ghayn (ع غ) sont les lettres dont la forme change le plus ; la Diyanet les travaille à part dans l'Elif-Ba."]
    },
    {
      id: "t77", titre: "Sin, Chin, Sad, Dad, Ta, Dha", court: "Les dents et les boucles", decor: "l-ص", icone: "l-ص",
      but: "Sin et Chin ont trois petites dents. Sad et Dad ont une boucle couchée. Ta et Dha ont une boucle avec un grand bâton.",
      coran: [
        { v: "103:3", d: "livre", simple: "Les gagnants sont ceux qui croient, font le bien, et se conseillent la vérité et la patience. Le mot « patience » commence par Sad : cherche une boucle couchée vers la fin du verset." }
      ],
      lettres: [
        { l: "س", f: 1, nom: "Sin", son: "Trois petites dents, sans point." },
        { l: "ش", f: 1, nom: "Chin", son: "Trois petites dents avec trois points dessus." },
        { l: "ص", f: 1, nom: "Sad", son: "Une boucle couchée, puis une petite dent." },
        { l: "ض", f: 1, nom: "Dad", son: "Comme Sad, avec un point dessus." },
        { l: "ط", f: 1, nom: "Ta épais", son: "Une boucle avec un grand bâton. Il ne change presque pas de forme." },
        { l: "ظ", f: 1, nom: "Dha épais", son: "Comme Ta épais, avec un point dessus." },
        { l: "صَبَرَ", nom: "Lis ce mot", son: "Sad, Ba, Ra : un mot qui veut dire « il a été patient ». " + LIS, h: ["صَ", "بَ", "رَ"], hl: ["sa", "ba", "ra"], cache: 1 }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "trouve", q: "Quelle lettre se cache dans cette forme ?",
        items: [{ l: "س", p: "(ـسـ) Quelle lettre est-ce ?" }, { l: "ش", p: "(شـ) Quelle lettre est-ce ?" }, { l: "ص", p: "(ـصـ) Quelle lettre est-ce ?" }, { l: "ظ", p: "(ـظ) Quelle lettre est-ce ?" }],
        aussi: ["ط", "ض"],
        bravo: "Bravo ! Tu reconnais les dents et les boucles.", rate: RATE_FORME },
      quiz: [
        { q: "Combien de petites dents a Sin ?", c: ["Trois", "Une", "Cinq"], r: 0, e: "Sin a trois petites dents." },
        { q: "Quelle lettre a une boucle avec un grand bâton ?", c: ["Ta épais", "Sin", "Sad"], r: 0, e: "Ta épais a une boucle avec un grand bâton." },
        { q: "Que veut dire le mot « sabara » ?", c: ["Il a été patient", "Il a mangé", "Il a couru"], r: 0, e: "Sabara veut dire : il a été patient." }
      ],
      applique: "Comme dans le mot « sabara », je suis patient quand j'apprends à lire.",
      defi: "Avec un parent, compte les petites dents de Sin et de Chin dans un livre arabe.",
      parent: ["Coran 103:3 : le mot as-sabr (la patience) est à la fin du verset. L'enfant cherche seulement la forme de Sad."]
    },
    {
      id: "t78", titre: "Fa, Qaf, Kaf, Lam, Mim, Ha", court: "Les têtes rondes", decor: "l-ه", icone: "l-ه",
      but: "Fa et Qaf ont une petite tête ronde. Kaf et Lam ont de grands bâtons. Mim est une petite boucle. Et Ha change beaucoup !",
      coran: [
        { v: "96:4", d: "plume", simple: "Allah a appris aux hommes à écrire avec le stylo. Le mot « stylo » (qalam) commence par Qaf : cherche-le à la fin du verset." }
      ],
      lettres: [
        { l: "ف", f: 1, nom: "Fa", son: "Une petite tête ronde avec un point dessus." },
        { l: "ق", f: 1, nom: "Qaf", son: "Une petite tête ronde avec deux points dessus. À la fin, sa queue descend plus bas que celle de Fa." },
        { l: "ك", f: 1, nom: "Kaf", son: "Au début et au milieu, un bâton avec une barre en haut. À la fin, une petite marque dedans." },
        { l: "ل", f: 1, nom: "Lam", son: "Un grand bâton. À la fin, une queue ronde." },
        { l: "م", f: 1, nom: "Mim", son: "Une petite boucle ronde. À la fin, avec une queue qui descend." },
        { l: "ه", f: 1, nom: "Ha", son: "Ha change beaucoup : comme deux petits yeux au début, comme un nœud au milieu, et comme une petite boucle à la fin." },
        { l: "قَلَمٌ", nom: "Lis ce mot", son: "Qaf, Lam, Mim : un mot qui veut dire « un stylo ». " + LIS, h: ["قَ", "لَ", "مٌ"], hl: ["qa", "la", "moun"], cache: 1 }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "trouve", q: "Quelle lettre se cache dans cette forme ?",
        items: [{ l: "ق", p: "(ـقـ) Quelle lettre est-ce ?" }, { l: "ك", p: "(كـ) Quelle lettre est-ce ?" }, { l: "ه", p: "(ـهـ) Quelle lettre est-ce ?" }, { l: "م", p: "(ـم) Quelle lettre est-ce ?" }],
        aussi: ["ف", "ل"],
        bravo: "Bravo ! Tu reconnais même Ha quand il change de forme.", rate: RATE_FORME },
      quiz: [
        { q: "Quelle est la différence entre Fa et Qaf ?", c: ["Qaf a deux points", "Fa est plus grand", "Aucune"], r: 0, e: "Fa a un point, Qaf en a deux." },
        { q: "Quelle lettre change le plus de forme ?", c: ["Ha", "Lam", "Mim"], r: 0, e: "Ha change beaucoup selon sa place." },
        { q: "Que veut dire « qalam » ?", c: ["Un stylo", "Une maison", "Un chat"], r: 0, e: "Qalam veut dire : un stylo." }
      ],
      applique: "Je prends mon stylo et j'écris une lettre arabe avec soin.",
      defi: "Avec un parent, écris le mot « qalam » en arabe : Qaf, Lam, Mim attachés.",
      parent: ["Coran 96:4 : le mot bil-qalam (avec le stylo) est à la fin du verset."]
    },
    {
      id: "t79", titre: "Les lettres qui lâchent la main", court: "Lettres séparées", decor: "l-ر", icone: "l-ر",
      but: "Six lettres ne s'attachent jamais à la lettre d'après. Et quand Lam rencontre Alif, ils s'écrivent ensemble d'une façon spéciale.",
      coran: [
        { v: "2:2", d: "livre", simple: "Ce Livre, le Coran, il n'y a aucun doute à son sujet. C'est un guide pour ceux qui craignent Allah. Cherche Lam-Alif dans ce verset : il veut dire « pas de »." }
      ],
      lettres: [
        { l: "ا", f: 1, nom: "Alif", son: "Alif s'attache à la lettre d'avant, jamais à celle d'après." },
        { l: "د", f: 1, nom: "Dal", son: "Pareil pour Dal. Dhal, c'est Dal avec un point dessus." },
        { l: "ر", f: 1, nom: "Ra", son: "Pareil pour Ra. Zay, c'est Ra avec un point dessus." },
        { l: "و", f: 1, nom: "Waw", son: "Waw aussi lâche la main de la lettre d'après." },
        { l: "لا", nom: "Lam-Alif", son: "Quand Lam est suivi d'Alif, on les écrit ensemble, un peu comme un V. On lit « lâ ».", h: ["لَا", "ـلَا"], hl: ["lâ, seul", "lâ, attaché"] },
        { l: "دَارٌ", nom: "Lis ce mot", son: "Dal, Alif, Ra : un mot qui veut dire « une maison ». Aucune lettre ne s'attache à la suivante ! " + LIS, h: ["دَا", "رٌ"], hl: ["dâ", "roun"], cache: 1 }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "trouve", q: "Quelle lettre se cache dans cette forme ?",
        items: [{ l: "ر", p: "(ـر) Quelle lettre est-ce ?" }, { l: "و", p: "(ـو) Quelle lettre est-ce ?" }, { l: "د", p: "(ـد) Quelle lettre est-ce ?" }, { l: "لا", p: "(ـلا) Quelle lettre est-ce ?" }],
        aussi: ["ز", "ذ"],
        bravo: "Bravo ! Tu connais les lettres qui lâchent la main, et Lam-Alif.", rate: RATE_FORME },
      quiz: [
        { q: "Comment lit-on Lam-Alif ?", c: ["Lâ", "Al", "Ma"], r: 0, e: "Lam-Alif se lit « lâ »." },
        { q: "Ra s'attache-t-il à la lettre d'après ?", c: ["Non, jamais", "Oui, toujours"], r: 0, e: "Non : Ra lâche la main de la lettre d'après." },
        { q: "Dans « dâroun », combien de lettres sont attachées à la suivante ?", c: ["Aucune", "Toutes", "Une"], r: 0, e: "Aucune : Dal, Alif et Ra lâchent tous la main." }
      ],
      applique: "Quand je vois un petit espace dans un mot, je cherche la lettre qui a lâché la main.",
      defi: "Avec un parent, trouve Lam-Alif dans la sourate Al-Fatiha ou dans un livre arabe.",
      parent: ["En arabe, ces six lettres ne s'attachent pas à la suivante : ا د ذ ر ز و (l'Elif-Ba turc en cite sept, avec la lettre ottomane ژ).",
        "Lam-Alif (لا) est une ligature obligatoire, enseignée à part dans la Qaida Nouraniya et l'Elif-Ba."]
    },
    {
      id: "t80", titre: "Lire deux lettres", court: "Deux lettres", decor: "livre", icone: "l-قُلْ",
      but: "Tu connais les lettres, les voyelles et le sukun. Maintenant, on lit de vrais petits mots de deux lettres !",
      coran: [
        { v: "112:1", d: "etoile1", simple: "Dis : Lui, Allah, est Unique. Les deux premiers mots de ce verset, tu vas savoir les lire dans ce thème. Écoute bien le récitant." }
      ],
      lettres: [
        { l: "قُلْ", nom: "Qaf, Lam", son: "Un mot qui veut dire « dis ». " + LIS, h: ["قُ", "لْ"], hl: ["qou", "l"], cache: 1 },
        { l: "هُوَ", nom: "Ha, Waw", son: "Un mot qui veut dire « Lui ». " + LIS, h: ["هُ", "وَ"], hl: ["hou", "wa"], cache: 1 },
        { l: "لَمْ", nom: "Lam, Mim", son: "Un mot qui veut dire « ne… pas ». " + LIS, h: ["لَ", "مْ"], hl: ["la", "m"], cache: 1 },
        { l: "مِنْ", nom: "Mim, Noun", son: "Un mot qui veut dire « de ». " + LIS, h: ["مِ", "نْ"], hl: ["mi", "n"], cache: 1 },
        { l: "عَنْ", nom: "Ayn, Noun", son: "Un mot qui veut dire « au sujet de ». " + LIS, h: ["عَ", "نْ"], hl: ["'a", "n"], cache: 1 },
        { l: "كُنْ", nom: "Kaf, Noun", son: "Un mot qui veut dire « sois ». " + LIS, h: ["كُ", "نْ"], hl: ["kou", "n"], cache: 1 }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "histoire", q: "Comment lit-on ce mot ? Choisis la bonne lecture.",
        items: [
          { s: "(قُلْ) Comment lit-on ce mot ?", c: ["qoul", "koun"], r: 0 },
          { s: "(مِنْ) Comment lit-on ce mot ?", c: ["'an", "min"], r: 1 },
          { s: "(لَمْ) Comment lit-on ce mot ?", c: ["lam", "mal"], r: 0 },
          { s: "(هُوَ) Comment lit-on ce mot ?", c: ["wahou", "houwa"], r: 1 }
        ],
        bravo: "Bravo ! Tu sais lire des mots de deux lettres." },
      quiz: [
        { q: "Que veut dire « qoul » ?", c: ["Dis", "Mange", "Dors"], r: 0, e: "Qoul veut dire : dis." },
        { q: "Dans quel sens lit-on un mot arabe ?", c: ["De droite à gauche", "De gauche à droite"], r: 0, e: "De droite à gauche, toujours." },
        { q: "Que fait le sukun sur une lettre ?", c: ["On s'arrête dessus, sans voyelle", "On chante", "On l'oublie"], r: 0, e: "Avec le sukun, on prononce la lettre sans voyelle." }
      ],
      applique: "Je lis lentement, une lettre après l'autre, de droite à gauche.",
      defi: "Lis à un parent les six mots de ce thème, sans regarder la lecture.",
      parent: ["Méthode de la Qaida Nouraniya et de l'Elif-Ba : lire d'abord des syllabes, puis des mots de deux et trois lettres, avec voyelles et sukun.",
        "La lecture en lettres françaises est une aide : le plus juste reste d'entendre un enseignant ou le récitant."]
    },
    {
      id: "t81", titre: "Lire trois lettres", court: "Trois lettres", decor: "livre", icone: "l-خَلَقَ",
      but: "Beaucoup de mots arabes ont trois lettres, chacune avec sa voyelle. Lis-les une lettre après l'autre !",
      coran: [
        { v: "96:2", d: "livre", simple: "Allah a créé l'homme. Le premier mot de ce verset, « Il a créé », tu vas savoir le lire dans ce thème !" }
      ],
      lettres: [
        { l: "خَلَقَ", nom: "Kha, Lam, Qaf", son: "Un mot qui veut dire « Il a créé ». " + LIS, h: ["خَ", "لَ", "قَ"], hl: ["kha", "la", "qa"], cache: 1 },
        { l: "كَتَبَ", nom: "Kaf, Ta, Ba", son: "Un mot qui veut dire « il a écrit ». " + LIS, h: ["كَ", "تَ", "بَ"], hl: ["ka", "ta", "ba"], cache: 1 },
        { l: "ذَهَبَ", nom: "Dhal, Ha, Ba", son: "Un mot qui veut dire « il est parti ». " + LIS, h: ["ذَ", "هَ", "بَ"], hl: ["dha", "ha", "ba"], cache: 1 },
        { l: "جَلَسَ", nom: "Jim, Lam, Sin", son: "Un mot qui veut dire « il s'est assis ». " + LIS, h: ["جَ", "لَ", "سَ"], hl: ["dja", "la", "sa"], cache: 1 },
        { l: "نَصَرَ", nom: "Noun, Sad, Ra", son: "Un mot qui veut dire « il a aidé ». " + LIS, h: ["نَ", "صَ", "رَ"], hl: ["na", "sa", "ra"], cache: 1 },
        { l: "سَمِعَ", nom: "Sin, Mim, Ayn", son: "Un mot qui veut dire « il a entendu ». Attention à la voyelle du milieu ! " + LIS, h: ["سَ", "مِ", "عَ"], hl: ["sa", "mi", "'a"], cache: 1 }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "histoire", q: "Comment lit-on ce mot ? Choisis la bonne lecture.",
        items: [
          { s: "(كَتَبَ) Comment lit-on ce mot ?", c: ["kataba", "bataka"], r: 0 },
          { s: "(جَلَسَ) Comment lit-on ce mot ?", c: ["salaja", "djalasa"], r: 1 },
          { s: "(سَمِعَ) Comment lit-on ce mot ?", c: ["sami'a", "sama'a"], r: 0 },
          { s: "(خَلَقَ) Comment lit-on ce mot ?", c: ["khalaqa", "halaqa"], r: 0 }
        ],
        bravo: "Bravo ! Tu sais lire des mots de trois lettres." },
      quiz: [
        { q: "Que veut dire « khalaqa » ?", c: ["Il a créé", "Il a écrit", "Il a dormi"], r: 0, e: "Khalaqa veut dire : Il a créé." },
        { q: "Par quelle lettre commence-t-on à lire ?", c: ["Celle de droite", "Celle de gauche", "Celle du milieu"], r: 0, e: "On commence par la lettre de droite." },
        { q: "Dans « sami'a », quelle voyelle a la lettre du milieu ?", c: ["Un « i »", "Un « a »", "Un « ou »"], r: 0, e: "La kasra, en dessous : on lit « mi »." }
      ],
      applique: "Je lis chaque lettre avec sa voyelle, sans me presser.",
      defi: "Lis à un parent les six mots de ce thème, puis écoute le verset 96:2 avec le récitant.",
      parent: ["Mots de trois lettres avec fatha, comme dans les premières pages de lecture de la Qaida Nouraniya ; sami'a ajoute une kasra au milieu."]
    },
    {
      id: "t82", titre: "Je lis un verset", court: "Un verset", decor: "etoile1", icone: "livre",
      but: "Tu vas lire, mot par mot, un vrai verset de la sourate Al-Ikhlas. Prends ton temps : chaque mot est une victoire !",
      coran: [
        { v: "112:3", d: "etoile1", simple: "Allah n'a pas d'enfant, et Il n'est l'enfant de personne. Écoute le verset, puis lis-le mot par mot dans l'étape suivante." }
      ],
      lettres: [
        { l: "لَمْ", nom: "Premier mot", son: "Tu le connais déjà : « ne… pas ». " + LIS, h: ["لَ", "مْ"], hl: ["la", "m"], cache: 1 },
        { l: "يَلِدْ", nom: "Deuxième mot", son: "Ya, Lam, Dal : « Il engendre ». " + LIS, h: ["يَ", "لِ", "دْ"], hl: ["ya", "li", "d"], cache: 1 },
        { l: "وَلَمْ", nom: "Troisième mot", son: "Waw veut dire « et », puis encore « ne… pas ». " + LIS, h: ["وَ", "لَ", "مْ"], hl: ["wa", "la", "m"], cache: 1 },
        { l: "يُولَدْ", nom: "Quatrième mot", son: "Ya avec un « ou » long, puis Lam, puis Dal : « Il a été engendré ». " + LIS, h: ["يُو", "لَ", "دْ"], hl: ["yoû", "la", "d"], cache: 1 },
        { l: "لَمۡ", nom: "Le sukun du Coran", son: "Dans le Coran, le sukun est souvent écrit comme une petite tête sans point. C'est pareil : on s'arrête sur la lettre.", forme: "Sukun habituel (لَمْ), sukun du Coran (لَمۡ)." }
      ],
      prophete: [],
      compagnons: [],
      generations: [],
      jeu: { type: "histoire", q: "Comment lit-on ce mot du verset ? Choisis la bonne lecture.",
        items: [
          { s: "(يَلِدْ) Comment lit-on ce mot ?", c: ["yalid", "dilay"], r: 0 },
          { s: "(وَلَمْ) Comment lit-on ce mot ?", c: ["malaw", "walam"], r: 1 },
          { s: "(يُولَدْ) Comment lit-on ce mot ?", c: ["yoûlad", "yalid"], r: 0 }
        ],
        bravo: "Bravo ! Tu as lu un verset du Coran tout seul. Écoute-le encore avec le récitant !" },
      quiz: [
        { q: "De quelle sourate vient ce verset ?", c: ["Al-Ikhlas", "Al-Fatiha", "Al-Kawthar"], r: 0, e: "De la sourate Al-Ikhlas." },
        { q: "Que veut dire « wa » au début d'un mot ?", c: ["Et", "Non", "Lui"], r: 0, e: "Wa veut dire : et." },
        { q: "Dans le Coran, le sukun s'écrit parfois…", c: ["Comme une petite tête sans point", "Comme un grand cercle", "Il n'existe pas"], r: 0, e: "Comme une petite tête sans point : on s'arrête sur la lettre." }
      ],
      applique: "Quand j'écoute la sourate Al-Ikhlas, je suis les mots du doigt.",
      defi: "Lis le verset à un parent, puis récitez-le ensemble avec Al-Husary.",
      parent: ["Le Coran (écriture uthmanie, mushaf de Médine) note le sukun par un petit signe (ۡ) : l'enfant doit le reconnaître avant de lire dans un vrai mushaf.",
        "Les lectures en lettres françaises ne remplacent pas la récitation : faites écouter le verset 112:3 récité par Al-Husary."]
    }
  ]
});

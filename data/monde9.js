/* Monde 9 - Les lettres arabes.
   Progression du programme officiel de la Diyanet (« 4-6 Yaş Kur'an Kursları Öğretim Programı », 2022) :
   sens de lecture et ا ب ت ث, voyelles (fatha, kasra, damma), puis ج ح خ / د ذ ر ز / س ش ص ض / ط ظ ع غ / ف ق ك ل / م ن ه و ي,
   puis lettres longues, sukun, shadda, tanwin. Pour chaque groupe : nom, forme, différence, son, lecture avec les voyelles,
   et révision des lettres déjà apprises (lettres « aussi » du jeu).
   Étape lettres : { l, nom, son, forme, h: syllabes, hl: lecture en français }. Pas de voix arabe (choix des parents) :
   les sons sont décrits en français. Jeu « trouve » : { l, p } (p = consigne dite par la voix). */
var RATE_LETTRE = "Pas celle-ci. Regarde bien la forme et les points, puis essaie encore.";
MONDES.push({
  id: "m9", titre: "Les lettres arabes", sous: "Lire le Coran, lettre par lettre", couleur: "#1d8a86",
  themes: [
    {
      id: "t49", titre: "Alif, Ba, Ta, Tha", court: "ا ب ت ث", decor: "l-ب", icone: "l-ب",
      but: "Le Coran est écrit en arabe. En arabe, on lit de droite à gauche, dans l'autre sens que le français ! Voici les quatre premières lettres.",
      coran: [
        { v: "2:1", d: "livre", simple: "Alif, Lam, Mim : la grande sourate Al-Baqara commence par des lettres ! Alif, c'est la première lettre que tu apprends aujourd'hui. Seul Allah sait vraiment ce que ces lettres veulent dire." }
      ],
      lettres: [
        { l: "ا", nom: "Alif", son: "Alif ne fait presque pas de son tout seul : il porte la voyelle.", forme: "C'est un simple trait, tout droit, debout." },
        { l: "ب", nom: "Ba", son: "Ba se lit « b », comme dans « bateau ».", forme: "Une petite barque, avec un point en dessous." },
        { l: "ت", nom: "Ta", son: "Ta se lit « t », comme dans « tapis ».", forme: "La même barque, avec deux points au-dessus." },
        { l: "ث", nom: "Tha", son: "Tha est un « t » très doux : on met le bout de la langue entre les dents, comme le « th » de l'anglais « think ».", forme: "La même barque, avec trois points au-dessus." }
      ],
      prophete: [
        { titre: "Dix bonnes actions par lettre", d: "l-ا", ref: "at-Tirmidhi 2910 (sahih)",
          texte: "Le Prophète, " + PSL + ", a dit : celui qui lit une lettre du Livre d'Allah reçoit une bonne action, et chaque bonne action en vaut dix. Je ne dis pas que « Alif Lam Mim » est une seule lettre : Alif est une lettre, Lam est une lettre, et Mim est une lettre." }
      ],
      compagnons: [
        { titre: "L'enfant qui écoutait les caravanes", d: "caravane", ref: "al-Bukhari 4302",
          texte: "Amr ibn Salama était un enfant. Sa famille vivait près d'une route où passaient les caravanes. Il apprenait par cœur les versets que récitaient les voyageurs. Quand sa tribu est devenue musulmane, le Prophète leur a dit : « Que celui qui connaît le plus de Coran guide la prière. » C'était Amr ! Il n'avait que six ou sept ans." }
      ],
      portrait: { nom: "Amr ibn Salama", d: "caravane", ref: "al-Bukhari 4302",
        texte: "Amr ibn Salama était un petit garçon qui aimait apprendre le Coran. À six ou sept ans, c'est lui qui guidait la prière de sa tribu, parce qu'il en connaissait le plus." },
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne lettre.",
        items: [{ l: "ا", p: "Trouve la lettre Alif !" }, { l: "ب", p: "Trouve la lettre Ba !" }, { l: "ت", p: "Trouve la lettre Ta !" }, { l: "ث", p: "Trouve la lettre Tha !" }],
        bravo: "Bravo ! Tu connais Alif, Ba, Ta et Tha.", rate: RATE_LETTRE },
      quiz: [
        { q: "Dans quel sens lit-on l'arabe ?", c: ["De droite à gauche", "De gauche à droite", "De haut en bas"], r: 0, e: "On lit l'arabe de droite à gauche." },
        { q: "Quelle lettre a un point en dessous ?", c: ["Ba", "Ta", "Tha"], r: 0, e: "Ba a un point en dessous." },
        { q: "Combien de points a la lettre Tha ?", c: ["3", "1", "2"], r: 0, e: "Tha a trois points au-dessus." }
      ],
      applique: "Je montre du doigt le sens de lecture : de droite à gauche.",
      defi: "Dessine les lettres Ba, Ta et Tha avec tes parents, et compte leurs points.",
      parent: ["Progression du programme officiel de la Diyanet (4-6 ans) : sens de lecture, puis ا ب ت ث (nom, forme, son), puis les voyelles.", "Pas de voix arabe (choix « texte seulement ») : les sons sont décrits en français par la voix de synthèse. Le programme Diyanet demande que l'enseignant prononce d'abord chaque lettre correctement : prononcez-les vous-même, ou faites-les écouter par un enseignant.", "at-Tirmidhi 2910 est aussi cité dans le monde 1."]
    },
    {
      id: "t50", titre: "Les voyelles", court: "Les voyelles", decor: "l-بَ", icone: "l-بَ",
      but: "Les lettres arabes ont des petits signes au-dessus ou en dessous : ce sont les voyelles. Elles disent si on lit « a », « i » ou « ou ».",
      coran: [
        { v: "54:17", d: "livre", simple: "Allah a rendu le Coran facile à apprendre. Alors courage : toi aussi, tu vas y arriver !" }
      ],
      lettres: [
        { l: "بَ", nom: "La fatha", son: "Un petit trait au-dessus de la lettre : on ajoute le son « a ».", h: ["اَ", "بَ", "تَ", "ثَ"], hl: ["a", "ba", "ta", "tha"] },
        { l: "بِ", nom: "La kasra", son: "Un petit trait en dessous de la lettre : on ajoute le son « i ».", h: ["اِ", "بِ", "تِ", "ثِ"], hl: ["i", "bi", "ti", "thi"] },
        { l: "بُ", nom: "La damma", son: "Une petite boucle au-dessus de la lettre : on ajoute le son « ou ».", h: ["اُ", "بُ", "تُ", "ثُ"], hl: ["ou", "bou", "tou", "thou"] },
        { l: "بَتَ", nom: "Deux lettres ensemble", son: "Maintenant, on lit deux lettres à la suite, de droite à gauche.", h: ["بَتَ", "تَبَ", "ثَبَ"], hl: ["bata", "taba", "thaba"] }
      ],
      prophete: [
        { titre: "Deux récompenses", d: "livre", ref: "al-Bukhari 4937",
          texte: "Le Prophète, " + PSL + ", a dit : celui qui récite le Coran facilement sera avec les anges nobles. Et celui qui a du mal, qui hésite en lisant, reçoit deux récompenses ! Alors, si c'est difficile pour toi, c'est encore plus de bien." }
      ],
      compagnons: [
        { titre: "De la bouche du Prophète", d: "lanternes", ref: "al-Bukhari 5000",
          texte: "Abdullah ibn Mas'ud a dit : j'ai appris plus de soixante-dix sourates directement de la bouche du Prophète. Il les a apprises en l'écoutant, une par une, comme toi tu apprends tes lettres." }
      ],
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne syllabe.",
        items: [{ l: "بَ", p: "Trouve « ba » !" }, { l: "بِ", p: "Trouve « bi » !" }, { l: "بُ", p: "Trouve « bou » !" }, { l: "تَ", p: "Trouve « ta » !" }, { l: "تِ", p: "Trouve « ti » !" }, { l: "ثُ", p: "Trouve « thou » !" }],
        bravo: "Bravo ! Tu sais lire les trois voyelles.", rate: "Pas celle-ci. Regarde bien où est le petit signe : au-dessus ou en dessous ?" },
      quiz: [
        { q: "Le petit trait au-dessus, c'est…", c: ["la fatha : « a »", "la kasra : « i »", "la damma : « ou »"], r: 0, e: "Le trait au-dessus, c'est la fatha : on lit « a »." },
        { q: "Le petit trait en dessous, c'est…", c: ["la kasra : « i »", "la fatha : « a »", "rien"], r: 0, e: "Le trait en dessous, c'est la kasra : on lit « i »." },
        { q: "Celui qui a du mal à lire le Coran reçoit…", c: ["deux récompenses", "aucune récompense", "une punition"], r: 0, e: "Il reçoit deux récompenses : il ne faut jamais se décourager." }
      ],
      applique: "Quand c'est difficile, je n'abandonne pas : j'ai deux récompenses !",
      defi: "Lis à tes parents : ba, bi, bou, puis ta, ti, tou.",
      parent: ["Noms turcs utilisés par la Diyanet : üstün (fatha), esre (kasra), ötre (damma).", "al-Bukhari 4937 : un hadith très encourageant pour les enfants qui débutent."]
    },
    {
      id: "t51", titre: "Jim, Ha, Kha", court: "ج ح خ", decor: "l-ج", icone: "l-ج",
      but: "Trois lettres qui se ressemblent beaucoup ! Ce sont les points qui les rendent différentes.",
      coran: [
        { v: "40:1", d: "l-ح", simple: "Ha, Mim : ce verset commence par la lettre Ha, que tu apprends aujourd'hui !" }
      ],
      lettres: [
        { l: "ج", nom: "Jim", son: "Jim se lit « dj », comme au début de « djinn ».", forme: "Un ventre arrondi, avec un point dedans.", h: ["جَ", "جِ", "جُ"], hl: ["dja", "dji", "djou"] },
        { l: "ح", nom: "Ha", son: "Ha est un « h » soufflé fort, du fond de la gorge, comme quand on souffle sur une vitre pour faire de la buée.", forme: "La même forme, sans aucun point.", h: ["حَ", "حِ", "حُ"], hl: ["ha", "hi", "hou"] },
        { l: "خ", nom: "Kha", son: "Kha est un son qui gratte au fond de la gorge, comme quand on se racle la gorge.", forme: "La même forme, avec un point au-dessus.", h: ["خَ", "خِ", "خُ"], hl: ["kha", "khi", "khou"] }
      ],
      prophete: [
        { titre: "Lisez le Coran !", d: "livre", ref: "Muslim 804",
          texte: "Le Prophète, " + PSL + ", a dit : « Lisez le Coran ! Au Jour de la Résurrection, il viendra parler en faveur de ceux qui le lisaient. »" }
      ],
      compagnons: [
        { titre: "Une écriture en quinze jours", d: "l-ج", ref: "at-Tirmidhi 2715 (hasan sahih)",
          texte: "Le Prophète a demandé à Zayd ibn Thabit d'apprendre l'écriture des juifs de Médine, pour pouvoir lire et écrire les lettres qu'il échangeait avec eux. En moins de quinze jours, Zayd l'avait apprise ! Ensuite, c'est lui qui écrivait et lisait ces lettres." }
      ],
      portrait: { nom: "Zayd ibn Thabit", d: "livre", ref: "at-Tirmidhi 2715 ; al-Bukhari 4990",
        texte: "Zayd ibn Thabit était un jeune compagnon très doué pour lire et écrire. Quand un verset était révélé, c'est souvent lui que le Prophète appelait pour l'écrire." },
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne lettre. Attention aux points !",
        items: [{ l: "ج", p: "Trouve la lettre Jim !" }, { l: "ح", p: "Trouve la lettre Ha, celle sans point !" }, { l: "خ", p: "Trouve la lettre Kha !" }],
        aussi: ["ب", "ت", "ث"],
        bravo: "Bravo ! Tu reconnais Jim, Ha et Kha.", rate: RATE_LETTRE },
      quiz: [
        { q: "Quelle lettre a un point dedans, dans son ventre ?", c: ["Jim", "Ha", "Kha"], r: 0, e: "Jim a un point dans son ventre." },
        { q: "Quelle lettre n'a aucun point ?", c: ["Ha", "Jim", "Kha"], r: 0, e: "Ha n'a aucun point." },
        { q: "Zayd a appris une nouvelle écriture en…", c: ["moins de quinze jours", "dix ans", "une minute"], r: 0, e: "Zayd l'a apprise en moins de quinze jours !" }
      ],
      applique: "Quand je lis, je regarde bien les points de chaque lettre.",
      defi: "Trace Jim, Ha et Kha dans l'air avec ton doigt, et dis leur nom.",
      parent: ["Ha (ح) et Kha (خ) n'ont pas d'équivalent en français : la description est une approximation, à corriger à l'oral par un adulte.", "Muslim 804 : numéro sunnah.com (1874 dans hadith-api)."]
    },
    {
      id: "t52", titre: "Dal, Dhal, Ra, Zay", court: "د ذ ر ز", decor: "l-ر", icone: "l-ر",
      but: "Quatre petites lettres, deux par deux : Dal et Dhal, puis Ra et Zay. À chaque fois, un point fait la différence !",
      coran: [
        { v: "10:1", d: "livre", simple: "Alif, Lam, Ra : regarde, la lettre Ra est au début de ce verset ! Puis Allah dit : voici les versets du Livre plein de sagesse." }
      ],
      lettres: [
        { l: "د", nom: "Dal", son: "Dal se lit « d », comme dans « dent ».", forme: "Une petite forme pliée, sans point.", h: ["دَ", "دِ", "دُ"], hl: ["da", "di", "dou"] },
        { l: "ذ", nom: "Dhal", son: "Dhal est un « z » très doux, avec la langue entre les dents, comme le « th » de l'anglais « this ».", forme: "La forme de Dal, avec un point au-dessus.", h: ["ذَ", "ذِ", "ذُ"], hl: ["dha", "dhi", "dhou"] },
        { l: "ر", nom: "Ra", son: "Ra est un « r » roulé avec le bout de la langue.", forme: "Une petite virgule qui descend, sans point.", h: ["رَ", "رِ", "رُ"], hl: ["ra", "ri", "rou"] },
        { l: "ز", nom: "Zay", son: "Zay se lit « z », comme dans « zèbre ».", forme: "La forme de Ra, avec un point au-dessus.", h: ["زَ", "زِ", "زُ"], hl: ["za", "zi", "zou"] }
      ],
      prophete: [
        { titre: "Comme un chameau qui s'échappe", d: "caravane", ref: "al-Bukhari 5033",
          texte: "Le Prophète, " + PSL + ", a dit : prenez bien soin du Coran, révisez-le souvent ! Sinon, il s'échappe de la mémoire plus vite qu'un chameau qui se détache." }
      ],
      compagnons: [
        { titre: "La planchette et l'encrier", d: "livre", ref: "al-Bukhari 4990",
          texte: "Quand un verset était révélé, le Prophète disait : « Appelez Zayd, qu'il apporte la planchette et l'encrier ! » Et Zayd ibn Thabit écrivait le verset, lettre par lettre." }
      ],
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne lettre.",
        items: [{ l: "د", p: "Trouve la lettre Dal !" }, { l: "ذ", p: "Trouve la lettre Dhal !" }, { l: "ر", p: "Trouve la lettre Ra !" }, { l: "ز", p: "Trouve la lettre Zay !" }],
        aussi: ["ج", "خ"],
        bravo: "Bravo ! Dal, Dhal, Ra et Zay n'ont plus de secret pour toi.", rate: RATE_LETTRE },
      quiz: [
        { q: "Quelle est la différence entre Ra et Zay ?", c: ["Zay a un point", "Ra est plus grand", "Aucune"], r: 0, e: "Zay a un point au-dessus, Ra n'en a pas." },
        { q: "Pourquoi faut-il réviser le Coran souvent ?", c: ["Pour ne pas l'oublier", "Pour rien", "Pour aller plus vite que les autres"], r: 0, e: "Pour ne pas l'oublier : sinon il s'échappe comme un chameau." },
        { q: "Qui écrivait les versets avec la planchette et l'encrier ?", c: ["Zayd ibn Thabit", "Personne", "Un roi"], r: 0, e: "C'était Zayd ibn Thabit." }
      ],
      applique: "Je révise chaque jour une lettre ou un verset que je connais déjà.",
      defi: "Montre à tes parents la différence entre Dal et Dhal, puis entre Ra et Zay.",
      parent: ["Dhal (ذ) se prononce avec la langue entre les dents : ce n'est pas un « z » français."]
    },
    {
      id: "t53", titre: "Sin, Chin, Sad, Dad", court: "س ش ص ض", decor: "l-س", icone: "l-س",
      but: "Deux lettres avec des petites dents, et deux lettres avec une grande boucle. Sad et Dad sont des sons épais : on les dit avec la bouche bien ronde.",
      coran: [
        { v: "38:1", d: "livre", simple: "Sad : cette sourate commence par la lettre Sad ! Puis Allah parle du Coran, qui nous rappelle le bien." }
      ],
      lettres: [
        { l: "س", nom: "Sin", son: "Sin se lit « s », comme dans « soleil ».", forme: "Trois petites dents, sans point.", h: ["سَ", "سِ", "سُ"], hl: ["sa", "si", "sou"] },
        { l: "ش", nom: "Chin", son: "Chin se lit « ch », comme dans « chat ».", forme: "Trois petites dents, avec trois points au-dessus.", h: ["شَ", "شِ", "شُ"], hl: ["cha", "chi", "chou"] },
        { l: "ص", nom: "Sad", son: "Sad est un « s » épais et fort : on le dit avec la bouche bien ronde.", forme: "Une boucle allongée, sans point.", h: ["صَ", "صِ", "صُ"], hl: ["sa", "si", "sou"] },
        { l: "ض", nom: "Dad", son: "Dad est un « d » épais et fort. C'est un son si spécial qu'on appelle parfois l'arabe « la langue du Dad ».", forme: "La forme de Sad, avec un point au-dessus.", h: ["ضَ", "ضِ", "ضُ"], hl: ["da", "di", "dou"] }
      ],
      prophete: [
        { titre: "Un chemin vers le Paradis", d: "chemin", ref: "Muslim 2699",
          texte: "Le Prophète, " + PSL + ", a dit : celui qui prend un chemin pour apprendre, Allah lui rend facile un chemin vers le Paradis. Et quand des gens se réunissent dans une mosquée pour lire le Coran et l'apprendre ensemble, la paix descend sur eux et la miséricorde les entoure." }
      ],
      compagnons: [
        { titre: "Les premiers maîtres de Médine", d: "lanternes", ref: "al-Bukhari 3925",
          texte: "Avant même l'arrivée du Prophète à Médine, deux compagnons y sont venus : Mus'ab ibn Umayr et Ibn Umm Maktum. Ils apprenaient le Coran aux gens. Al-Bara, qui était jeune, raconte qu'il avait déjà appris la sourate Al-A'la grâce à eux." }
      ],
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne lettre.",
        items: [{ l: "س", p: "Trouve la lettre Sin !" }, { l: "ش", p: "Trouve la lettre Chin !" }, { l: "ص", p: "Trouve la lettre Sad !" }, { l: "ض", p: "Trouve la lettre Dad !" }],
        aussi: ["ر", "ز"],
        bravo: "Bravo ! Sin, Chin, Sad et Dad : bien joué !", rate: RATE_LETTRE },
      quiz: [
        { q: "Quelle lettre a trois dents et trois points ?", c: ["Chin", "Sin", "Sad"], r: 0, e: "Chin a trois dents et trois points." },
        { q: "Sad et Dad se disent…", c: ["avec la bouche bien ronde, un son épais", "en chuchotant", "en chantant"], r: 0, e: "Ce sont des sons épais, avec la bouche bien ronde." },
        { q: "Qui apprenait le Coran aux gens de Médine avant l'arrivée du Prophète ?", c: ["Mus'ab et Ibn Umm Maktum", "Personne", "Les marchands"], r: 0, e: "C'étaient Mus'ab ibn Umayr et Ibn Umm Maktum." }
      ],
      applique: "J'apprends le Coran avec d'autres : ma famille, mes frères et sœurs.",
      defi: "Dis à tes parents « sa » avec Sin, puis « sa » avec Sad : sens-tu la différence ?",
      parent: ["Sad (ص) et Dad (ض) sont des lettres « épaisses » sans équivalent en français ; la voix française lit « sa » et « da » : la différence doit être montrée à l'oral.", "Muslim 2699 : numéro sunnah.com (6853 dans hadith-api)."]
    },
    {
      id: "t54", titre: "Ta, Dha, Ayn, Ghayn", court: "ط ظ ع غ", decor: "l-ع", icone: "l-ع",
      but: "Deux lettres épaisses avec un grand trait debout, et deux lettres qui viennent de la gorge. Ce sont des sons qui n'existent pas en français : écoute bien tes parents !",
      coran: [
        { v: "20:1", d: "l-ط", simple: "Ta-Ha : deux lettres ! Ta, que tu apprends aujourd'hui, et Ha. C'est aussi le nom de cette sourate." }
      ],
      lettres: [
        { l: "ط", nom: "Ta (épais)", son: "Ce Ta est un « t » épais et fort, la bouche bien ronde.", forme: "Une boucle, avec un grand trait debout.", h: ["طَ", "طِ", "طُ"], hl: ["ta", "ti", "tou"] },
        { l: "ظ", nom: "Dha (épais)", son: "Dha est un son épais, avec la langue entre les dents.", forme: "La forme de Ta, avec un point au-dessus.", h: ["ظَ", "ظِ", "ظُ"], hl: ["dha", "dhi", "dhou"] },
        { l: "ع", nom: "Ayn", son: "Ayn est un son qui vient du milieu de la gorge. Il n'existe pas en français : demande à tes parents de te le faire entendre.", forme: "Comme une petite tête ouverte, sans point.", h: ["عَ", "عِ", "عُ"], hl: ["'a", "'i", "'ou"] },
        { l: "غ", nom: "Ghayn", son: "Ghayn ressemble au « r » français de « rat », qui vient de la gorge.", forme: "La forme de Ayn, avec un point au-dessus.", h: ["غَ", "غِ", "غُ"], hl: ["gha", "ghi", "ghou"] }
      ],
      prophete: [
        { titre: "Une voix magnifique", d: "lanternes", ref: "al-Bukhari 5048",
          texte: "Le Prophète, " + PSL + ", a dit à Abu Musa : « Tu as reçu une voix magnifique, comme celles de la famille du prophète Dawud ! » Abu Musa récitait le Coran avec une très belle voix." }
      ],
      compagnons: [
        { titre: "Le cheval et les lumières", d: "nuit4", ref: "al-Bukhari 5018",
          texte: "Usayd ibn Hudayr récitait la sourate Al-Baqara, la nuit. À chaque fois qu'il récitait, son cheval s'agitait. Il a levé les yeux et a vu comme un nuage avec des lumières. Le lendemain, le Prophète lui a expliqué : c'étaient des anges, venus tout près pour écouter ta voix !" }
      ],
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne lettre.",
        items: [{ l: "ط", p: "Trouve la lettre Ta, avec le grand trait !" }, { l: "ظ", p: "Trouve la lettre Dha, avec le grand trait et un point !" }, { l: "ع", p: "Trouve la lettre Ayn !" }, { l: "غ", p: "Trouve la lettre Ghayn !" }],
        aussi: ["ص", "ض"],
        bravo: "Bravo ! Ta, Dha, Ayn et Ghayn : tu progresses très bien.", rate: RATE_LETTRE },
      quiz: [
        { q: "Quelle lettre a un grand trait debout et pas de point ?", c: ["Ta (épais)", "Dha", "Ayn"], r: 0, e: "C'est Ta : une boucle et un grand trait, sans point." },
        { q: "Ayn et Ghayn sont des sons…", c: ["de la gorge", "du nez", "des lèvres"], r: 0, e: "Ayn et Ghayn viennent de la gorge." },
        { q: "Qui est venu écouter Usayd réciter ?", c: ["Des anges", "Des voleurs", "Personne"], r: 0, e: "Le Prophète a dit : c'étaient des anges, venus écouter sa voix." }
      ],
      applique: "Je récite le Coran avec ma plus belle voix.",
      defi: "Demande à tes parents de te dire Ayn, puis essaie de le dire comme eux.",
      parent: ["Ayn (ع) et Ghayn (غ) sont les sons les plus difficiles pour un francophone : seule une démonstration orale permet de les apprendre.", "al-Bukhari 5018 : les anges sont mentionnés seulement par le texte ; rien n'est dessiné."]
    },
    {
      id: "t55", titre: "Fa, Qaf, Kaf, Lam", court: "ف ق ك ل", decor: "l-ق", icone: "l-ق",
      but: "Fa et Qaf se ressemblent, mais pas le même nombre de points ! Kaf a un petit signe dedans, et Lam est grand comme un crochet.",
      coran: [
        { v: "50:1", d: "l-ق", simple: "Qaf : cette sourate commence par la lettre Qaf ! Puis Allah parle du Coran glorieux." }
      ],
      lettres: [
        { l: "ف", nom: "Fa", son: "Fa se lit « f », comme dans « fleur ».", forme: "Une petite boucle, avec un point au-dessus.", h: ["فَ", "فِ", "فُ"], hl: ["fa", "fi", "fou"] },
        { l: "ق", nom: "Qaf", son: "Qaf est un « k » qui vient du fond de la gorge.", forme: "Une boucle plus ronde, avec deux points au-dessus.", h: ["قَ", "قِ", "قُ"], hl: ["qa", "qi", "qou"] },
        { l: "ك", nom: "Kaf", son: "Kaf se lit « k », comme dans « kangourou ».", forme: "Une forme couchée, avec un petit signe dedans.", h: ["كَ", "كِ", "كُ"], hl: ["ka", "ki", "kou"] },
        { l: "ل", nom: "Lam", son: "Lam se lit « l », comme dans « lune ».", forme: "Un grand crochet, comme un hameçon.", h: ["لَ", "لِ", "لُ"], hl: ["la", "li", "lou"] }
      ],
      prophete: [
        { titre: "Récite, et monte !", d: "etoile1", ref: "at-Tirmidhi 2914 (hasan sahih)",
          texte: "Le Prophète, " + PSL + ", a dit : on dira à celui qui a appris le Coran : « Récite, et monte ! Récite comme tu récitais dans le monde : ta place sera au dernier verset que tu réciteras. »" }
      ],
      compagnons: [
        { titre: "Allah t'a dit mon nom ?", d: "coeur", ref: "al-Bukhari 4960",
          texte: "Le Prophète a dit à Ubayy ibn Ka'b : « Allah m'a ordonné de te réciter le Coran. » Ubayy a demandé : « Allah t'a dit mon nom ? » Le Prophète a répondu : « Oui, Allah m'a dit ton nom. » Alors Ubayy s'est mis à pleurer, tellement il était ému." }
      ],
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne lettre.",
        items: [{ l: "ف", p: "Trouve la lettre Fa !" }, { l: "ق", p: "Trouve la lettre Qaf !" }, { l: "ك", p: "Trouve la lettre Kaf !" }, { l: "ل", p: "Trouve la lettre Lam !" }],
        aussi: ["ع", "غ"],
        bravo: "Bravo ! Fa, Qaf, Kaf et Lam : encore un groupe de fini !", rate: RATE_LETTRE },
      quiz: [
        { q: "Combien de points a Qaf ?", c: ["2", "1", "3"], r: 0, e: "Qaf a deux points au-dessus ; Fa n'en a qu'un." },
        { q: "Quelle lettre ressemble à un hameçon ?", c: ["Lam", "Kaf", "Fa"], r: 0, e: "Lam ressemble à un grand crochet." },
        { q: "Pourquoi Ubayy a-t-il pleuré ?", c: ["Allah avait dit son nom au Prophète", "Il était tombé", "Il avait faim"], r: 0, e: "Il était ému qu'Allah ait dit son nom." }
      ],
      applique: "Chaque verset que j'apprends me fait monter plus haut.",
      defi: "Cherche la lettre Lam dans le mot « Allah », sur la première page du Coran, et montre-la à tes parents !",
      parent: ["Qaf (ق) et Kaf (ك) sont deux « k » différents : Qaf se prononce plus au fond de la gorge.", "Défi : dans الله, il y a deux Lam (le second avec une shadda)."]
    },
    {
      id: "t56", titre: "Mim, Noun, Ha, Waw, Ya", court: "م ن ه و ي", decor: "l-ن", icone: "l-ن",
      but: "Voici les dernières lettres de l'alphabet ! Après elles, tu les connaîtras toutes.",
      coran: [
        { v: "68:1", d: "l-ن", simple: "Noun : cette sourate commence par la lettre Noun ! Puis Allah parle de la plume, et de ce qu'on écrit avec elle." },
        { v: "96:4", d: "livre", simple: "Allah a appris aux hommes à écrire avec la plume. Toi aussi, tu apprends à lire et à écrire !" }
      ],
      lettres: [
        { l: "م", nom: "Mim", son: "Mim se lit « m », comme dans « maman ».", forme: "Une petite boucle, avec une queue.", h: ["مَ", "مِ", "مُ"], hl: ["ma", "mi", "mou"] },
        { l: "ن", nom: "Noun", son: "Noun se lit « n », comme dans « nez ».", forme: "Une petite coupe, avec un point au-dessus.", h: ["نَ", "نِ", "نُ"], hl: ["na", "ni", "nou"] },
        { l: "ه", nom: "Ha", son: "Ce Ha est un « h » léger, un petit souffle, comme quand on rit : ha ha !", forme: "Une petite boucle ronde.", h: ["هَ", "هِ", "هُ"], hl: ["ha", "hi", "hou"] },
        { l: "و", nom: "Waw", son: "Waw se lit « w », comme au début de « ouistiti ».", forme: "Une petite tête, avec une queue qui descend.", h: ["وَ", "وِ", "وُ"], hl: ["wa", "wi", "wou"] },
        { l: "ي", nom: "Ya", son: "Ya se lit « y », comme dans « yaourt ».", forme: "Une forme qui ondule, avec deux points en dessous.", h: ["يَ", "يِ", "يُ"], hl: ["ya", "yi", "you"] }
      ],
      prophete: [
        { titre: "Une belle voix pour le Coran", d: "lanternes", ref: "al-Bukhari 5023",
          texte: "Le Prophète, " + PSL + ", a dit : Allah n'écoute rien comme Il écoute un prophète qui récite le Coran d'une belle voix." }
      ],
      compagnons: [
        { titre: "Ibn Abbas, à dix ans", d: "etoile1", ref: "al-Bukhari 5035",
          texte: "Abdullah ibn Abbas a dit : quand le Prophète est mort, j'avais dix ans, et j'avais déjà appris toutes les sourates courtes de la fin du Coran. Un enfant comme toi, qui aimait apprendre !" }
      ],
      portrait: { nom: "Abdullah ibn Abbas", d: "etoile1", ref: "al-Bukhari 5035",
        texte: "Ibn Abbas était le cousin du Prophète. Tout petit déjà, il apprenait le Coran par cœur. Plus tard, il est devenu un grand savant, qui expliquait le Coran aux autres." },
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne lettre.",
        items: [{ l: "م", p: "Trouve la lettre Mim !" }, { l: "ن", p: "Trouve la lettre Noun !" }, { l: "ه", p: "Trouve la lettre Ha, la petite boucle ronde !" }, { l: "و", p: "Trouve la lettre Waw !" }, { l: "ي", p: "Trouve la lettre Ya !" }],
        aussi: ["ب", "ف", "ق"],
        bravo: "Bravo ! Tu connais maintenant toutes les lettres de l'alphabet arabe !", rate: RATE_LETTRE },
      quiz: [
        { q: "Quelle lettre a deux points en dessous ?", c: ["Ya", "Noun", "Waw"], r: 0, e: "Ya a deux points en dessous." },
        { q: "Quelle lettre est au début de la sourate Al-Qalam ?", c: ["Noun", "Mim", "Ya"], r: 0, e: "La sourate Al-Qalam commence par Noun." },
        { q: "Quel âge avait Ibn Abbas quand il connaissait déjà les sourates courtes ?", c: ["10 ans", "40 ans", "2 ans"], r: 0, e: "Il avait dix ans." }
      ],
      applique: "Maintenant que je connais toutes les lettres, je les cherche dans mon livre de Coran.",
      defi: "Récite tout l'alphabet arabe à tes parents, dans l'ordre que tu as appris.",
      parent: ["Le programme Diyanet groupe aussi م ن ه و ي ensemble. Les formes attachées des lettres (début, milieu, fin de mot) ne sont pas encore présentées : c'est l'étape suivante."]
    },
    {
      id: "t57", titre: "Lettres longues, sukun, shadda", court: "Les signes", decor: "l-بّ", icone: "l-بّ",
      but: "Avec quelques signes en plus, tu pourras lire de vrais mots du Coran : les lettres longues, le sukun, la shadda et le tanwin.",
      coran: [
        { v: "73:4", d: "livre", simple: "Allah demande de réciter le Coran lentement et clairement : on prend son temps pour bien dire chaque lettre." },
        { v: "12:2", d: "livre", simple: "Allah a fait descendre le Coran en arabe, pour qu'on le comprenne. C'est pour ça qu'on apprend les lettres arabes !" }
      ],
      lettres: [
        { l: "بَا", nom: "Les lettres longues", son: "Avec Alif, Waw ou Ya après la voyelle, on tient le son plus longtemps.", forme: "On compte deux temps : bâ-â.", h: ["بَا", "بِي", "بُو"], hl: ["bâ", "bî", "boû"] },
        { l: "بْ", nom: "Le sukun", son: "Un petit rond au-dessus : la lettre n'a pas de voyelle. Elle s'attache à la lettre d'avant.", forme: "Par exemple, dans Al-Ikhlas, on lit « qoul » (قُلْ).", h: ["اَبْ", "اِبْ", "اُبْ"], hl: ["ab", "ib", "oub"] },
        { l: "بّ", nom: "La shadda", son: "Un petit signe comme un « w » au-dessus : la lettre est doublée, on la dit deux fois.", forme: "Par exemple, dans Al-Falaq, on lit « rabbi » (رَبِّ).", h: ["رَبِّ", "ثُمَّ"], hl: ["rabbi", "thoumma"] },
        { l: "بٌ", nom: "Le tanwin", son: "La voyelle est écrite deux fois : on ajoute un « n » à la fin.", forme: "Par exemple, dans Al-Ikhlas, on lit « ahadoun » (أَحَدٌ).", h: ["بًا", "بٍ", "بٌ"], hl: ["ban", "bin", "boun"] }
      ],
      prophete: [
        { titre: "Il allongeait les sons", d: "livre", ref: "al-Bukhari 5046",
          texte: "On a demandé à Anas comment le Prophète, " + PSL + ", récitait. Il a dit : il allongeait certains sons. Puis il a récité « Bismillahi r-Rahmani r-Rahim », en allongeant « Allah », « ar-Rahman » et « ar-Rahim »." }
      ],
      compagnons: [
        { titre: "Récite-moi le Coran", d: "lanternes", ref: "al-Bukhari 5050",
          texte: "Le Prophète a dit à Ibn Mas'ud : « Récite-moi le Coran. » Ibn Mas'ud a demandé : « Te le réciter, alors que c'est à toi qu'il a été révélé ? » « Oui. » Ibn Mas'ud a récité la sourate An-Nisa. Quand il a levé les yeux, il a vu que les yeux du Prophète étaient pleins de larmes." }
      ],
      jeu: { type: "trouve", q: "Écoute bien, et trouve la bonne écriture.",
        items: [{ l: "بَا", p: "Trouve « bâ », avec le son long !" }, { l: "اَبْ", p: "Trouve « ab », avec le sukun !" }, { l: "رَبِّ", p: "Trouve « rabbi », avec la shadda !" }, { l: "بٌ", p: "Trouve « boun », avec le tanwin !" }],
        aussi: ["بَ", "بُ"],
        bravo: "Bravo ! Tu connais toutes les lettres et tous les signes. Tu es prêt pour lire le Coran avec un maître !", rate: "Pas celle-ci. Regarde bien les petits signes, puis essaie encore." },
      quiz: [
        { q: "Le petit rond au-dessus d'une lettre, c'est…", c: ["le sukun : pas de voyelle", "la fatha", "un point"], r: 0, e: "C'est le sukun : la lettre n'a pas de voyelle." },
        { q: "Avec la shadda, la lettre est…", c: ["doublée", "effacée", "chantée"], r: 0, e: "Avec la shadda, on dit la lettre deux fois." },
        { q: "Comment le Prophète récitait-il Bismillah ?", c: ["En allongeant certains sons", "Très vite", "En chuchotant"], r: 0, e: "Il allongeait certains sons, comme le dit Anas." }
      ],
      applique: "Je lis lentement, en respectant chaque signe.",
      defi: "Avec tes parents, cherche une shadda dans « Bismillah », sur la première page du Coran.",
      parent: ["Programme Diyanet : lettres de prolongation (med), sukun (cezm), shadda (şedde) et tanwin (tenvin) viennent après l'alphabet. Les exemples de mots sont tirés des sourates déjà apprises (Al-Ikhlas, Al-Falaq).", "Après ce monde, l'étape suivante est la lecture avec un enseignant (formes attachées, règles de tajwid)."]
    }
  ]
});

/* Monde 6 - Sur les pas du Prophète : suivre son exemple et transmettre.
   Même format que data/monde1.js. Hadiths racontés avec des mots simples à partir du texte vérifié
   (sunnah.com / hadith-api) ; versets : clés de CORAN (data/versets.js).
   Aucun prophète, ange ou compagnon n'est dessiné : seulement des paysages et des objets. */
MONDES.push({
  id: "m6", titre: "Sur les pas du Prophète", sous: "Suivre son exemple et transmettre", couleur: "#1d8a86",
  themes: [
    {
      id: "t31", titre: "L'orphelin protégé", court: "L'orphelin", decor: "moutons", icone: "i-mouton",
      but: "Le Prophète a perdu ses parents quand il était petit. Allah a pris soin de lui, et il nous a appris à prendre soin des autres.",
      coran: [
        { v: "93:1", d: "ciel1", simple: "Allah jure par la lumière du matin…" },
        { v: "93:2", d: "nuit4", simple: "…et par la nuit calme." },
        { v: "93:3", d: "coeur", simple: "Allah dit au Prophète : ton Seigneur ne t'a pas abandonné, et Il ne t'a pas délaissé." },
        { v: "93:6", d: "maison", simple: "Il t'a trouvé orphelin, sans papa ni maman, et Il t'a donné une famille pour t'accueillir." },
        { v: "93:9", d: "coeur", simple: "Alors l'orphelin, on ne lui fait jamais de mal." },
        { v: "93:10", d: "lanternes", simple: "Celui qui demande de l'aide, on ne le repousse pas." },
        { v: "93:11", d: "soleil", simple: "Et les cadeaux d'Allah, on en parle pour Le remercier." }
      ],
      prophete: [
        { titre: "Il gardait les moutons", d: "moutons", ref: "al-Bukhari 2262",
          texte: "Le Prophète, " + PSL + ", a dit : Allah n'a envoyé aucun prophète sans qu'il ait gardé des moutons. Les compagnons ont demandé : « Et toi ? » Il a répondu : « Oui, je gardais les moutons des gens de La Mecque. »" },
        { titre: "Comme deux doigts", d: "maison", ref: "al-Bukhari 6005",
          texte: "Le Prophète a dit : « Moi et celui qui prend soin d'un orphelin, nous serons au Paradis comme ceci. » Et il a montré deux doigts serrés l'un contre l'autre : l'index et le majeur." }
      ],
      compagnons: [
        { titre: "Le salut pour Khadija", d: "lanternes", ref: "al-Bukhari 3820",
          texte: "Khadija, l'épouse du Prophète, prenait soin de lui. Un jour, elle lui apportait un plat à manger. L'ange Gabriel a dit au Prophète : « Transmets-lui le salut de son Seigneur, et le mien. Et annonce-lui une maison au Paradis, où il n'y a ni bruit ni fatigue. »" }
      ],
      portrait: { nom: "Khadija", d: "lanternes", ref: "al-Bukhari 3820",
        texte: "Khadija était la première épouse du Prophète. Elle prenait soin de lui, et Allah lui a envoyé Son salut, avec la promesse d'une maison au Paradis." },
      jeu: { type: "histoire", vue: "moutons", q: "Ramène les moutons : choisis le geste qui prend soin des autres.", oui: "Oui ! Un mouton rentre au bercail.",
        items: [
          { s: "Un enfant de ta classe est tout seul à la récréation.", c: ["Je l'invite à jouer avec nous.", "Je fais comme si je ne le voyais pas."], r: 0 },
          { s: "Un enfant n'a pas de goûter.", c: ["Je mange le mien devant lui.", "Je partage mon goûter avec lui."], r: 1 },
          { s: "Quelqu'un te demande de l'aide.", c: ["Je l'aide, ou je cherche un adulte.", "Je lui dis : va-t'en !"], r: 0 },
          { s: "Un nouveau arrive dans ton école.", c: ["Je lui montre où sont les choses.", "Je me moque de lui."], r: 0 }
        ],
        bravo: "Bravo ! Tous les moutons sont rentrés. Tu sais prendre soin des autres.", rate: "Ce geste ne prend pas soin de lui. Essaie encore." },
      quiz: [
        { q: "Quand il était jeune, le Prophète gardait…", c: ["des moutons", "des voitures", "des lions"], r: 0, e: "Il gardait les moutons des gens de La Mecque." },
        { q: "Celui qui prend soin d'un orphelin sera…", c: ["proche du Prophète au Paradis", "puni", "seul"], r: 0, e: "Il sera proche du Prophète au Paradis, comme deux doigts." },
        { q: "Celui qui demande de l'aide, on…", c: ["ne le repousse pas", "le chasse", "se moque de lui"], r: 0, e: "On ne repousse pas celui qui demande." }
      ],
      applique: "Je fais attention aux enfants qui sont seuls.",
      defi: "Aide quelqu'un qui est seul : invite-le à jouer, ou dis-lui un mot gentil.",
      parent: ["La sourate 93 est présentée par extraits (versets 1-3, 6, 9-11). Les versets 4, 5, 7 et 8 sont dans le texte complet.", "al-Bukhari 3820 : Gabriel est seulement nommé, jamais dessiné."]
    },
    {
      id: "t32", titre: "La première révélation", court: "Lis !", decor: "grotte", icone: "livre",
      but: "Le Prophète aimait prier seul dans une grotte, sur une montagne. C'est là qu'il a reçu les premiers versets du Coran.",
      coran: [
        { v: "96:1", d: "grotte", simple: "Le premier mot du Coran : « Lis ! Au nom de ton Seigneur, qui a créé. »" },
        { v: "74:1", d: "nuit4", simple: "Plus tard, Allah appelle le Prophète, qui s'était couvert d'un manteau…" },
        { v: "74:2", d: "ciel0", simple: "…« Lève-toi, et avertis les gens. »" },
        { v: "74:3", d: "etoile1", simple: "« Et ton Seigneur, dis qu'Il est le plus grand. »" }
      ],
      prophete: [
        { titre: "La grotte de Hira", d: "grotte", ref: "al-Bukhari 3",
          texte: "Avant d'être prophète, Muhammad, " + PSL + ", aimait aller seul dans la grotte de Hira, sur une montagne près de La Mecque, pour adorer Allah pendant plusieurs nuits. Un jour, l'ange est venu et lui a dit : « Lis ! » Il a reçu les premiers versets de la sourate Al-Alaq. Puis il est rentré chez lui, le cœur tremblant, et il a dit : « Couvrez-moi ! »" }
      ],
      compagnons: [
        { titre: "Khadija le rassure", d: "maison", ref: "al-Bukhari 3",
          texte: "Khadija l'a couvert et l'a rassuré. Elle lui a dit : « Non, par Allah, Allah ne t'abandonnera jamais ! Tu es bon avec ta famille, tu aides les faibles, tu donnes à ceux qui n'ont rien, tu reçois bien tes invités, et tu aides les gens dans le malheur. »" }
      ],
      portrait: { nom: "Khadija", d: "lanternes", ref: "al-Bukhari 3",
        texte: "Khadija était l'épouse du Prophète. Quand il avait peur, elle l'a rassuré avec des mots doux, en lui rappelant tout le bien qu'il faisait." },
      jeu: { type: "ordre", q: "Remets l'histoire dans l'ordre.",
        items: [{ d: "grotte", t: "Il prie seul dans la grotte" }, { d: "lumiere", t: "Il reçoit : « Lis ! »" }, { d: "maison", t: "Il rentre chez Khadija" }, { d: "coeur", t: "Khadija le rassure" }],
        bravo: "Bravo ! La grotte, « Lis ! », le retour à la maison, et Khadija qui le rassure." },
      quiz: [
        { q: "Quel est le premier mot du Coran reçu par le Prophète ?", c: ["Lis !", "Dors !", "Cours !"], r: 0, e: "Le premier mot est : Lis !" },
        { q: "Comment s'appelle la grotte ?", c: ["Hira", "Paris", "Uhud"], r: 0, e: "C'est la grotte de Hira." },
        { q: "Qui a rassuré le Prophète ?", c: ["Khadija", "Personne", "Un roi"], r: 0, e: "Khadija l'a rassuré." }
      ],
      applique: "Quand quelqu'un a peur, je le rassure avec des mots doux.",
      defi: "Rassure quelqu'un aujourd'hui, en lui rappelant une belle chose qu'il fait.",
      parent: ["al-Bukhari 3 : le récit est raconté doucement. Le passage où l'ange serre le Prophète n'est pas raconté, ni la visite à Waraqa ibn Nawfal.", "Les versets 96:2-5 sont au monde 1 (thème « Lis ! »)."]
    },
    {
      id: "t33", titre: "L'hégire et la confiance", court: "L'hégire", decor: "pas", icone: "i-pas",
      but: "À La Mecque, on voulait faire du mal au Prophète. Avec son ami Abu Bakr, il est parti pour Médine, en faisant confiance à Allah.",
      coran: [
        { v: "9:40", d: "grotte", simple: "Dans la grotte, le Prophète dit à son ami Abu Bakr : « Ne sois pas triste, Allah est avec nous. » Et Allah leur envoie le calme." }
      ],
      prophete: [
        { titre: "Deux, et Allah est le troisième", d: "grotte", ref: "al-Bukhari 3653",
          texte: "Abu Bakr raconte : j'étais avec le Prophète, " + PSL + ", dans la grotte. Je voyais les pieds des gens qui nous cherchaient. J'ai dit : « S'ils regardent en bas, ils vont nous voir ! » Le Prophète a répondu : « Que penses-tu de deux personnes, dont Allah est le troisième ? »" }
      ],
      compagnons: [
        { titre: "La ceinture d'Asma", d: "desert", ref: "al-Bukhari 2979",
          texte: "Asma, la fille d'Abu Bakr, a préparé à manger et à boire pour le voyage. Mais elle n'avait rien pour attacher le sac. Alors elle a coupé sa ceinture en deux : une moitié pour le sac, l'autre pour l'outre d'eau. Depuis, on l'appelle « celle aux deux ceintures »." }
      ],
      portrait: { nom: "Asma bint Abi Bakr", d: "desert", ref: "al-Bukhari 2979 et 3905",
        texte: "Asma était la fille d'Abu Bakr. Elle était pleine d'idées. Pendant l'hégire, elle a aidé en préparant les provisions, et elle a trouvé une solution avec sa ceinture." },
      jeu: { type: "caravane", q: "Suis la route jusqu'à Médine : touche l'oasis suivante sur le chemin.", fin: "i-maison",
        depart: [90, 420], points: [[300, 160], [480, 380], [700, 120], [860, 400], [1060, 200], [1240, 420], [1380, 160]], route: [1, 2, 4, 6],
        bravo: "Bravo ! Le voyage est fini : bienvenue à Médine !", rate: "Ce n'est pas sur le chemin. Suis les pointillés." },
      quiz: [
        { q: "Qu'a dit le Prophète dans la grotte ?", c: ["Ne sois pas triste, Allah est avec nous", "Courons vite", "J'ai peur"], r: 0, e: "Il a dit : Ne sois pas triste, Allah est avec nous." },
        { q: "Qu'a fait Asma avec sa ceinture ?", c: ["Elle l'a coupée pour attacher les provisions", "Elle l'a perdue", "Elle l'a vendue"], r: 0, e: "Elle l'a coupée en deux pour attacher le sac et l'outre." },
        { q: "Vers quelle ville le Prophète est-il parti ?", c: ["Médine", "Paris", "Le Caire"], r: 0, e: "Il est parti pour Médine." }
      ],
      applique: "Quand j'ai peur, je me rappelle qu'Allah est avec moi.",
      defi: "Prépare avec tes parents un repas à emporter, comme Asma pour le voyage.",
      parent: ["Le verset 9:40 est long : il s'affiche en plus petit. Les anges qu'il mentionne ne sont pas montrés.", "al-Bukhari 3905 (long récit de l'hégire) a seulement servi à vérifier le portrait d'Asma."]
    },
    {
      id: "t34", titre: "Pardonner", court: "Pardonner", decor: "arcenciel", icone: "i-coeur",
      but: "Pardonner, c'est difficile, mais c'est très beau. Le prophète Yusuf et notre Prophète Muhammad ont pardonné à ceux qui leur avaient fait du mal.",
      coran: [
        { v: "12:90", d: "maison", simple: "Les frères de Yusuf l'avaient jeté dans un puits. Des années plus tard, ils le retrouvent, et ils le reconnaissent : « C'est toi, Yusuf ! »" },
        { v: "12:91", d: "coeur", simple: "Ils ont honte et disent : « Nous avons mal agi. »" },
        { v: "12:92", d: "arcenciel", simple: "Yusuf leur répond : « Aujourd'hui, pas de reproches. Qu'Allah vous pardonne. »" },
        { v: "41:34", d: "pont", simple: "Le bien et le mal, ce n'est pas pareil. Réponds au mal par quelque chose de bien, et celui qui était fâché contre toi deviendra un ami." }
      ],
      prophete: [
        { titre: "À Ta'if", d: "desert", ref: "al-Bukhari 3231",
          texte: "Le Prophète, " + PSL + ", est allé appeler les gens à Allah, et ils l'ont très mal reçu. Il est reparti très triste. L'ange des montagnes est venu lui proposer de les punir. Mais le Prophète a dit : « Non. J'espère qu'Allah fera naître de leurs enfants des gens qui adoreront Allah seul. »" },
        { titre: "Le sourire au bédouin", d: "desert", ref: "al-Bukhari 3149",
          texte: "Anas raconte : un homme du désert a tiré très fort sur le manteau du Prophète, au point de laisser une marque sur son épaule, et lui a demandé de l'argent. Le Prophète s'est tourné vers lui, a souri, et a demandé qu'on lui donne quelque chose." }
      ],
      compagnons: [
        { titre: "Umar s'arrête", d: "livre", ref: "al-Bukhari 4642",
          texte: "Un homme est venu dire des choses injustes à Umar, qui était le chef des croyants. Umar s'est mis très en colère. Alors un savant lui a rappelé un verset : « Pardonne, ordonne le bien, et éloigne-toi des ignorants. » Umar s'est arrêté tout de suite : il obéissait toujours au Livre d'Allah." }
      ],
      portrait: { nom: "Yusuf (récit du Coran)", d: "arcenciel", ref: "Coran 12:90-92",
        texte: "Yusuf est un prophète dont le Coran raconte toute l'histoire. Ses frères lui avaient fait beaucoup de mal. Quand il est devenu puissant, il aurait pu se venger. Mais il leur a pardonné." },
      jeu: { type: "histoire", q: "Allume les lampes : choisis comment répondre.", oui: "Oui ! C'est une belle réponse.",
        items: [
          { s: "Ton frère a cassé ton jouet sans faire exprès.", c: ["Ce n'est pas grave, je te pardonne.", "Je casse le sien !"], r: 0 },
          { s: "Un camarade s'est moqué de toi, puis il s'excuse.", c: ["Jamais je ne te pardonnerai !", "D'accord, on oublie."], r: 1 },
          { s: "Quelqu'un te bouscule.", c: ["Je reste calme et je parle gentiment.", "Je le bouscule plus fort."], r: 0 },
          { s: "Ta sœur a pris ton crayon.", c: ["Je lui demande calmement de me le rendre.", "Je crie et je tape."], r: 0 }
        ],
        bravo: "Bravo ! Tu sais répondre au mal par le bien.", rate: "Cette réponse ne fait pas la paix. Essaie encore." },
      quiz: [
        { q: "Qu'a dit Yusuf à ses frères ?", c: ["Pas de reproches, qu'Allah vous pardonne", "Je vais me venger", "Partez !"], r: 0, e: "Il a dit : Aujourd'hui, pas de reproches." },
        { q: "À Ta'if, le Prophète a espéré que leurs enfants…", c: ["adorent Allah", "soient punis", "partent"], r: 0, e: "Il a espéré que leurs enfants adorent Allah." },
        { q: "On répond au mal par…", c: ["le bien", "le mal", "les cris"], r: 0, e: "On répond au mal par le bien." }
      ],
      applique: "Quand on me fait du mal, je réponds par le bien.",
      defi: "Pardonne une dispute aujourd'hui, et dis à l'autre un mot gentil.",
      parent: ["al-Bukhari 3661 (Abu Bakr et Umar), prévu dans le dossier, est déjà au monde 4 (thème « Se réconcilier »). Remplacé ici par al-Bukhari 4642 (Umar et le verset 7:199).", "al-Bukhari 3231 : l'ange des montagnes proposait d'écraser la ville entre deux montagnes ; c'est dit « les punir » pour les enfants.", "Yusuf n'est pas dessiné : seulement des paysages."]
    },
    {
      id: "t35", titre: "Le meilleur modèle", court: "Le modèle", decor: "pas", icone: "etoile",
      but: "Le Prophète est le meilleur exemple. En faisant comme lui, on devient meilleur chaque jour.",
      coran: [
        { v: "33:21", d: "pas", simple: "Allah nous dit : vous avez dans le Messager d'Allah un très bel exemple à suivre." },
        { v: "21:107", d: "soleil", simple: "Allah a envoyé le Prophète comme une miséricorde pour tous les mondes : une bonté pour tout le monde." }
      ],
      prophete: [
        { titre: "Jamais « Ouf ! »", d: "coeur", ref: "al-Bukhari 6038",
          texte: "Anas raconte : j'ai servi le Prophète, " + PSL + ", pendant dix ans. Il ne m'a jamais dit « Ouf ! ». Et il ne m'a jamais dit : « Pourquoi as-tu fait ça ? » ou « Pourquoi tu ne l'as pas fait ? »" },
        { titre: "Au service de sa famille", d: "maison", ref: "al-Bukhari 676",
          texte: "On a demandé à Aïcha : « Que faisait le Prophète à la maison ? » Elle a répondu : « Il aidait sa famille. Et quand c'était l'heure de la prière, il sortait pour prier. »" }
      ],
      compagnons: [
        { titre: "La meilleure guidance", d: "livre", ref: "al-Bukhari 6098",
          texte: "Abdullah ibn Mas'ud disait : « La plus belle parole, c'est le Livre d'Allah. Et la meilleure façon de vivre, c'est celle de Muhammad. »" }
      ],
      portrait: { nom: "Abdullah ibn Mas'ud", d: "livre", ref: "al-Bukhari 6098 et 70",
        texte: "Abdullah ibn Mas'ud était un compagnon du Prophète. Il enseignait aux gens, une fois par semaine pour ne pas les lasser. Et il disait que la meilleure façon de vivre est celle de Muhammad." },
      jeu: { type: "paires", q: "Relie chaque situation à l'exemple du Prophète.",
        items: [{ g: "Maman a besoin d'aide", d: "maison", t: "Il aidait sa famille" }, { g: "Mon petit frère fait une bêtise", d: "coeur", t: "Il ne disait pas « Ouf ! »" }, { g: "C'est l'heure de manger", d: "table", t: "Il disait Bismillah" }, { g: "Quelqu'un m'a fait du mal", d: "arcenciel", t: "Il pardonnait" }],
        bravo: "Bravo ! Tu sais suivre l'exemple du Prophète." },
      quiz: [
        { q: "Combien de temps Anas a-t-il servi le Prophète ?", c: ["Dix ans", "Un jour", "Cent ans"], r: 0, e: "Anas l'a servi pendant dix ans." },
        { q: "Que faisait le Prophète à la maison ?", c: ["Il aidait sa famille", "Il ne faisait rien", "Il se fâchait"], r: 0, e: "Il aidait sa famille." },
        { q: "Le Prophète a été envoyé comme…", c: ["une miséricorde", "une punition", "un roi"], r: 0, e: "Il a été envoyé comme une miséricorde pour tous les mondes." }
      ],
      applique: "Je fais comme le Prophète : j'aide à la maison, sans râler.",
      defi: "Aide à la maison aujourd'hui, comme le Prophète aidait sa famille.",
      parent: ["al-Bukhari 6098 : « la meilleure guidance » est expliquée par « la meilleure façon de vivre »."]
    },
    {
      id: "t36", titre: "À mon tour de transmettre", court: "Transmettre", decor: "lanternes", icone: "i-lanterne",
      but: "Le Coran et la Sunna sont arrivés jusqu'à nous de génération en génération, comme une lumière qui passe de lanterne en lanterne. Maintenant, c'est ton tour !",
      coran: [
        { v: "9:122", d: "livre", simple: "Allah nous dit : que quelques personnes partent apprendre la religion, puis reviennent l'enseigner à leur famille et à leur peuple." }
      ],
      prophete: [
        { titre: "Même un verset", d: "lanternes", ref: "al-Bukhari 3461",
          texte: "Le Prophète, " + PSL + ", a dit : « Transmettez de ma part, même un seul verset. »" },
        { titre: "Les meilleures générations", d: "jardin", ref: "al-Bukhari 2652",
          texte: "Le Prophète a dit : les meilleurs des gens sont ceux de ma génération, puis ceux qui viennent après eux, puis ceux qui viennent après eux." }
      ],
      compagnons: [
        { titre: "Zayd rassemble le Coran", d: "livre", ref: "al-Bukhari 4986",
          texte: "Après le Prophète, beaucoup de personnes qui connaissaient le Coran par cœur étaient mortes dans une bataille. Abu Bakr a demandé à Zayd ibn Thabit de rassembler tout le Coran. Zayd a dit : « Si on m'avait demandé de déplacer une montagne, ça aurait été moins lourd ! » Il a cherché chaque verset, écrit sur des feuilles de palmier, sur des pierres, et dans le cœur des gens, avec un très grand soin." }
      ],
      generations: [
        { titre: "Regarde de qui tu apprends", d: "livre", ref: "Muslim, introduction 26",
          texte: "Muhammad ibn Sirin, un grand savant de la génération après les compagnons, disait : « Cette science, c'est la religion. Alors regardez bien de qui vous prenez votre religion. »" },
        { titre: "La chaîne des transmetteurs", d: "lanternes", ref: "Muslim, introduction 32",
          texte: "Abdullah ibn al-Mubarak, un savant venu ensuite, disait : « La chaîne de ceux qui transmettent fait partie de la religion. Sans elle, n'importe qui dirait n'importe quoi. » C'est pour ça qu'on vérifie qui a raconté chaque hadith." }
      ],
      portrait: { nom: "Muhammad ibn Sirin", d: "livre", ref: "Muslim, introduction 26 et 27",
        texte: "Muhammad ibn Sirin a vécu après les compagnons. Il faisait très attention à prendre la religion seulement auprès de personnes sérieuses et honnêtes." },
      jeu: { type: "ordre", q: "Reconstitue la chaîne : de qui à qui la lumière est-elle passée ?",
        items: [{ i: "i-lanterne", t: "Le Prophète" }, { i: "etoile", t: "Les compagnons" }, { i: "i-arbre", t: "La génération suivante" }, { i: "i-fleur", t: "La troisième génération" }, { i: "livre", t: "Les savants, jusqu'à nos parents" }, { i: "i-coeur", t: "Et maintenant : moi !" }],
        bravo: "Bravo ! La lumière est arrivée jusqu'à toi. À ton tour de la transmettre !" },
      quiz: [
        { q: "Le Prophète a dit : transmettez de ma part, même…", c: ["un seul verset", "rien", "cent livres"], r: 0, e: "Transmettez, même un seul verset." },
        { q: "Qui a rassemblé le Coran à la demande d'Abu Bakr ?", c: ["Zayd ibn Thabit", "Personne", "Un roi"], r: 0, e: "C'est Zayd ibn Thabit." },
        { q: "Ibn Sirin disait : regarde bien…", c: ["de qui tu prends ta religion", "la télévision", "tes chaussures"], r: 0, e: "Regarde bien de qui tu prends ta religion." }
      ],
      applique: "J'enseigne à ma famille une chose que j'ai apprise dans le jardin de la foi.",
      defi: "Grande soirée quiz en famille : pose à tes parents les questions que tu as apprises !",
      parent: ["Muslim, introduction 26 et 32 : numérotation de sunnah.com.", "Hafsa bint Sirin, prévue dans le dossier pour le portrait, est retirée : aucune source vérifiée n'a été trouvée.", "al-Bukhari 4986 : la bataille de Yamama est seulement évoquée."]
    }
  ]
});

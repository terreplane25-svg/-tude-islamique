"""Voix préenregistrées.
  python -I outils/voix_liste.py <projet> phrases <journal.jsonl>  : extrait la dernière liste de phrases envoyée par la page (toutesLesPhrases) vers outils/phrases.txt
  python -I outils/voix_liste.py <projet> js                       : écrit data/voix.js avec les fichiers voix/*.mp3 présents
"""
import glob, json, os, sys

root, mode = sys.argv[1], sys.argv[2]
if mode == "phrases":
    last = None
    for line in open(sys.argv[3], encoding="utf-8"):
        try:
            d = json.loads(json.loads(line)["d"])
        except ValueError:
            continue
        if d.get("type") == "phrases":
            last = d["data"]
    open(os.path.join(root, "outils", "phrases.txt"), "w", encoding="utf-8", newline="\n").write(last + "\n")
    print(len(last.splitlines()), "phrases")
else:
    keys = sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(root, "voix", "*.mp3")))
    js = "/* Liste des phrases préenregistrées (généré par outils/voix_liste.py) */\nvar VOIX = {" + ",".join('"%s":1' % k for k in keys) + "};\n"
    open(os.path.join(root, "data", "voix.js"), "w", encoding="utf-8", newline="\n").write(js)
    print(len(keys), "voix")

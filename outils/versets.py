"""Récupère le texte arabe et la traduction Hamidullah des versets utilisés, depuis l'API de QuranEnc.com.
Écrit data/versets.js (ne jamais modifier ce fichier à la main : relancer ce script).
Usage : python -I outils/versets.py <dossier du projet>
"""
import json, sys, urllib.request
sys.stdout.reconfigure(encoding="utf-8")

ROOT = sys.argv[1]
TRAD = "french_hameedullah"
# (sourate, premier verset, dernier verset)
VOULUS = [(1, 1, 7), (112, 1, 4), (31, 16, 16), (14, 7, 7), (55, 1, 9), (96, 1, 5), (2, 2, 2), (39, 53, 53),
          (98, 5, 5), (3, 18, 18), (5, 6, 6), (4, 103, 103), (2, 183, 185), (2, 261, 261), (22, 27, 27),
          (22, 77, 77), (23, 1, 2), (9, 119, 119), (3, 134, 134), (2, 153, 153), (49, 11, 11), (17, 53, 53), (68, 4, 4),
          (17, 23, 24), (31, 14, 14), (49, 10, 10), (4, 36, 36), (4, 86, 86), (59, 9, 9),
          (7, 31, 31), (78, 9, 9), (13, 28, 28), (6, 38, 38), (20, 114, 114), (103, 1, 3), (28, 77, 77),
          (93, 1, 11), (74, 1, 5), (9, 40, 40), (12, 90, 92), (41, 34, 34), (33, 21, 21), (21, 107, 107), (9, 122, 122),
          (20, 14, 14), (2, 238, 238), (29, 45, 45), (56, 96, 96), (87, 1, 1), (2, 201, 201), (14, 41, 41), (11, 114, 114), (17, 79, 79), (108, 1, 3), (16, 98, 98), (113, 1, 5), (114, 1, 6), (2, 1, 1), (40, 1, 1), (10, 1, 1), (38, 1, 1), (20, 1, 1), (50, 1, 1), (68, 1, 1), (54, 17, 17), (12, 2, 2), (73, 4, 4), (2, 285, 285), (59, 22, 24), (16, 36, 36), (33, 40, 40), (3, 3, 3), (4, 163, 163), (87, 18, 19), (82, 10, 12), (99, 7, 8), (32, 17, 17), (54, 49, 49), (9, 51, 51),
          (2, 31, 31), (7, 23, 23), (11, 41, 41), (11, 44, 44), (23, 29, 29), (37, 79, 79), (2, 127, 127), (2, 131, 131), (12, 4, 4), (12, 55, 55), (12, 101, 101), (20, 18, 18), (20, 25, 28), (27, 16, 16), (27, 18, 19), (21, 83, 84), (38, 42, 42), (38, 44, 44), (21, 87, 88), (37, 145, 146), (19, 30, 30), (19, 32, 32)]


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "ecole-tv-famille"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


out = {}
for s, a, b in VOULUS:
    for v in get("https://quranenc.com/api/v1/translation/sura/%s/%d" % (TRAD, s))["result"]:
        n = int(v["aya"])
        if a <= n <= b:
            out["%d:%d" % (s, n)] = {"n": int(v["id"]), "ar": v["arabic_text"], "fr": v["translation"], "notes": v["footnotes"]}

js = ("/* Texte arabe et traduction : QuranEnc.com, Muhammad Hamidullah (" + TRAD + ", version V1.0.2 du 02/07/2025).\n"
      "   Fichier généré par outils/versets.py : ne pas modifier à la main. n = numéro du verset de 1 à 6236 (récitation). */\n"
      "var CORAN=" + json.dumps(out, ensure_ascii=False, indent=0) + ";\n")
open(ROOT + "/data/versets.js", "w", encoding="utf-8", newline="\n").write(js)
for k, v in out.items():
    print(k, v["n"], v["fr"][:90])

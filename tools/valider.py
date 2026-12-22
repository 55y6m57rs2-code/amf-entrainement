#!/usr/bin/env python3
"""Validation de questions.json.

Usage : python3 tools/valider.py [--seuil 0.80] [--strict]

Vérifie :
  - le format de chaque question (champs, types, 4 propositions, index de bonne réponse,
    explications des mauvaises réponses) ;
  - la cohérence avec config.json (thème, paragraphe, catégorie A/C) ;
  - les identifiants en double, les énoncés identiques et les questions trop proches ;
  - la liste des questions marquées « a_verifier » ;
  - la couverture de la banque par rapport à la répartition officielle de l'examen.
Code de sortie 1 en cas d'erreur (ou d'avertissement avec --strict).
"""
import argparse
import difflib
import json
import re
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHAMPS = {
    "id": str, "theme": int, "paragraphe": str, "categorie": str, "sous_theme": str,
    "type": str, "difficulte": int, "enonce": str, "propositions": list, "bonne_reponse": int,
    "explication": str, "pourquoi_faux": list, "rappel_cours": str, "source": str, "a_verifier": bool,
}
TYPES = {"definition", "cas_pratique", "calcul", "mise_en_situation", "piege", "chiffre"}


def norm(s):
    s = unicodedata.normalize("NFKD", s.lower())
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9 ]+", " ", s).split()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--seuil", type=float, default=0.80, help="similarité à partir de laquelle deux énoncés sont jugés trop proches")
    ap.add_argument("--strict", action="store_true", help="échoue aussi sur les avertissements")
    ap.add_argument("--fichier", default=str(ROOT / "questions.json"))
    args = ap.parse_args()

    erreurs, avert = [], []
    cfg = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
    try:
        data = json.loads(Path(args.fichier).read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        print(f"ERREUR : JSON invalide ({e})")
        return 1
    qs = data["questions"] if isinstance(data, dict) else data
    para = {p["id"]: p for p in cfg["paragraphes"]}

    # 1. Format
    for i, q in enumerate(qs):
        ref = q.get("id", f"#{i}")
        for k, t in CHAMPS.items():
            if k not in q:
                erreurs.append(f"{ref} : champ manquant « {k} »")
            elif not isinstance(q[k], t) or (t is int and isinstance(q[k], bool)):
                erreurs.append(f"{ref} : « {k} » doit être de type {t.__name__}")
        for k in q:
            if k not in CHAMPS:
                avert.append(f"{ref} : champ inconnu « {k} »")
        if not isinstance(q.get("propositions"), list) or not isinstance(q.get("bonne_reponse"), int):
            continue
        props = q["propositions"]
        if len(props) != 4:
            erreurs.append(f"{ref} : {len(props)} propositions au lieu de 4")
        if any(not isinstance(p, str) or not p.strip() for p in props):
            erreurs.append(f"{ref} : proposition vide")
        # Comparaison sans accents ni casse, mais en conservant les signes (−1 / +1, −4 % / +4 %)
        if len({" ".join(p.lower().split()) for p in props if isinstance(p, str)}) != len(props):
            erreurs.append(f"{ref} : propositions en double")
        br = q["bonne_reponse"]
        if not 0 <= br < len(props):
            erreurs.append(f"{ref} : bonne_reponse hors limites ({br})")
        pf = q.get("pourquoi_faux", [])
        if isinstance(pf, list):
            if len(pf) != len(props):
                erreurs.append(f"{ref} : pourquoi_faux doit avoir {len(props)} éléments (\"\" pour la bonne réponse)")
            else:
                for j, txt in enumerate(pf):
                    if j != br and not str(txt).strip():
                        erreurs.append(f"{ref} : explication manquante pour la proposition {'ABCD'[j]}")
                    if j == br and str(txt).strip():
                        avert.append(f"{ref} : pourquoi_faux non vide pour la bonne réponse")
        for k in ("enonce", "explication", "source"):
            if isinstance(q.get(k), str) and not q[k].strip():
                erreurs.append(f"{ref} : « {k} » vide")
        if q.get("difficulte") not in (1, 2, 3):
            erreurs.append(f"{ref} : difficulte doit valoir 1, 2 ou 3")
        if q.get("type") not in TYPES:
            avert.append(f"{ref} : type « {q.get('type')} » inhabituel ({', '.join(sorted(TYPES))})")
        # 2. Cohérence avec le programme
        p = para.get(q.get("paragraphe"))
        if not p:
            erreurs.append(f"{ref} : paragraphe « {q.get('paragraphe')} » absent du programme")
        else:
            if p["theme"] != q.get("theme"):
                erreurs.append(f"{ref} : le paragraphe {p['id']} appartient au thème {p['theme']}, pas {q.get('theme')}")
            if p["cat"] != q.get("categorie"):
                erreurs.append(f"{ref} : le paragraphe {p['id']} est de catégorie {p['cat']}, pas {q.get('categorie')}")
        if isinstance(q.get("id"), str) and isinstance(q.get("theme"), int) and not q["id"].startswith(f"T{q['theme']:02d}-"):
            avert.append(f"{ref} : l'identifiant ne suit pas le format T{q['theme']:02d}-NNN")

    # 3. Doublons
    for k, n in Counter(q.get("id") for q in qs).items():
        if n > 1:
            erreurs.append(f"identifiant en double : {k} ({n} fois)")
    toks = [(q.get("id"), norm(q.get("enonce", ""))) for q in qs]
    vus = {}
    for qid, t in toks:
        key = " ".join(t)
        if key in vus:
            erreurs.append(f"énoncé identique : {vus[key]} et {qid}")
        vus.setdefault(key, qid)
    proches = []
    for a in range(len(toks)):
        for b in range(a + 1, len(toks)):
            r = difflib.SequenceMatcher(None, toks[a][1], toks[b][1]).ratio()
            if args.seuil <= r < 1:
                proches.append((r, toks[a][0], toks[b][0]))
    for r, x, y in sorted(proches, reverse=True):
        avert.append(f"énoncés proches ({r:.0%}) : {x} / {y}")

    # 4. Rapport
    print(f"Questions : {len(qs)}")
    par_theme = Counter(q.get("theme") for q in qs)
    par_para = Counter(q.get("paragraphe") for q in qs)
    exam_theme = defaultdict(int)
    for p in cfg["paragraphes"]:
        exam_theme[p["theme"]] += p["nb"]
    print("\nCouverture par thème (banque / questions à l'examen) :")
    for t in cfg["themes"]:
        print(f"  T{t['id']:>2} {par_theme.get(t['id'], 0):>4} / {exam_theme[t['id']]:>3}  {t['titre']}")
    manquants = [f"{p['id']} ({par_para.get(p['id'], 0)}/{p['nb']})" for p in cfg["paragraphes"] if par_para.get(p["id"], 0) < p["nb"]]
    if manquants:
        print("\nParagraphes dont la banque ne couvre pas encore le nombre de questions d'un examen :")
        print("  " + ", ".join(manquants))
    cat = Counter(q.get("categorie") for q in qs)
    print(f"\nCatégories : A = {cat.get('A', 0)}, C = {cat.get('C', 0)}")
    # Indice de « devinabilité » : la bonne réponse est-elle la plus longue ?
    par_t = {}
    for q in qs:
        props = q.get("propositions") or []
        br = q.get("bonne_reponse")
        if len(props) != 4 or not isinstance(br, int) or not 0 <= br < 4:
            continue
        lg = [len(str(x)) for x in props]
        plus_longue = lg[br] == max(lg) and lg.count(max(lg)) == 1 and lg[br] > 1.3 * sorted(lg)[-2]
        plus_courte = lg[br] == min(lg) and lg.count(min(lg)) == 1 and lg[br] * 1.3 < sorted(lg)[1]
        n, k, c = par_t.get(q.get("theme"), (0, 0, 0))
        par_t[q.get("theme")] = (n + 1, k + plus_longue, c + plus_courte)
    print("\nBonne réponse nettement la plus longue / la plus courte (écart > 30 %), par thème :")
    for t in sorted(par_t):
        n, k, c = par_t[t]
        alerte = "  ← distracteurs à durcir" if n and (k / n > 0.25 or c / n > 0.25) else ""
        print(f"  T{t:>2} longue {k:>3}/{n:<3} ({100 * k / n:.0f} %) · courte {c:>3} ({100 * c / n:.0f} %)" + alerte)
    # Cours (cours.json) : chaque paragraphe du programme doit avoir sa synthèse
    cpath = ROOT / "cours.json"
    if cpath.exists():
        try:
            cours = json.loads(cpath.read_text(encoding="utf-8"))
            cp = cours.get("paragraphes", {})
            manque = [p["id"] for p in cfg["paragraphes"] if not cp.get(p["id"], {}).get("essentiel")]
            inconnus = [k for k in cp if k not in para]
            print(f"\nCours : {len(cp)} paragraphes rédigés sur {len(cfg['paragraphes'])}")
            if manque:
                avert.append("cours.json : paragraphes sans « essentiel » : " + ", ".join(manque))
            for k in inconnus:
                erreurs.append(f"cours.json : paragraphe inconnu {k}")
        except json.JSONDecodeError as e:
            erreurs.append(f"cours.json illisible : {e}")
    else:
        avert.append("cours.json absent : la section Cours n'affichera que les fiches notions")
    verif = [q for q in qs if q.get("a_verifier")]
    print(f"\nQuestions « à vérifier » : {len(verif)}")
    for q in verif:
        print(f"  - {q.get('id')} : {q.get('enonce', '')[:90]}")
    if avert:
        print(f"\nAVERTISSEMENTS ({len(avert)}) :")
        for a in avert:
            print("  - " + a)
    if erreurs:
        print(f"\nERREURS ({len(erreurs)}) :")
        for e in erreurs:
            print("  - " + e)
    print("\nRésultat :", "ÉCHEC" if erreurs or (args.strict and avert) else "OK")
    return 1 if erreurs or (args.strict and avert) else 0


if __name__ == "__main__":
    sys.exit(main())

# Migration de la V1 — terminée

Les quatre fichiers applicatifs (index.html, app.js, style.css, content.js) et les sept GIF du dossier assets/ sont présents sur main. Leurs empreintes Git correspondent à celles de l'archive MaxiQuizz_Projet_Codex.zip d'origine, fichier par fichier.

Les animations ont été régénérées avec le script original, dont seul le chemin de sortie a été adapté, et les versions de Python, NumPy et Pillow épinglées. Le workflow GitHub Actions de génération a réussi. Le dossier reference/ n'a volontairement pas été publié : il contient des captures tierces servant d'inspiration.

## Lancer le projet

Cloner le dépôt, ouvrir index.html ou lancer un serveur statique local avec python3 -m http.server 8000. Aucun import supplémentaire n'est requis.

## Régénérer les GIF si nécessaire

Ce n'est pas nécessaire pour jouer. Pour modifier ou reproduire les fonds :
```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-assets.txt
python scripts/make_assets.py
```
Le script historique scripts/import_v1.py est conservé comme outil de récupération depuis l'archive, mais n'est plus requis.

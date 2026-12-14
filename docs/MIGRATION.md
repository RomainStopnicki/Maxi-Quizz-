# Migration de la V1

L'archive MaxiQuizz_Projet_Codex.zip contient le site d'origine et ses sept GIF. L'import des fichiers binaires doit être réalisé depuis un clone local avec Git ; le connecteur utilisé pour initialiser ce dépôt ne transfère pas directement l'archive locale.

## Import automatisé

Télécharger l'archive d'origine, puis ouvrir le dossier cloné dans un terminal :

```sh
python3 scripts/import_v1.py ~/Downloads/MaxiQuizz_Projet_Codex.zip
git status
git add index.html app.js style.css content.js assets/
git commit -m "Import initial du plateau Maxi Quizz"
git push origin main
```

Adapter le chemin de l'archive si nécessaire. Le script importe uniquement les quatre fichiers applicatifs et les sept GIF. Il refuse d'écraser un fichier modifié et ne copie pas les captures tierces ni les anciennes documentations. Il ne lance pas Git lui-même.

Le conducteur d'origine ne contient pas de réponses réelles ni de numéro de téléphone. Vérifier ce point avant tout import futur. Le projet V1 ne sait pas encore charger un fichier de questions privées.

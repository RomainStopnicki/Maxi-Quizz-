# Le Maxi Quizz — Le Prime

Une expérience de jeu télévisé interactive à animer entre amis. Un plateau, quatre équipes, des manches, trois coupures publicitaires et un final au suspense intact. Le Maxi Kiff, avant tout.

## Démarrer

La V1 d'origine est un site HTML/CSS/JavaScript sans dépendance npm, conçu pour fonctionner hors ligne. Pour ouvrir le projet complet, récupérer les fichiers de l'archive V1 (voir [migration](docs/MIGRATION.md)), puis ouvrir `index.html` dans Chrome ou Safari. Pour travailler dans Codex, ouvrir le dossier cloné comme projet local.

```sh
git clone https://github.com/RomainStopnicki/Maxi-Quizz-.git
cd Maxi-Quizz-
python3 -m http.server 8000
```

Ouvrir http://localhost:8000 une fois les fichiers de l'application importés.

## Régie

| Touche | Fonction |
| --- | --- |
| ← / → | Navigation |
| Espace | Révélation ou écran suivant |
| R | Régie : conducteur, notes, points, gagnant SMS |
| F | Plein écran |
| S | Jingles synthétisés, désactivés par défaut |
| H | Masquer les commandes |

Points et gagnant SMS conservés localement dans le navigateur. Réinitialiser avant la soirée. La régie V1 partage l'écran du plateau : masquer la projection avant de l'ouvrir. SMS reçus et dépouillés manuellement, sans serveur.

## Architecture de la V1

- `content.js` : conducteur, équipes, modules, questions, notes et paramètres SMS.
- `app.js` : moteur de présentation, navigation, régie et finale.
- `style.css` : DA, mise en page 16:9 et animations.
- `index.html` : point d'entrée.
- `assets/` : sept GIF animés originaux.
- `AGENTS.md` : consignes permanentes pour Codex.
- `docs/` : documentation, conducteur et procédure de contribution.

## État du projet

Le conducteur initial compte 24 écrans. Trois gabarits de questions de géographie sont prêts ; les autres volumes, questions, lots et règles définitives restent à construire. Les trois publicités arrivent pendant les manches 1 et 4 puis avant la finale. Le résultat SMS précède le classement général.

Le dépôt est public : ne pas y publier les réponses réelles, les numéros de téléphone, les prénoms des invités ou les références visuelles de tiers sans droits. La migration des fichiers de l'archive est détaillée dans [docs/MIGRATION.md](docs/MIGRATION.md).

## Travailler ensemble

Lire [AGENTS.md](AGENTS.md), puis [le conducteur](docs/CONDUCTEUR.md) et [le guide de contribution](docs/CONTRIBUTION.md). Romain et Antoine peuvent travailler sur des branches dédiées, avec une pull request par évolution. Aucun framework à introduire par défaut.

Le code est partagé publiquement pour collaboration ; aucune licence de réutilisation n'est accordée à ce stade.

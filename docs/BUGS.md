# Journal des bugs et recette

Ce registre ne contient aucun contenu éditorial privé. Ajouter chaque anomalie avec reproduction, état, correctif et test.

| ID | Anomalie | État | Reproduction / validation |
| --- | --- | --- | --- |
| MQ-001 | Flèche gauche revenait à la slide précédente en réinitialisant ses révélations, au lieu de revenir à l'étape visible précédente. | Corrigé dans le moteur public et testé sur la démo privée | Avancer dans une question à sous-étapes, revenir avec ←, franchir la frontière entre deux questions, vérifier le retour à l'étape déjà visitée. Même comportement via le bouton précédent. Les scores ne sont pas annulés par la navigation. |
| MQ-002 | GIF et photos externes non chargés dans la VM. | Ouvert pour les vrais médias ; import local validé sur la démo privée | Le téléchargement échoue au niveau DNS dans le conteneur ; une référence trouvée sur le Web ne garantit pas la disponibilité des octets. Les trois sources prioritaires ont été vérifiées en HTTP 200 depuis un navigateur cloud distinct. Un script local privé télécharge les fichiers, contrôle leurs signatures binaires et les intègre au HTML autonome ; test avec fichiers témoins réussi. Exécution réseau sur Mac et cadrage des médias réels à vérifier. |
| MQ-003 | Un indice visuel peut afficher la réponse (sous-titres ou texte sur un emballage). | Masquage prévu dans la démo privée ; recette visuelle à faire | Valider chaque image réelle et toutes les images du GIF, y compris après retour arrière. Ne pas considérer le recadrage comme vérifié tant que les originaux ne sont pas chargés. |

| MQ-004 | Recadrage d'un GIF trop agressif : une partie de la scène utile disparaît. | Correctif testé sur la V3 privée avec média témoin ; cadrage réel à confirmer | Afficher le ratio natif, masquer uniquement la zone des sous-titres avec un bandeau réglable de 0 à 35 %, conserver le réglage à l'export. Vérifier les frames du GIF réel avant projection. |

## Règles de recette

- Tester les étapes de révélation dans les deux sens, y compris à la frontière entre questions et modules.
- Ne pas réinitialiser les points lors d'un simple retour arrière.
- Tester l'accès direct à un écran via la régie et le retour aux étapes déjà visitées.
- Précharger les médias avant le prime ; contrôler leur rendu réel, puis tester hors ligne.
- Vérifier l'absence de réponse dans les indices, les textes alternatifs affichés et les visuels de secours.
- Ne jamais publier les vraies questions, les réponses, ni les médias tiers privés.

## Recette V4 privée

- Programme à quatre manches et 27 écrans, navigation entre sous-étapes et récapitulatif : test Chromium injecté, aucune erreur JavaScript observée sur les nouveaux écrans testés.
- Conservation du bloc de médias et du réglage de masque lors de la mise à jour : test avec fichier témoin réussi. Le téléchargement des nouveaux visuels reste à valider sur le Mac ; la VM renvoie toujours une erreur DNS.
- Les contenus éditoriaux et les médias tiers restent hors du dépôt public.

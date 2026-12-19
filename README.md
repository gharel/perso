# Projets perso · Guillaume Harel

Page d'index de mes projets perso : petits outils web gratuits et sans compte.

**En ligne : https://gharel.github.io/perso/**

| # | Projet | Pour quoi faire | Adresse |
|---|---|---|---|
| 01 | Hometastic | Application du foyer : courses, tâches, maison, voitures, papiers | https://gharel.github.io/hometastic/ |
| 02 | Fournée | Batch cooking : plats de la semaine, courses, session de cuisine guidée, frigo | https://gharel.github.io/cooking/ |
| 03 | Horizon | Pauses devant l'écran : regard au loin, pause active, yoga de bureau, respiration | https://gharel.github.io/horizon/ |
| 04 | Tea Time | Apprendre l'anglais avec une prof vocale IA locale | https://gharel.github.io/teatime/ |
| 05 | Piscine | Calculer les doses d'une piscine au sel | https://gharel.github.io/piscine/ |
| 06 | Bacchus | Estimer son taux d'alcoolémie (formule de Widmark) | https://gharel.github.io/bacchus/ |
| 07 | Verdict | Extension Brave : la note IMDb des films et séries d'une page | https://gharel.github.io/verdict/ |
| 08 | Motifs | Motifs marquisiens sourcés pour la sculpture sur bois : frise, gabarit imprimable | https://gharel.github.io/motifs/ |
| 09 | Acro | Acroyoga : bibliothèque sourcée FR/EN, enchaînements, lecteur de séance, progression | https://gharel.github.io/acro/ |
| 10 | Fonte | Musculation à la maison : séances guidées, tier list d’exercices, programme sur mesure, statistiques | https://gharel.github.io/fonte/ |
| 11 | Clean | Analyse et nettoyage du disque, entretien du PC Windows (programmes, vitesse, démarrage, mises à jour) | https://gharel.github.io/clean/ |
| 12 | Set | Apprendre à mixer house et électro avec Serato DJ ou rekordbox : leçons, platines d’entraînement, exercices notés | https://gharel.github.io/set/ |
| 13 | Braise | Pimenter la vie de couple : positions, pièces et lieux à cocher, roue, mini-jeux, défis, histoires ; pour adultes | https://gharel.github.io/braise/ |
| 14 | Reflet | Audit de son empreinte numérique sur Windows : fuites, pages et PDF exposés, courriers de retrait ; vérification d’entreprises et de domaines | https://gharel.github.io/reflet/ |
| 15 | Boussole | Comprendre les placements avec 20 ans de vrais cours : leçons, marchés, comparaisons, scénarios rejoués | https://gharel.github.io/boussole/ |
| 16 | Cortex | Notes Markdown et second cerveau avec l’IA de son choix : capture, liens, tâches, rappels, synchro par GitHub | https://gharel.github.io/cortex/ |
| 17 | Quintet | L’essentiel d’un livre en quelques minutes, avec un schéma par idée : développement personnel, productivité, management ; révision à choix multiples, carnet et progrès | https://gharel.github.io/quintet/ |
| 18 | Jarvis | Assistant vocal qui tourne en entier sur l’appareil : minuteurs, rappels, notes, calculs et sites sans modèle, modèle de langage, écoute et voix en local | https://gharel.github.io/jarvis/ |

## Fichiers

- `index.html` : la page (proposition A du 1er décembre 2026) : une grille de cartes, chacune avec l’icône de l’appli, sa description et une capture de son écran (téléphone, ou fenêtre pour Horizon) ; styles dans la page, socle commun des applis par `socle/socle-shadcn.css`.
- `theme.js` : bouton de thème à trois états (règle commune aux outils de gharel.github.io).
- `apercus/` : captures des applis en clair et en sombre (WebP, 440 px de large pour un téléphone, 1400 px pour Horizon), refaites le 2 décembre 2026 sur l’écran le plus représentatif de chaque appli, avec des données fictives : Hometastic, Courses remplies ; Fournée, Session avec quatre plats ; Horizon, Aujourd’hui sur ordinateur en heures de travail ; Tea Time, Emma ; Piscine, « À faire, dans l’ordre » ; Bacchus, taux estimé et courbe ; Verdict (3 décembre 2026, 1400 px comme Horizon), page de démonstration avec pastilles et popup ouvert. Acro (5 décembre 2026), accueil avec l’illustration d’Oiseau. Fonte (5 décembre 2026), séance en cours avec les séries d’approche. Set (5 décembre 2026), platines avec les deux formes d’onde. Braise (18 décembre 2026, version 0.9.0), bibliothèque des positions avec le choix du tri. Clean (5 décembre 2026, 1400 px comme Horizon), Bilan en mode essai de l’appli (faux cœur anonymisé). Reflet (16 décembre 2026, 1400 px), Mes données exposées en mode essai (données fictives). Boussole (16 décembre 2026, 1400 px), Comparer sur 20 ans. Cortex (16 décembre 2026, version 0.2.0), Aujourd’hui avec des notes fictives. Quintet (17 décembre 2026, version 0.4.0), une idée et son schéma à quatre cases. Jarvis (19 décembre 2026, version 0.1.0), une discussion : minuteur, question au modèle, note. Escale (19 décembre 2026, version 0.2.0), Aujourd’hui le jour de Milford Sound (`?jour=2027-03-05&heure=9`). Seul le haut de la capture (environ 470 px sur 844) se voit dans la carte : l’essentiel doit y tenir.
- Grille bento en trois colonnes, dans un ordre par thème, qui varie les formats pour éviter les pleines largeurs en série : Horizon pleine largeur en tête ; Fonte haute (deux rangées) à gauche d’Acro et Set, sous lesquels Motifs large ; Tea Time et Piscine, Bacchus haute à droite, Verdict large dessous ; Hometastic large et Fournée ; Braise et Clean large ; Reflet, Boussole, Cortex et Jarvis autour de Quintet haute ; Escale pleine largeur pour finir. Formats : `carte--ecran` (pleine largeur, deux au plus, jamais de suite), `carte--large` (deux colonnes, à gauche ou à droite), `carte--haute` (avec `carte--etroit`, deux rangées : la rangée suivante doit laisser sa colonne libre) et `carte--etroit`. À chaque ajout, placer la nouvelle carte de façon à remplir les trous et alterner les formats plutôt que de la mettre en pleine largeur. En deux colonnes, les cartes hautes redeviennent étroites et une carte étroite seule sur sa ligne prend toute la largeur ; une carte étroite placée en dernier ou juste avant une carte large ou pleine largeur porte `carte--paire` quand elle n’y est pas seule (Braise, à côté de Fournée) : à revoir à chaque ajout. Un bouton « A → Z » (script en bas de page) remet toutes les cartes en format étroit, par ordre alphabétique ; « Par thème » revient au bento.
- `polices/` : Inter (latin), servie par le site.
- `logo.svg` : le logo « gh. » (point vert acide), aussi utilisé comme favicon ; `apple-touch-icon.png` : icône 180 px pour l’écran d’accueil iOS.
- `socle/icones/` : les icônes des applis, d’une seule couleur (tuile de la marque, dessin blanc), reprises dans chaque appli.

## Socle commun des applis

`socle/socle-shadcn.css` est le fichier maître du socle commun des six applis (shadcn/ui en CSS pur : jetons clair et sombre, Inter, contrôles, cartes, onglets, badges, alertes). Chaque appli en garde une copie identique et ne pose que sa couleur de marque ; une modification se fait ici puis se recopie dans les six dépôts. L’audit et la liste des corrections sont dans `docs/harmonisation-shadcn.md`. Ni l’un ni l’autre n’est publié (liste blanche du workflow).

`socle/editeur-schema.ts` est le fichier maître du code commun des éditeurs de schémas d’Acro, de Braise et de Fonte (historique des gestes, écran vers dessin, toucher de 22 px, point le plus proche, décalage du doigt, butées annoncées une fois). Chaque appli en garde une copie identique (`src/lib/` dans Acro, `src/app/` dans Braise et Fonte) : une modification se fait ici, puis se recopie dans les trois dépôts (vérifier avec `cmp`). Non publié.

`socle/maj.ts` est le fichier maître des mises à jour des applis installables (recherche au lancement, au retour dans l’appli et à la demande ; rechargement choisi par l’utilisateur). Copie identique dans Acro (`src/lib/`), Set, Fonte, Braise, Fournée, Hometastic (`src/app/`), Horizon, Motifs et Bacchus (`src/`) : une modification se fait ici, puis se recopie (vérifier avec `cmp`). Non publié.

`socle/fiches.ts` est le fichier maître du passage d’une fiche à l’autre dans les bibliothèques (`allerEnHaut` : la fiche s’ouvre en haut, même après un défilement par inertie sur iPhone ; `suivreBalayage` : fiche précédente ou suivante par balayage horizontal ou flèches du clavier, hors zones de saisie et de dessin). Copie identique dans Acro (`src/lib/`), Braise et Fonte (`src/app/`) et Motifs (`src/`) : une modification se fait ici, puis se recopie (vérifier avec `cmp`). Non publié.

## Ajouter un projet

Copier un bloc `<li class="carte …">` de la grille dans `index.html` : lien, couleurs `--c-clair` et `--c-sombre` (la marque de l’appli, `design.md` § 3.2), icône, nom, numéro de version publié (`<span class="version">`, absent si l’appli n’en a pas), description, étiquettes, et deux captures `apercus/<dossier>-light.webp` et `-dark.webp` (390 × 844 à 2x, réduites à 440 px). Mettre à jour le chiffre « applis », la description et `og:description`. Ajouter l’icône dans `socle/icones/`.

Chaque push sur `main` met la page à jour sur GitHub Pages, par le workflow `.github/workflows/publier.yml`. Il ne publie que les fichiers de sa liste blanche (`index.html`, `theme.js`, `logo.svg`, `apple-touch-icon.png`, `socle/socle-shadcn.css`, `polices/`, `apercus/`) : un nouveau fichier du site s’ajoute à sa liste.

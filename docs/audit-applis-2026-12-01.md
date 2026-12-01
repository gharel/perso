# Audit de Tea Time, Bacchus, Piscine et Hometastic (1er décembre 2026)

Le parcours porte sur les versions en ligne, toutes conformes au dernier commit :

- les écrans, modales et états vides de chaque appli ;
- iPhone simulé (WebKit, 390 et 360 px) et ordinateur (1440 px), en thème clair et sombre ;
- erreurs console, débordements, accessibilité (axe), cohérence avec le socle shadcn ;
- calculs vérifiés à la main pour Bacchus et Piscine.

Plus de 300 captures sont réunies dans le dossier de travail de la session (`audit/<appli>/`).

## En bref

| Appli      | Erreurs console | Débordement     | Risque de résultat faux                                | Écarts au socle                         | Docs                            |
| ---------- | --------------- | --------------- | ------------------------------------------------------ | --------------------------------------- | ------------------------------- |
| Tea Time   | aucune          | 1 (leçon)       | non                                                    | **nombreux** (boutons 3D, champs natifs) | README dépassé, pas d’AGENTS.md |
| Bacchus    | aucune          | aucun           | **oui** (poids effacé = 1 kg)                          | légers                                  | correct                         |
| Piscine    | aucune          | aucun           | **oui** (changement d’unité, pH moins compté deux fois) | moyens (composants locaux)              | à retoucher                     |
| Hometastic | aucune          | aucun           | non                                                    | légers (manifeste crème, `select`)      | **charte périmée** à plusieurs endroits |

Communs aux quatre applis : socle identique au maître, police Inter, `darkreader-lock` présent, barre du navigateur bien teintée en sombre.

## 1. Firebase pour Hometastic : ce qu’il vous reste à faire

État vérifié le 1er décembre :

- le code est prêt : connexion anonyme, règles `firestore.rules`, invitation, rappels par GitHub Actions ;
- rien n’est branché : le JS en ligne n’a aucune configuration, et le dépôt n’a ni variable ni secret (`gh variable list` et `gh secret list` vides) ;
- la CLI `firebase` n’est pas installée, et le workflow « Rappels » est ignoré à chaque passage.

Étapes dans l’ordre (le détail est dans `hometastic/docs/FIREBASE.md`) :

1. **Créer le projet.** Sur console.firebase.google.com, créer le projet `hometastic` sans Google Analytics, en formule **Spark**. Contrôle : « Spark » s’affiche en bas du menu.
2. **Connexion anonyme.** Authentication → Méthode de connexion → **Anonyme** → Activer. Puis Paramètres → Domaines autorisés → **ajouter `gharel.github.io`** (il n’y est pas par défaut).
3. **Base Firestore.** Firestore Database → Créer → édition Standard, région **australia-southeast1** (choix définitif), **mode production**. Dans l’onglet Règles, coller tout `firestore.rules`, puis Publier. Contrôle : le simulateur refuse une lecture de `/foyers/x` sans connexion.
4. **Application web.** Paramètres du projet → Vos applications → `</>`, surnom « Hometastic », sans Hosting. Copier `firebaseConfig` **en JSON strict sur une ligne** (clés entre guillemets doubles) : `{"apiKey":"…","authDomain":"…","projectId":"…","storageBucket":"…","messagingSenderId":"…","appId":"…"}`.
   - Piège : la console affiche un objet JS sans guillemets. Collé tel quel, il est ignoré sans message, et l’appli reste en local.
   - Ces valeurs sont publiques.
5. **Clé Web Push.** Paramètres du projet → Cloud Messaging : vérifier que l’API V1 est activée, puis Certificats Web Push → Générer une paire de clés. Copier la clé publique, qui commence par `B`.
6. **Variables GitHub** (ou me donner les valeurs des étapes 4 et 5, et je les crée). `gharel/hometastic` → Settings → Secrets and variables → Actions → onglet **Variables** :
   - `FIREBASE_CONFIG` : le JSON de l’étape 4 ;
   - `FIREBASE_VAPID` : la clé de l’étape 5 ;
   - `RAPPELS_ACTIFS` : `oui`.
7. **Secret du compte de service** (vous seul). Paramètres du projet → Comptes de service → Générer une nouvelle clé privée, puis onglet **Secrets** → `FIREBASE_SERVICE_ACCOUNT` avec tout le JSON. **Supprimez ensuite le fichier téléchargé.**
8. **Republier.** Actions → « Publication sur GitHub Pages » → Run workflow. Contrôle : l’écran Nous propose « Activer la synchronisation » au lieu de « prête… dès que le projet sera branché ».
9. **Tester les rappels.** Actions → « Rappels » → Run workflow. Le journal doit afficher « Rappels : 0 à l’heure… », et non plus « skipped ».
10. **Sur chaque iPhone** (iOS 16.4 ou plus) :
    - installer l’appli sur l’écran d’accueil (Partager → Sur l’écran d’accueil ; passer par Safari si Brave ne le propose pas) ;
    - **depuis l’icône**, activer la synchronisation, inviter, puis rejoindre sur l’autre téléphone ;
    - activer « Recevoir les rappels », ce qui n’est possible que dans l’appli installée.
11. **Facultatif.** Restreindre la clé du navigateur aux référents `https://gharel.github.io/*` dans Google Cloud Console → Identifiants. Les quotas Spark sont de 50 000 lectures et 20 000 écritures par jour, sans facture possible.

À savoir : GitHub suspend le workflow programmé des rappels après 60 jours sans activité sur le dépôt.

Ensuite, côté code (je m’en charge) :

- accepter le format objet JS de la console, ou faire échouer le build si la configuration est invalide ;
- corriger `FIREBASE.md` (domaine à ajouter, conversion en JSON) ;
- vérifier en ligne après la publication, puis faire l’essai réel sur deux iPhone, dernier critère encore ouvert de la spec 004.

## 2. Plan de corrections

### Priorité 1 : un résultat faux est possible

| Appli   | Constat (vérifié)                                                                                                                                                                                                                                                            | Où                                    | Correction                                                                                                           |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Piscine | **Changer d’unité après la saisie convertit la valeur** au lieu de la lire dans la nouvelle unité. Sel « 3,5 » en ppm, puis passage en g/L : le champ devient « 0,004 » et l’appli annonce « ajouter 199,8 kg de sel, 8 sacs ». Même piège pour le TAC « 15 » passé en °f. | `page.js:800-815` (`changerUnite`)    | Réinterpréter le nombre tel qu’il est saisi, ne convertir que la cible ; ou placer l’unité avant le champ            |
| Piscine | **TAC trop haut : le pH moins est compté deux fois.** La liste demande 7,74 kg pour le TAC, puis 1,27 kg pour le pH, calculés au TAC actuel.                                                                                                                                | `page.js:225`, `:487`                 | Remplacer la ligne pH par « remesurez le pH après la correction du TAC »                                             |
| Bacchus | **Effacer le poids le fait passer à 1 kg.** Retaper « 80 » donne « 180 », et le taux est calculé sur 1 kg pendant la saisie. Les bornes 30 et 200 ne sont pas appliquées.                                                                                                   | `src/App.tsx:227`                     | Garder la saisie en texte, valider au blur, ne calculer qu’entre 30 et 200 kg                                        |
| Piscine | Aucune borne sur les saisies. pH 2 : « ajouter 1 109 584 kg de pH plus ». Un chlore négatif est accepté. Un volume de −5 affiche « saisissez le volume ».                                                                                                                  | `page.js:65-70`                       | Refuser le négatif ; hors de pH 6 à 9, afficher « valeur improbable, vérifiez »                                     |
| Bacchus | Heures négatives affichées « -1 h -30 ». Valeurs extrêmes sans garde-fou (99 999 cL donne 5 651 g/L).                                                                                                                                                                       | `App.tsx:8-13`, `:234`, `:275`        | Borner les heures, le volume et le degré (0 à 100 %)                                                                 |

### Priorité 2 : gênant à l’usage

| Appli      | Constat                                                                                                                                                                                         | Où                                                             | Correction                                                                    |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Tea Time   | Le lien d’évitement « Aller au contenu » change le hash et **renvoie à l’accueil**.                                                                                                             | `src/App.tsx:160`                                              | `preventDefault()` puis focus sur `#main`                                     |
| Tea Time   | En leçon, le bandeau de retour (« Pas tout à fait », « Continuer ») **déborde de 4 px** à 390 px : coins rognés, défilement horizontal.                                                        | `src/styles.css:854` (`margin: 18px -16px 0`), marge de `.main` à 12 px | `margin-inline: -12px` sur mobile, ou une variable de marge commune |
| Tea Time   | La case du texte à trou s’affiche en Arial ou serif, avec 40 px de haut et un rayon de 10 px.                                                                                                   | `styles.css:762` (`.gap-input`)                                | `font: inherit`, `--radius-md`, `--control-h`                                 |
| Tea Time   | Emma sans micro affiche le message anglais brut « Not supported ».                                                                                                                               | `src/lib/stt.ts:358-363`                                       | Traduire les erreurs, avec un message français par défaut                     |
| Hometastic | Écran « Rejoindre le foyer » : la carte touche le titre, et l’en-tête manque (thème, logo).                                                                                                    | `src/ecrans/Rejoindre.tsx:33-41`, `styles/app.css:106`         | Marge sous le `h1`, en-tête commun                                            |
| Hometastic | Sur iPhone, dans « Pour » (prénoms, Nous deux…), la 2e ligne de pilules arrive **28 px** sous la 1re au lieu de 8 px. Défaut propre à WebKit.                                     | `styles/app.css:351` (`fieldset.choix`)                        | `align-content: flex-start`, ou une `div` flex dans le `fieldset`             |
| Piscine    | Mode avancé, entretien : la liste affiche « Tous les 3 mo », texte coupé à 390 px.                                                                                                             | `index.html:426-434`, grille `:67`                             | Champ en pleine largeur, ou libellés « 3 mois »                               |
| Piscine    | « Utiliser ce volume » a l’air actif alors qu’il est désactivé.                                                                                                                                 | `index.html:164-172`                                           | Passer en `ui-btn`, qui gère l’état désactivé                                 |
| Hometastic | `npm run check` échoue en local (174 erreurs ESLint, 1 Prettier) à cause du worktree `.claude/worktrees/desktop-adaptation-check-…`. Le code est sain : en excluant `.claude/`, tout passe (83 tests). | `eslint.config.js`, `.prettierignore`                          | Ignorer `.claude/`                                                            |

### Priorité 3 : cohérence graphique avec le socle

**Tea Time** est l’appli la plus éloignée du socle :

- Restes des anciens boutons 3D :
  - le haut-parleur (bleu `#2a44b0`) et le micro (corail `#d94f3d`) sont en relief, avec des couleurs en dur (`styles.css:800-829`) ; le bleu vif devient une deuxième couleur dominante ;
  - les options de QCM, les tuiles et le Memory gardent un bord bas épaissi (`styles.css:715-730`).
  - Correction : boutons plats en couleur de marque, sans ombre.
- Réglages :
  - curseurs bleu navigateur (`accent-color: var(--primary)`) ;
  - cases natives mêlées aux interrupteurs ;
  - triangle natif sur « Diagnostic audio ».
- Tailles :
  - boutons de 28 px dans Parcours (`Path.tsx:83`, `:107`, style en ligne `minHeight: 28`) ;
  - onglets de niveau de 38 px ;
  - boutons d’Emma de 42 px.
- Détails :
  - pastilles différentes dans l’en-tête d’Emma ;
  - Memory sans pastilles ;
  - carte « Continuer mon parcours » tassée à 390 px ;
  - vide dans « Quêtes du jour » à 1440 px ;
  - texte qui touche les libellés « Boîte n » dans Révisions.
- Le thème est rangé dans `teatime-english:v1` et non dans la clé commune `skazy-outils:theme`.

**Piscine** :

- cartes, boutons, badges et champs sont redéfinis localement (`index.html:43-215`) au lieu des classes `ui-*`. Il en découle l’état désactivé manquant, un anneau de focus à 35 % au lieu de 50 %, et des résultats qui ne sont pas des `ui-alert` ;
- le champ avec unité fait 2 px de plus que le champ seul (`index.html:91-98`), ce qui décale les libellés ;
- les cartes sont numérotées de 1 (pH) à 6 (TAC), à l’inverse de l’ordre de traitement ;
- « À faire, dans l’ordre » a deux présentations selon le mode ;
- les espaces insécables manquent (« 100 / % » et « 1 ppm = 1 / mg/L » coupés).

**Bacchus** :

- préréglages de 40 px au doigt (`ui-btn--sm`, `App.tsx:241`) ;
- colonnes des boissons décalées de 1 à 3 px (`App.tsx:264`) ;
- titres de cartes décalés à 1440 px ;
- aucune marge sous « Ajouter une boisson » quand la liste est vide ;
- alerte entièrement en rouge ;
- pied de page différent de la formule commune (« Vos données restent sur cet appareil »).

**Hometastic** :

- manifeste PWA encore crème (`vite.config.ts:33-34`, `#f6f3ee`) : l’écran de démarrage Android reste crème ;
- `select` gris natif en sombre sous WebKit (`app.css:333`) ;
- pilules non choisies noires sur une feuille grise en sombre ;
- premier lancement sans logo ni bouton de thème ;
- à 1440 px, le bouton « + » flottant recouvre « Utiliser » ;
- le lien « Toutes les icônes » est souligné, contrairement aux autres liens.

**À décider dans le socle, pour toutes les applis** : `--control-h-sm` vaut 40 px au doigt (`socle-shadcn.css:178`), sous les 44 px visés. C’est le cas des préréglages de Bacchus, des pilules de Hometastic et des onglets de Tea Time. Passer à 44 px en `pointer: coarse` dans le maître règle les trois applis.

### Priorité 4 : documentation

- **Hometastic** :
  - `README.md:28` parle encore de « DM Sans, crème, miel », et sa section Maquette dit qu’elle « reste la référence » ;
  - `docs/PLAN.md:36` parle aussi d’une « charte propre » ;
  - `DECISIONS.md` n° 73 donne « Geist » comme validée, alors que la n° 74 l’a remplacée ;
  - dans `AGENTS.md`, la règle « Pilules » (20 px) contredit le rayon réel (8 px), et la section « lot 0 » cite des dossiers inexistants ;
  - la maquette publiée sous `/hometastic/maquette/` est encore en DM Sans et crème.
- **Tea Time** : `README.md:42` annonce 119 tests au lieu de 164, le titre porte un emoji, il n’y a pas d’`AGENTS.md`, et une règle `.badge-tile.locked` est morte dans `styles.css`.
- **Piscine** : `README.md:78` parle de « quatre fichiers » (cinq plus `polices/`), et `README.md:72` parle d’Inter en latin seul. « Soit X sac » ne passe jamais au pluriel (`page.js:539`). Les apostrophes sont mélangées.
- **Bacchus** : il faut ajouter `npm run lint` et les hypothèses du calcul au README (densité 0,789, coefficient r de 0,68 et 0,55, élimination de 0,15 g/L/h).
- **Perso** : `docs/harmonisation-shadcn.md` mentionne encore Geist (lignes 44, 48, 53, 61 et 76).

## 3. À trancher par vous

1. **Bacchus** : afficher aussi le seuil de 0,2 g/L (permis probatoire, transports en commun) ?
2. **Tea Time** : un bouton « Installer » comme Hometastic ? Le manifeste existe déjà.
3. **Socle** : contrôles de 44 px au doigt partout (`--control-h-sm`) ?
4. **Hometastic** : votre `main` local a un commit de retard. Le commit « mise en page adaptée aux grands écrans » n’existe que dans le worktree d’une autre session. Faire un `git pull` quand cette session est finie.

## 4. Suivi des corrections (1er décembre, après l’audit)

Tout le plan est corrigé, commité, poussé et publié, sauf les points listés plus bas. Chaque appli a été revérifiée dans le navigateur à 360, 390 et 1440 px, en clair et en sombre.

| Appli      | Commits                           | Points notables                                                                                                                                                                                                                          |
| ---------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Socle      | `1b83b70`, `85f32b9` (perso)      | `--control-h-sm` à 44 px au doigt ; anneau de focus des champs à 50 % ; chevron des `.ui-select` conservé en sombre (`background-color`). Recopié dans les six applis, Fournée et Horizon compris.                                         |
| Piscine    | `e81bea6` … `1b5bf49`, `f996efd`  | Changer d’unité garde la mesure saisie ; pH à remesurer quand le TAC est à corriger ; bornes de saisie documentées dans le README ; composants du socle (`ui-card`, `ui-alert`…) ; numéros de cartes retirés. Doses justes inchangées. |
| Bacchus    | `3313c00` … `0388738`, `7e618d9`  | Poids saisi en texte, taux affiché seulement entre 30 et 200 kg ; heures (48 h), volume (300 cL) et degré bornés ; badge « 0,5 g/L ou plus » jugé sur le taux affiché ; avertissement près du résultat.                             |
| Tea Time   | `1edca2e` … `eac6960`, `4bdb24e`  | Lien d’évitement, bandeau de leçon, case à trou, erreurs du micro en français ; boutons Écouter et Parler plats à la couleur de marque ; réglages au style du socle ; thème dans `skazy-outils:theme` (avec reprise du réglage existant) ; AGENTS.md. |
| Hometastic | `00aa613` … `4d67e1a`, `452599d`  | Écrans Rejoindre et premier lancement avec en-tête ; pilules à 8 px d’écart ; listes déroulantes du socle ; manifeste neutre ; `FIREBASE_CONFIG` accepte l’objet de la console, et le build échoue si elle est invalide ; docs (décisions 76 à 78). |

Pas fait, volontairement ou faute d’accord :

- **Bacchus** : pas de seuil de 0,2 g/L, car la réglementation calédonienne n’est pas vérifiée. Les onglets Homme et Femme font 38 px dans un conteneur de 44 px, comme les onglets shadcn.
- **Tea Time** : pas de bouton « Installer ». Le bleu `--info` est gardé pour l’aide et les cartes françaises du Memory.
- **Hometastic** : sur ordinateur, le bouton « + » flottant peut encore couvrir une ligne en cours de défilement. Le supprimer demande de déplacer « Ajouter » dans la barre latérale à partir de 900 px. La maquette `/maquette/` n’a pas été refaite.
- **Firebase** : les étapes de la section 1 restent à faire par vous.

# Harmonisation des six applis perso sur shadcn/ui

Audit du 1er décembre 2026 (captures à 1440 et 390 px des versions en ligne) et corrections à appliquer à Hometastic, Fournée, Tea Time, Piscine, Bacchus et Horizon. Référence : https://ui.shadcn.com (style new-york v4, base neutre, `--radius: 0.625rem`), adaptée au tactile.

## Constat

| | Police | Fond | Boutons | Navigation | Thème | Défauts propres |
|---|---|---|---|---|---|---|
| Hometastic | DM Sans 500/800 | crème | pilules bleu clair, champs de 52 px | onglets bas / barre latérale | 3 états | champs trop hauts, choix « Devise » en pilules |
| Fournée | Fraunces (titres) + Figtree | papier chaud | pilules terracotta, contour | onglets bas / barre latérale | 3 états | surtitres en capitales, cartes en dégradé avec filet, gros chiffres en serif |
| Tea Time | Nunito | crème | bouton en relief (bord bas épais) | onglets bas / barre latérale | 3 états (texte en bas de barre) | carte d’accueil à halo, blocs de niveau saturés (vert, violet, rose) |
| Piscine | police système | gris bleu | contour sarcelle en pilule | aucune, pas d’en-tête ni de logo | système seulement | pas de bouton de thème, repli `details` en sarcelle |
| Bacchus | police système (Tailwind) | gris | bleu marine, rouge plein | aucune | clair seulement | `lang="en"`, zoom bloqué, emoji, « 0.15 g/L » à l’anglaise, texte d’avertissement rouge |
| Horizon | Manrope | brume | pilules cyan pâle | pilules en haut, 3 lignes sur téléphone | 3 états | surtitres en capitales, carte dans la carte, « Installer » en double |

Six polices, six fonds, quatre formes de bouton, trois navigations : rien ne dit que ces applis viennent du même auteur.

## Socle commun (identique dans les six applis)

Fichier maître `perso/socle/socle-shadcn.css`, recopié tel quel dans chaque appli.

1. **Police** : Inter (variable, auto-hébergée par `@fontsource-variable/inter`, fichiers servis par le site dans Piscine) ; chiffres tabulaires pour les valeurs. Remplace DM Sans, Figtree, Fraunces, Nunito, Manrope et la police système. Geist, posée d’abord, a été remplacée le jour même par Inter, jugée plus sobre (planche `polices-candidates.png`).
2. **Couleurs** : jetons shadcn neutres en oklch (`--background`, `--foreground`, `--card`, `--muted`, `--muted-foreground`, `--border`, `--input`, `--ring`, `--destructive`…), clair et sombre. Fond blanc et presque noir au lieu des crèmes et papiers. Trois écarts à shadcn pour l’AA : `--muted-foreground` et `--input` plus foncés (texte 4,5:1, bordure de contrôle 3:1), `--destructive` en red-700 (4,5:1 aussi sur fond doux). `--theme-color` donne la couleur de la barre du navigateur en hexadécimal.
3. **Couleur de marque** : une seule par appli (`--marque` en clair, `--marque-sombre` en sombre), posée sur `--primary` et `--ring`, même clarté (oklch 0,5 en clair, 0,8 en sombre), seule la teinte change : Fournée terracotta, Tea Time vert thé, Piscine azur, Bacchus bordeaux, Horizon bleu pétrole ; Hometastic garde son bleu nuit validé `#22416A` (aussi celui des tuiles à acheter). Les couleurs de données (membres, rythmes, recettes, niveaux) restent propres à chaque appli.
4. **Rayons** : contrôles 8 px, cartes 14 px, pastilles 12 px (moitié d’une ligne, jamais 999px).
5. **Contrôles** : 36 px à la souris, 44 px au doigt ; bouton `text-sm` 500 ; variantes principale, secondaire, contour, fantôme, destructive (teinte douce, texte rouge), lien ; anneau de focus 3 px `ring/50` ; désactivé à 50 %.
6. **Champs** : hauteur des contrôles, bordure `--input`, ombre `xs`, anneau au focus, 16 px au doigt (pas de zoom iOS).
7. **Cartes** : bordure, rayon 14 px, ombre `sm`, marge 24 px (16 px sur téléphone) ; titre `text-base` 600, description `text-sm` atténuée. Pas de dégradé, pas de filet coloré, pas de carte dans une carte.
8. **Typographie** : `h1` 24-30 px 600 serré, `h2` 18-20 px 600 ; libellés en casse de phrase, **plus aucun surtitre en capitales**.
9. **Choix exclusifs** : onglets shadcn (fond `--muted`, élément actif sur `--background` avec ombre) au lieu des pilules et des boutons pleins.
10. **Coque** : en-tête avec icône d’appli 28 px et nom, à droite « Installer » (contour) et le bouton de thème (fantôme, icône). Plusieurs écrans : barre latérale à partir de 900 px (éléments 36 px, actif sur `--accent`), onglets en bas sur téléphone (5 au plus). Un seul écran : colonne centrée de 720 px.
11. **Thème** : les six applis ont le clair, le sombre et le bouton `#bouton-theme` à trois états (clé `skazy-outils:theme`, `darkreader-lock`).
12. **Icônes** : Lucide 16 px dans les boutons ; plus d’emoji.
13. **États** : réussite, attention, erreur en teinte douce (fond 10 %, texte de la couleur), comme le bouton destructif shadcn ; une alerte = bloc shadcn `Alert` (bordure, icône, titre, description).
14. **Pied de page** : une ligne atténuée, même formule partout (« Vos données restent sur cet appareil »).

## Corrections par appli

### Hometastic
- Jetons de la charte crème remplacés par le socle ; bleu nuit en `--primary`.
- Champs ramenés à 36/44 px, rayon 8 px ; boutons pilules en boutons shadcn.
- « Devise » et autres choix exclusifs en onglets shadcn.
- « Restaurer une sauvegarde » en bouton fantôme.
- Titres DM Sans 800 en Geist 600.

### Fournée
- Fraunces et Figtree remplacés par Geist ; titres en 600.
- Surtitres « FOURNÉE », « CE SOIR · 19 H 30 », « SESSION PRÉVUE », « LUN. », « MIDI », « SOIR » en casse de phrase atténuée ; surtitre « Fournée » retiré au-dessus du titre (le nom est déjà dans l’en-tête).
- Cartes « Ce soir » et « Session » sans dégradé ni filet : cartes standard, l’état porté par une icône et un badge.
- Compteurs (repas couverts, portions, articles) en cartes de statistique shadcn : libellé atténué puis valeur 24 px 600.
- « Ajouter un plat » en bouton contour ; sélecteur « Foyer » en groupe − 2 +.

### Tea Time
- Nunito remplacée par Geist ; bouton en relief remplacé par le bouton principal plat ; couleur de marque vert thé (la sarcelle se confondait avec le bleu pétrole d’Horizon).
- Carte d’accueil sans halo ni dégradé.
- Niveaux A1-C2 : badge doux au lieu des blocs saturés (le violet B2 devient bleu) ; onglet de niveau choisi et badges pas encore gagnés lisibles (contraste AA).
- Bouton de thème déplacé dans l’en-tête, en icône, comme les autres applis.
- Barre latérale : élément actif neutre (`--accent`) et 500.

### Piscine
- Police système remplacée par Geist auto-hébergée (CSP inchangée : `font-src 'self'`).
- En-tête ajouté : icône d’appli, nom, bouton de thème.
- Interrupteur « Mode avancé » au format shadcn ; replis « Calculer le volume » et « Précautions » en accordéon avec chevron.
- Unités collées aux champs en groupe de champ shadcn ; résultat en `Alert`.
- « Réinitialiser » en bouton contour 8 px.

### Bacchus
- `lang="fr"`, zoom rendu (suppression de `maximum-scale=1, user-scalable=no`), titre et description de page, icône d’appli au lieu de l’emoji.
- Thème sombre et bouton de thème ajoutés (socle et `darkreader-lock`).
- Cartes grises remplacées par des cartes shadcn ; « Homme / Femme » en onglets ; préréglages en boutons contour avec icônes Lucide (bière, vin, verre) au lieu des emoji.
- « Supprimer » en bouton fantôme destructif avec icône corbeille ; « Ajouter une boisson » en bouton principal.
- Taux estimé avec un badge d’état (sous le seuil / au-dessus) au lieu d’un chiffre vert ; avertissement en `Alert` au lieu d’un texte rouge.
- Nombres à la française : « 0,15 g/L/h », « 0,5 g/L », « 2 h 35 ».

### Horizon
- Manrope remplacée par Geist ; pilules cyan en boutons shadcn ; icône du thème système en demi-cercle (règle commune), plus l’ordinateur.
- Navigation : barre latérale à partir de 900 px, onglets en bas sur téléphone (Aujourd’hui, Exercices, Respirer, Bilan, Poste) et Réglages en icône dans l’en-tête : fini les trois lignes de pilules.
- Surtitres « PROCHAIN RAPPEL », « MA JOURNÉE » en casse de phrase.
- « Prochain rappel » sorti de sa carte imbriquée.
- Un seul « Installer » : celui de l’en-tête est masqué tant que la carte d’accueil (qui a le sien) est affichée.

## Ce qui ne change pas

Le contenu, les parcours et la logique ; les illustrations (tuiles Fluent de Hometastic, médaillons d’Horizon, avatar d’Emma) ; les couleurs de données ; les règles d’accessibilité, de typographie française et de thème de chaque dépôt (les `AGENTS.md` seront mis à jour : la charte propre à chaque appli devient le socle commun plus une couleur de marque).

## Application (1er décembre 2026)

Toutes les corrections ci-dessus sont appliquées dans les dossiers locaux, **sans commit ni publication**.

| Appli | Fichiers touchés | Vérifié |
|---|---|---|
| Hometastic | `src/styles/` (socle, `nid.css`, `app.css`), `main.tsx`, `BoutonTheme.tsx`, `index.html`, `package.json`, `AGENTS.md`, `docs/DECISIONS.md` (n° 73) | `npm run check` (83 tests), e2e axe des écrans 8/8 ; e2e complet 32/35 avant la correction du rouge, les 3 échecs (contraste de « Supprimer ») corrigés puis revérifiés |
| Fournée | `src/styles/` (socle et toutes les feuilles), `main.tsx`, `Semaine.tsx`, `BoutonTheme.tsx`, `app/theme.ts`, `index.html`, `package.json`, 3 tests e2e (police, fond du thème), `AGENTS.md` | `npm run check` (195 tests), e2e complet 122/122 |
| Tea Time | `src/styles.css`, `src/socle-shadcn.css`, `main.tsx`, `App.tsx`, `Icon.tsx`, poids en ligne des jeux, `package.json`, `README.md` | build, `tsc`, axe AA sur 7 écrans en clair et sombre |
| Piscine | `index.html`, `mode.js`, `page.js`, `socle-shadcn.css`, `polices/`, liste blanche du workflow, `README.md` | axe AA en clair et sombre, 1440 et 390 px |
| Bacchus | `index.html`, `src/main.css`, `src/main.tsx`, `src/App.tsx`, `src/socle-shadcn.css`, `package.json`, `README.md` | build, lint, axe AA en clair et sombre |
| Horizon | `src/styles.css`, `src/app.css`, `src/socle-shadcn.css`, `main.ts`, `index.html`, `package.json`, `AGENTS.md` | build, tests (11), axe AA sur les 6 écrans |

Planches : `harmonisation-avant-apres-1440.png` et `harmonisation-avant-apres-390.png` (versions en ligne, puis versions locales).

Non vérifié : les écrans secondaires de Hometastic et Fournée hors de leurs suites e2e, les feuilles et dialogues ouverts, Brave sur iPhone (Dark Reader) ailleurs que dans les tests WebKit de Fournée.

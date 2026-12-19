# Design des projets perso

Règles d’interface de tous les projets perso publiés sur https://gharel.github.io (les six applis de la page perso et les suivants). Elles s’appuient sur deux références :

- **https://ui.shadcn.com** pour l’application elle-même (écrans, contrôles, navigation), par le socle commun `socle/socle-shadcn.css` ;
- **le skill taste** (`www/.claude/skills/taste`) pour les textes, les interdits et les contrôles, et en entier pour une page vitrine.

Le socle commun est en place depuis le 1er décembre 2026 (audit : `docs/harmonisation-shadcn.md`).

## 1. Quelle référence pour quoi

| Ce qu’on fait | Référence | Ce qui s’applique |
|---|---|---|
| Les écrans de l’application | shadcn/ui, par le socle | Tout ce fichier |
| Les textes de l’application | skill taste, `references/copy.md` et `copy-voice.md` | Titres qui nomment la chose, boutons « verbe + objet », un fait une seule fois, aucun faux avis ni chiffre inventé, aucun texte bouche-trou, pas de légende sous une image |
| Une page vitrine du projet (présenter l’app, la faire installer) | skill taste en entier, type `software` | Plan par écrans, héros, entrée animée, contrôle `gate.mjs` jusqu’à `GATE: PASS` |
| Les icônes | skill taste, `references/icons.md` | Vraies icônes : Lucide au trait pour l’interface, logos réels pour les marques citées, jamais une icône dessinée qui imite un logo |

Du skill taste, l’application ne prend **pas** : héros plein écran, une section par écran, moments, photographies d’ambiance, effets et fonds. Une app est un outil : on y entre pour agir, pas pour lire une page.

## 2. Démarrer un nouveau projet

1. Suivre le parcours habituel : benchmark, plan, maquette HTML, `AGENTS.md`, puis dépôt GitHub seulement après validation.
2. Copier `socle/socle-shadcn.css` dans le projet (`src/styles/` ou à la racine pour une page sans build), **sans le modifier** : toute évolution se fait ici, puis se recopie dans chaque appli (vérifier avec `cmp`).
3. Charger la police (§ 4) et importer le socle **avant** les styles de l’appli.
4. Poser la couleur de marque (§ 3.2), puis les couleurs de données éventuelles. Aucune autre couleur écrite en dur.
5. Monter la coque (§ 7) et le thème commun (§ 8).
6. Écrire les écrans avec les composants du socle (§ 6) ; les textes avec les règles de copie du skill taste.
7. Vérifier (§ 10), puis lancer `node .claude/skills/taste/scripts/copy-lint.mjs <page> --kind software` sur les textes.

## 3. Couleurs : la charte

### 3.1 Neutres (shadcn, base « neutral », oklch)

| Jeton | Clair | Sombre | Usage |
|---|---|---|---|
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` | Fond de page |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Texte |
| `--card` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | Cartes |
| `--muted`, `--secondary`, `--accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Fonds doux, survol, bouton secondaire |
| `--muted-foreground` | `oklch(0.52 0 0)` | `oklch(0.708 0 0)` | Texte secondaire |
| `--border` | `oklch(0.922 0 0)` | blanc à 10 % | Bordures décoratives |
| `--input` | `oklch(0.64 0 0)` | `oklch(0.52 0 0)` | Bordure des champs et des boutons contour |
| `--sidebar`, `--sidebar-accent` | `oklch(0.985 0 0)`, `oklch(0.955 0 0)` | `oklch(0.175 0 0)`, `oklch(0.269 0 0)` | Barre latérale |
| `--theme-color` | `#ffffff` | `#0a0a0a` | `<meta name="theme-color">` (en hexadécimal) |

Trois écarts voulus à shadcn, pour l’AA : `--muted-foreground` et `--input` plus foncés (texte 4,5:1, bordure de contrôle 3:1) et `--destructive` en red-700.

### 3.2 Couleur de marque : une par projet

Chaque projet ne pose que deux jetons ; le socle en tire `--primary`, `--ring` et `--primary-soft` :

```css
:root {
  --marque: oklch(0.5 C H);        /* clair : texte blanc dessus à 5,5:1 au moins */
  --marque-sombre: oklch(0.8 C H); /* sombre : texte presque noir dessus à 9:1 */
}
```

Même clarté pour tous (0,5 en clair, 0,8 en sombre), seule la teinte H change ; C est la plus forte saturation que l’écran sait afficher pour cette teinte, plafonnée à 0,14. Teintes déjà prises :

| Projet | Teinte | Clair | Sombre |
|---|---|---|---|
| Fournée | terracotta, 45 | `oklch(0.5 0.131 45)` · `#9d4515` | `oklch(0.8 0.112 45)` |
| Tea Time | vert thé, 155 | `oklch(0.5 0.112 155)` · `#1b7546` | `oklch(0.8 0.12 155)` |
| Horizon | bleu pétrole, 200 | `oklch(0.5 0.077 200)` · `#1b7075` | `oklch(0.8 0.12 200)` |
| Piscine | azur, 230 | `oklch(0.5 0.09 230)` · `#1b6c8d` | `oklch(0.8 0.116 230)` |
| Hometastic | bleu nuit validé | `#22416a` (exception gardée) | `oklch(0.8 0.092 262)` |
| Bacchus | bordeaux, 5 | `oklch(0.5 0.14 5)` · `#a13958` | `oklch(0.8 0.11 5)` |
| Clean | olive, 120 | `oklch(0.5 0.118 120)` · `#5b6c02` | `oklch(0.8 0.14 120)` |
| Verdict | ambre, 75 | `oklch(0.5 0.104 75)` · `#855904` | `oklch(0.8 0.14 75)` |
| Motifs | bois de fer, 55 (exception validée, peu saturée) | `oklch(0.5 0.06 55)` · `#7e5a42` | `oklch(0.8 0.06 55)` |
| Acro | framboise, 340 | `oklch(0.5 0.139 340)` · `#953e7c` | `oklch(0.8 0.139 340)` |
| Fonte | bleu franc, 250 | `oklch(0.5 0.14 250)` · `#0465af` | `oklch(0.8 0.104 250)` |
| Set | aqua, 178 | `oklch(0.5 0.092 178)` · `#007463` | `oklch(0.8 0.14 178)` |
| Boussole | moutarde, 92 (17° de Verdict ; à 5° de Reflet, choisies le même jour) | `oklch(0.5 0.102 92)` · `#786101` | `oklch(0.8 0.14 92)` |
| Reflet | laiton, 97 (écart validé : 22° de Verdict) | `oklch(0.5 0.103 97)` · `#746300` | `oklch(0.8 0.14 97)` |
| Braise | rouge braise, 22 (écart validé : 17° de Bacchus) | `oklch(0.5 0.14 22)` · `#a43a3d` | `oklch(0.8 0.1 22)` |
| Quintet | vert fougère, 137 (écart validé avec la maquette : 17° de Clean, 18° de Tea Time) | `oklch(0.5 0.12 137)` · `#3f7031` | `oklch(0.8 0.14 137)` |
| Jarvis | cyan, 215 (à 15° de Horizon et de Piscine : écart à valider, choisi en autonomie le 19 décembre 2026) | `oklch(0.5 0.088 215)` · `#016f82` | `oklch(0.8 0.14 215)` |
| Escale | corail, 33 (à 11° de Braise et de Fournée : écart accepté par l’utilisateur au choix de l’icône, 19 décembre 2026) | `oklch(0.5 0.13 33)` · `#a0412e` | `oklch(0.8 0.1 33)` |
| Cortex | noir du socle, sans teinte (exception validée) | `#171717` | `#e5e5e5` |

Un nouveau projet prend une teinte à **25° au moins** des teintes ci-dessus (il n’en reste presque plus : valider l’écart) et **jamais de violet ni de lavande** (teintes 280 à 330, règle du skill taste). La couleur de marque sert aux boutons principaux, au lien, à l’anneau de focus, à l’icône de l’onglet actif et au fond de l’icône d’appli ; jamais en aplat de fond de page ni en dégradé.

### 3.3 États

| Jeton | Clair | Sombre | Fond doux |
|---|---|---|---|
| `--success` | `oklch(0.5 0.12 150)` | `oklch(0.78 0.13 150)` | `--success-soft` |
| `--warning` | `oklch(0.52 0.11 65)` | `oklch(0.82 0.12 75)` | `--warning-soft` |
| `--destructive` | `oklch(0.505 0.213 27.518)` | `oklch(0.704 0.191 22.216)` | `--destructive-soft` |

Un état s’affiche en **teinte douce** (fond 10 à 16 %, texte de la couleur), jamais en aplat saturé : badge, bouton destructif, alerte.

### 3.4 Couleurs de données

Les couleurs qui portent une information (membres d’un foyer, rythmes d’Horizon, recettes, niveaux CECRL) restent propres à chaque projet, en jetons, définies en clair et en sombre. Sur un fond doux, le texte se prend à `color-mix(in oklch, <couleur> 55%, var(--foreground))` pour tenir 4,5:1 dans les deux thèmes. Une couleur n’est jamais la seule information (nom, initiale ou icône à côté).

## 4. Typographie

### 4.1 Police

**Inter**, choisie le 1er décembre 2026 pour sa sobriété (planche `docs/polices-candidates.png` : Inter, police du système, Public Sans, Source Sans 3 ; Geist avant). Variable (100 à 900), auto-hébergée :

- projet avec build : `npm install @fontsource-variable/inter`, puis `import '@fontsource-variable/inter';` avant le socle ;
- page sans build : les fichiers `inter-latin-wght-normal.woff2` et `inter-latin-ext-wght-normal.woff2` dans un dossier `polices/` du site, déclarés par deux `@font-face` (famille `Inter Variable`, `font-display: swap`, plages latines de fontsource), comme dans Piscine.

Le socle la nomme dans `--font-sans` (`'Inter Variable', 'Inter', system-ui, …`). Toujours : une seule famille, aucune requête vers Google Fonts à l’exécution, sous-ensembles latins seulement (cache hors ligne), apostrophe ’ vérifiée avant d’adopter une autre police.

### 4.2 Échelle

| Rôle | Taille | Graisse | Autre |
|---|---|---|---|
| Titre d’écran (`h1`) | 24 px, 30 px dès 640 px | 600 | interlettrage −0,025 em |
| Titre de section (`h2`) | 18 px | 600 | |
| Titre de carte | 16 px | 600 | |
| Texte | 16 px (téléphone), 14 à 15 px (outil de bureau) | 400 | interligne 1,5 |
| Bouton, libellé de champ, onglet | 14 px | 500 | |
| Badge, note, aide | 12 à 13 px | 400 à 500 | `--muted-foreground` |
| Valeurs chiffrées | selon le rôle | 600 | `font-variant-numeric: tabular-nums` |

Jamais plus de 600. Casse de phrase partout : **aucun surtitre en capitales**, aucun interlettrage élargi. Typographie française : ’, « », espace insécable avant `: ; ! ? » %` et entre un nombre et son unité (« 2 h 35 », « 0,5 g/L »), décimales à virgule.

## 5. Formes et tailles

| Élément | Valeur |
|---|---|
| Hauteur des contrôles | 36 px à la souris (petit 32 px), 44 px au doigt pour toutes les tailles (`pointer: coarse`) |
| Rayon des contrôles (boutons, champs, onglets) | 8 px (`--radius-md`) |
| Rayon des cartes, dialogues, tuiles | 14 px (`--radius-xl`) |
| Rayon des pastilles et badges | 12 px, jamais 999px (une pastille sur deux lignes reste un rectangle arrondi) |
| Marge intérieure d’une carte | 24 px, 16 px sous 640 px (`--card-p`) |
| Ombres | `--shadow-xs` sous les champs et boutons contour, `--shadow-sm` sous les cartes, rien d’autre |
| Bordures | 1 px, `--border` (cartes) ou `--input` (contrôles) |

## 6. Composants

Le socle fournit des classes `ui-*` à utiliser telles quelles dans un nouveau projet (les six applis existantes ont gardé leurs noms de classes, alignés sur les mêmes valeurs).

| Classe | Équivalent shadcn | Variantes |
|---|---|---|
| `ui-btn` | Button | `--secondary`, `--outline`, `--ghost`, `--destructive`, `--link`, `--sm`, `--lg`, `--icon`, `--block` |
| `ui-input`, `ui-select`, `ui-textarea`, `ui-label`, `ui-field` | Input, Select, Textarea, Label, Field | `aria-invalid="true"` pour l’erreur |
| `ui-card`, `__header`, `__title`, `__description` | Card | |
| `ui-badge` | Badge | `--secondary`, `--outline`, `--success`, `--warning`, `--destructive` |
| `ui-tabs`, `ui-tabs__trigger` | Tabs, ToggleGroup | élément actif par `aria-selected`, `aria-pressed`, `aria-checked` ou `:checked` |
| `ui-switch` | Switch | sur `<input type="checkbox" role="switch">` |
| `ui-alert`, `__title`, `__description` | Alert | `--destructive` |
| `ui-appbar`, `__brand`, `__icon`, `__actions`, `ui-note`, `ui-separator` | (coque) | |

Règles d’usage : un seul bouton principal par zone ; les autres en contour ou fantôme. Un choix exclusif de 2 à 4 options = onglets, pas des boutons pleins. Un repli = accordéon (libellé à gauche, chevron à droite). Pas de carte dans une carte, pas de dégradé, pas de filet coloré sur le bord d’une carte (sauf une couleur de données qui identifie un élément, comme une recette).

## 7. Coque et navigation

- **Barre du haut** de 56 px : icône d’appli 28 px et nom en 16 px 600 à gauche ; à droite « Installer » (contour, petit) puis le bouton de thème (fantôme, icône).
- **Icône d’appli, d’une seule couleur** : un carré arrondi (rayon 14 sur 64) de la couleur de marque et un dessin plein **blanc**, sans deuxième teinte (une découpe se fait dans la couleur de la tuile). Source unique : `socle/icones/<appli>.svg`, reprise telle quelle pour le favicon, les icônes installables et la page perso ; dans l’interface, le dessin prend `--primary-foreground` pour rester lisible en sombre.
- **Icône iPhone (`apple-touch-icon`)** : toujours générée par `@vite-pwa/assets-generator` (preset `minimal2023Preset`, `apple` avec `padding: 0.1` et `resizeOptions: { background: <couleur de marque> }`, source = l’SVG de l’icône), jamais par un script maison ni avec Pillow/sharp seul. Le PNG obtenu est à **palette** (7 à 9 couleurs) et reste en couleur sur l’écran d’accueil de l’iPhone ; un PNG en couleurs complètes est passé en noir par le mode d’icônes « Sombre » d’iOS (constaté le 2026-12-08 sur 7 applis). Vérifier : `Image.open(f).mode == 'P'`.
- **Plusieurs écrans** : barre latérale de 240 px à partir de 900 px (éléments de 36 px, actif sur `--sidebar-accent`), onglets en bas sur téléphone (5 au plus, icône de l’actif dans la couleur de marque, zones sûres `env(safe-area-inset-*)`). Un écran de plus va dans l’en-tête en icône (Réglages).
- **Un seul écran** : colonne centrée (720 px pour un formulaire, 1100 px pour un tableau de bord).
- **Pied** : une ligne atténuée, « Vos données restent sur cet appareil. » quand c’est vrai.

## 8. Thème clair et sombre

Règle commune aux outils de gharel.github.io : clé `skazy-outils:theme` (`"light"` ou `"dark"`, rien = système) lue par un script du `<head>` avant l’affichage, `data-theme` sur `<html>`, bouton `#bouton-theme` à trois états (icônes demi-cercle, soleil, lune ; nom exact « Thème : celui du système. Changer de thème »), événements `storage` et `pageshow`. `<meta name="color-scheme" content="light dark">` suivi de `<meta name="darkreader-lock">` contre le mode nuit de Brave sur iPhone. `theme-color` lu dans `--theme-color`.

## 9. Mouvement

Transitions de couleur de 150 ms (`--duree`, `--ease`) sur les boutons, champs et onglets ; aucun déplacement au survol dans l’app ; tout s’arrête sous `prefers-reduced-motion`. Les micro-animations du skill taste (élévation de 2 px, zoom de photo) sont réservées à la page vitrine.

## 10. Vérifier

- Clair et sombre, à 360, 390, 820 et 1440 px : aucun défilement horizontal, aucun texte coupé.
- axe-core (WCAG 2.2 AA) sans violation sur chaque écran, dans les deux thèmes.
- Clavier : focus visible (anneau de 2 px de la couleur de marque), une seule `h1` par écran.
- Cibles de 44 px au doigt.
- Pour un souci de couleurs sur téléphone : Brave sur iPhone d’abord (Dark Reader injecté dans Playwright WebKit).
- Textes : `copy-lint.mjs` du skill taste ; page vitrine : `gate.mjs` du skill taste.

## 11. Jamais

- La charte « gh. » de la page perso dans une app (jugée moche le 25 novembre 2026).
- Une deuxième police, une graisse au-delà de 600, des capitales décoratives.
- Une couleur écrite en dur hors des jetons ; du violet ou de la lavande ; un dégradé.
- Un rayon de 999px ; un bouton en relief ; une ombre portée forte.
- Des emoji dans l’interface ; une icône dessinée qui imite un logo.
- Une ressource distante à l’exécution (polices, icônes, scripts).
- Un faux avis, un chiffre inventé, un texte bouche-trou.

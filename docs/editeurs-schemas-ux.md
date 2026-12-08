# Éditeurs de schémas : analyse UX (Acro, Braise, Fonte)

8 décembre 2026. Les trois applis ont le même éditeur dans la fiche :
- Acro : `src/components/EditeurPose.tsx`
- Braise : `src/app/EditeurSchema.tsx`
- Fonte : `src/app/EditeurMannequin.tsx`

On y fait pivoter les membres, déplacer et tourner les personnes, tourner la tête. On y règle aussi les amplitudes, les calques, la vue et les équipements. Ce document compare les trois éditeurs et propose une interface commune.

## Déjà fait le 8 décembre 2026

- **Dessin à côté des réglages** dans les trois. Sur ordinateur, le dessin est à gauche et reste visible (sticky), les réglages sont à droite. La page s’élargit pendant la retouche dans Braise et dans Fonte.
- **Éditeur à la place du schéma dans Acro** : le schéma et ses outils ne sont plus séparés.
- **Bouton « Défaut »** dans les trois : les personnes repassent debout, de profil, sans toucher aux équipements. Le geste s’annule comme les autres.
- **Schémas pleine largeur sur téléphone et plus grands sur ordinateur.** Acro ne bride plus le schéma à 320 px ; Braise passe de 240 à 560 px. Dans Fonte, le mannequin est cadré autour de lui au lieu du repère 1024 × 768 entier, et un bouton « Recadrer » est ajouté.
- **Buste de profil dans Fonte** : il ne dépasse plus sous le bassin ni au-dessus des épaules (dans l’appli et dans `mannequin.py`).

## Écarts entre les trois éditeurs

| Aspect | Acro | Braise | Fonte |
|---|---|---|---|
| Défaire, refaire | Icônes « Annuler », « Rétablir » (confusion avec l’« Annuler » qui quitte) | Icônes « Annuler le dernier geste », « Rétablir » | Boutons « Annuler le geste », « Rétablir » |
| Choix de l’articulation | Une liste de 26 entrées « Rôle · Articulation » | Onglets de personne + liste | Liste (une seule personne) |
| Clic sur un calque | Choisit la personne et l’articulation | Choisit la personne | Ne choisit que l’équipement |
| Calques | Deux listes (personnes, parties), équipements à part | Une liste avec les équipements | Une liste avec les équipements |
| Ajouter un équipement | Un bouton par type | Liste + « Ajouter » | Liste + « Ajouter » (« Accessoires ») |
| Rotation (R) | Équipement choisi, sinon personne | Toujours la personne | Toujours la personne (sauf « Tourner l’haltère ») |
| Enregistrer | Désactivé sans changement, retouche retirée si identique, message | Toujours actif, aucun message | Toujours actif, message |
| Outils en plus | Grille, aimant, membres liés, miroir, aperçu, gabarits, recadrer | Aucun | Recadrer, « Le ventre est de l’autre côté » |

## Problèmes, du plus gênant au moins gênant

1. **Cibles trop petites au doigt.**
   - Les points font 2 à 4 px à l’écran.
   - Dans Fonte, la tolérance de toucher vaut environ 9 px à 320 px de large.
   - Les poignées des équipements font 6 à 11 px.
   - La règle du projet est de 44 px au doigt.
2. **Le point saute sous le doigt.** Au premier mouvement, l’articulation se place sous le doigt et le doigt la cache.
3. **Amplitudes bornées en silence.**
   - Le geste s’arrête à la limite sans rien dire.
   - L’alerte rouge n’est pas cliquable.
   - De face et de dessus, rien n’indique que les amplitudes ne sont pas mesurées.
4. **Sur téléphone, le dessin sort de l’écran** dès qu’on règle un calque ou un équipement, et « Enregistrer » est tout en bas.
5. **Vocabulaire différent pour les mêmes actions** : Équipements ou Accessoires, numéros ou proche/éloigné, majuscules variables, « Le ventre est de l’autre côté ».
6. **Acro : 11 boutons-icônes sans libellé visible**, et « Vue miroir » désigne deux actions différentes.
7. **Ouverture et fermeture** : ni défilement vers l’éditeur, ni focus, ni confirmation quand on quitte avec des changements.

## Interface commune proposée

1. **Barre du haut, même ordre partout** :
   - « Défaire » et « Refaire », libellés visibles (« Annuler » sert seulement à quitter) ;
   - puis la vue Profil, Face ou Dessus ;
   - puis « Défaut » et « Recadrer ».
2. **Téléphone** :
   - dessin sticky en haut, limité à 42 % de la hauteur ;
   - sous le dessin, une ligne d’état (« Voltige · Genou proche · 112° ») ;
   - des onglets Personne, Calques, Équipements et Options, un seul ouvert à la fois ;
   - en bas, une barre fixe Enregistrer, Annuler, puis « ⋯ » pour revenir à l’origine.
3. **Ordinateur** : déjà en place. Il reste à rendre la barre d’actions sticky dans la colonne de droite.
4. **Toucher** :
   - tolérance calculée en pixels d’écran, 22 px de rayon ;
   - points d’au moins 6 px ;
   - poignées d’au moins 12 px ;
   - décalage entre le doigt et le point gardé pendant le glissement.
5. **Butées visibles** :
   - message « Amplitude atteinte : genou proche (165°) » dans la ligne d’état, avec un halo rouge bref et une annonce pour les lecteurs d’écran ;
   - alerte cliquable, qui choisit l’articulation, et bouton « Ramener dans l’amplitude ».
6. **Vocabulaire unique, en casse de phrase** :
   - « Équipements » partout ;
   - proche et éloigné de profil, gauche et droite de face ;
   - « Bassin (déplace la personne) » ;
   - « Tourner de 15° à gauche » ;
   - « Tourner la tête vers l’arrière » ;
   - « Inverser le sens du corps » à la place de « Le ventre est de l’autre côté ».
7. **Calques** :
   - une seule liste, équipements compris ;
   - une pastille et une initiale par personne ;
   - un clic choisit la personne et l’articulation, ou l’équipement.
8. **Équipements** :
   - un bouton « + Type » par équipement (comme Acro) ;
   - l’équipement ajouté est choisi ;
   - Tourner, Retourner et Retirer selon le choix ;
   - R tourne ce qui est choisi.
9. **Enregistrer** :
   - désactivé sans changement ;
   - retouche retirée si le dessin redevient l’original ;
   - message de confirmation partout ;
   - confirmation avant de quitter avec des changements.
10. **Clavier commun** :
    - flèches de 1 % du cadre, 5 % avec Maj ;
    - `[` et `]` pour l’articulation précédente ou suivante ;
    - Échap désélectionne ;
    - Suppr retire l’équipement ;
    - R et Maj+R tournent ;
    - Ctrl+Z et Ctrl+Maj+Z défont et refont.
11. **Ouverture et fermeture** : à l’ouverture, défilement et focus sur le dessin ; à la fermeture, focus rendu au bouton « Retoucher ».
12. **Code commun** : sélection, glisser, tolérance et butées dans un module maître copié dans chaque appli, sur le modèle de `socle/socle-shadcn.css`. Fait le 8 décembre 2026 : `socle/editeur-schema.ts`.

## Ordre conseillé

1. Toucher et butées (points 4 et 5) : c’est ce qui gêne le plus sur téléphone.
2. Disposition téléphone à onglets et barre d’actions fixe (points 2 et 3).
3. Vocabulaire, calques, équipements et rotation (points 6 à 8).
4. Enregistrement, clavier, ouverture et module commun (points 9 à 12).

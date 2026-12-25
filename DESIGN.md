# AfrikaBnB — Design system « Woezon »

Direction artistique (remplace « Lagune », vague 2). Ce document est la référence : toute nouvelle
interface prend ses valeurs dans les jetons de `src/index.css`, jamais en dur.

## 1. Idée

**« Woezon », bienvenue en éwé, aux couleurs du drapeau togolais.** L'accueil est coupé en deux :
un panneau jaune (titre et recherche) contre une photo de Lomé, posés sur une bande verte où le
mot défile, l'étoile blanche sur carré rouge entre chaque répétition.

- Signes de marque : **les aplats vert et jaune**, **l'étoile blanche sur rouge** (accueil, logo),
  **l'étiquette de prix jaune** posée sur la photo.
- Le logo est `afrikabnb` en bas de casse, précédé d'un « a » à panse rouge étoilée et fût vert, sur
  carré jaune. Le nom revient en jaune et en pleine largeur au pied de page.
- **L'ergonomie d'Airbnb, jamais son apparence.** On garde les parcours connus (chercher par
  lieu, dates, voyageurs ; filtrer ; réserver à côté des photos). On change toutes les formes :

| Airbnb | AfrikaBnB |
| --- | --- |
| Capsule de recherche | Phrase à compléter : « Je vais à… à ces dates… avec… » |
| Rangée d'icônes de catégories | Liste de mots, à gauche des annonces |
| Photo carrée arrondie, texte dessous | Carte en aplat vert, jaune ou blanc, lieu en grand |
| Cœur, points de défilement, étoile de note | Marque-page, segments, « 4/5 (1) » |
| Mosaïque d'une grande et quatre petites photos | Bandes verticales, celle survolée s'ouvre |
| Capsule avatar + menu, en-tête blanc | En-tête vert, bouton texte « Menu » |

- Afrique contemporaine, **sans motif « tribal »** ni wax en décor.
- Mode d'usage : l'accueil persuade ; le reste de l'app sert une tâche (chercher, réserver,
  gérer) : précision et lisibilité avant l'effet.

## 2. Couleurs (jetons sémantiques)

| Jeton | Clair | Sombre | Usage |
| --- | --- | --- | --- |
| `--color-togo-green` | `#006a4e` | idem | aplat de marque : en-tête, bande d'accueil, fiche, cartes, pied de page |
| `--color-togo-yellow` | `#ffce00` | idem | panneau d'accueil, cartes, prix, catégorie active, logo (texte encre dessus) |
| `--color-togo-red` | `#d21034` | idem | carré de l'étoile (accueil, logo) |
| `--color-ink` | `#101512` | idem | texte sur jaune |
| `--color-bg` | `#e8f2eb` | `#05241a` | fond de page |
| `--color-surface` | `#ffffff` | `#0a3527` | panneaux, cartes, champs |
| `--color-surface-2` | `#d8e8de` | `#114534` | survols, zones tonales |
| `--color-surface-3` | `#c5dacd` | `#1a5641` | étoiles vides, images absentes |
| `--color-text` | `#0c1f17` | `#f1f8f4` | texte courant (≥ 10:1 hors surface-3) |
| `--color-text-muted` | `#3d5147` | `#b4cdc0` | texte secondaire (≥ 5:1) |
| `--color-text-subtle` | `#4d6157` | `#97b3a5` | placeholders, indices (≥ 4,8:1 ; pas sur surface-3 en sombre) |
| `--color-border` | `#bcd2c4` | `#1e5441` | séparateurs discrets |
| `--color-border-strong` | `#5d766a` | `#75998a` | contours de champs (≥ 3:1) |
| `--color-primary` | `#006a4e` | `#ffce00` | action principale, liens, focus |
| `--color-on-primary` | `#ffffff` | `#101512` | texte sur primaire (6,6:1 / 12,4:1) |
| `--color-primary-soft` | `#cfe6d9` | `#1a5641` | sélection, pastilles, états vides |
| `--color-accent-warm` | `#d21034` | `#ff7387` | rouge du drapeau : étoiles des avis, favori enregistré |
| `--color-success-*`, `--color-warning-*`, `--color-danger*` | | | statuts, alertes |

Règles :
- **Le vert et le jaune signent. Le vert agit en clair, le jaune en sombre.** Le jaune n'est jamais une couleur de texte sur
  fond clair (contraste insuffisant) : il sert d'aplat sous de l'encre, ou de texte sur le vert.
- Le rouge reste une petite touche : étoile du drapeau, notes et favoris. Sans lui, vert, jaune
  et étoile évoqueraient le Brésil ; en grand, il évoquerait Airbnb.
- Le texte courant est dans l'encre pleine ; le gris (`muted`) est réservé au secondaire.
- Les surfaces se séparent par un **pas de ton**, pas par une bordure + ombre.
- L'en-tête, l'accueil et le pied de page gardent leurs couleurs dans les deux thèmes.
- Contrastes vérifiés AA (texte ≥ 4,5:1, composants ≥ 3:1) dans les deux thèmes.

> Note marque : `theme-color`, manifeste PWA et icônes reprennent le vert `#006a4e` et le jaune `#ffce00`.

## 3. Thème sombre

- Par défaut : `prefers-color-scheme`. Bouton dans le header : **Clair / Sombre / Système**.
- Le choix est mémorisé dans `localStorage["afrikabnb_theme"]` (`light` | `dark`, absent =
  système), lectures/écritures protégées par try/catch.
- **Pas de flash** : un script inline dans `index.html` pose `data-theme` sur `<html>`
  avant le premier rendu. Les jetons sombres sont déclarés sous
  `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }` et sous
  `:root[data-theme="dark"]`.
- Composant : `src/components/ThemeToggle.jsx` (testé dans `ThemeToggle.test.jsx`).

## 4. Typographie

| Rôle | Police (après consentement) | Repli système (sans consentement) |
| --- | --- | --- |
| Titres `--font-display` | **Bricolage Grotesque** 500–800 (axe optique) | Segoe UI Variable Display, SF Pro (-apple-system), Helvetica Neue |
| Texte `--font-sans` | **Instrument Sans** 400–700 | Segoe UI Variable Text, SF Pro, Helvetica Neue, Arial |

- Google Fonts n'est chargé **qu'après consentement** (`ConsentContext`, inchangé dans
  son principe). Sans consentement, la pile système ci-dessus prend le relais.
- Échelle : `--text-xs` 13 px, `sm` 14, `base` 16, `md` 18, `lg` 22, `xl` 24→30,
  `2xl` 30→44, titre d'accueil 28→64 px, mot « Woezon » en bande défilante.
- Titres : approche −0,015 à −0,03 em, interligne 1,02–1,1, `text-wrap: balance`.
  Texte : 16 px mini, interligne 1,55, 65–75 caractères par ligne.
- Chiffres (prix, dates, notes) en `tabular-nums`.
- Pas de petites capitales espacées ni de surtitre au-dessus des titres.

## 5. Espacements, rayons, ombres

- Échelle 4 px : `--space-1` 4 → `--space-9` 96. Gouttière `--gutter` 16→40 px,
  largeur max `--page-max` 1320 px. Écart entre sections ≥ 96 px sur desktop.
- Rayons : angles nets. Contrôles 6 px (`--radius-pill`, nom historique), champs 4 px
  (`--radius-sm`), panneaux 6 et 8 px (`--radius-md`, `--radius-lg`), **photos sans rayon**.
- Ombres **uniquement pour ce qui flotte** : menus, dialogues, panneaux de
  recherche, widget de réservation collant (`--shadow-md`, `--shadow-lg`). Rien au repos.

## 6. Mouvement

- Durées `--dur-fast` 120 ms, `--dur` 200 ms, `--dur-slow` 360 ms ;
  courbe `--ease-out` = `cubic-bezier(0.16, 1, 0.3, 1)`.
- Moment signature : la ligne « Woezon » défile en continu ; en mouvement réduit, elle
  s'arrête.
- Grille d'annonces : apparition en cascade (45 ms par carte, plafonnée).
- Retour d'interaction : zoom doux des photos au survol, pression des boutons (0,98),
  marque-page qui « bat » une fois, bande de photo qui s'ouvre.
- `prefers-reduced-motion: reduce` coupe animations, transitions et le reflet des squelettes.

## 7. Composants

- **Boutons** : `.btn` + `.btn--primary` (vert plein), `.btn--secondary` (contour fort),
  `.btn--ghost`. Hauteur ≥ 44 px. Les classes historiques (`host-btn`, `account-btn`…)
  suivent la même grammaire.
- **Champs** : contour `--color-border-strong`, rayon 4 px, focus = contour primaire
  + halo 1 px ; erreurs en `--color-danger` avec message texte.
- **Focus** : anneau 2 px `--color-focus`, décalé de 2 px, partout (`:focus-visible`).
- **Cartes d'annonce** : aplat vert (4n+1), jaune (4n+3) ou surface, photo 4:3 sans rayon ;
  lieu en grand, région en petit, note « 4/5 (1) », prix en étiquette jaune sur la photo.
- **Recherche** : phrase à compléter, champs soulignés d'un trait épais. Échap ferme le panneau
  ouvert et rend le focus au champ.
- **Catégories** : liste de mots collante à gauche ; bande défilante sous 900 px.
- **Fenêtres** : en-tête vert, titre à gauche, croix à droite. Aucun contrôle rond (boutons +/−,
  jours du calendrier, avatars, curseurs) ; seuls les boutons radio et indicateurs natifs le restent.
- **Fiche logement** : bandeau vert pleine largeur (titre jaune), photos en bandes qui le chevauchent.
- **Squelettes** (`Skeleton.jsx`) : `ListingGridSkeleton`, `ListSkeleton`,
  `PropertySkeleton`, `ProfileSkeleton`. Un seul `role="status"` avec texte masqué
  (`.sr-only`), formes `aria-hidden`.
- **États vides** (`EmptyState.jsx`) : carré jaune + pictogramme au trait, titre,
  texte, action. Variante `compact`, ton `danger` pour les erreurs.
- **Icônes** (`Icons.jsx`, `CategoryIcons.jsx`) : SVG au trait 1,75, viewBox 24, bouts
  ronds. Aucune icône en caractère Unicode ou emoji.

## 8. Do / Don't

| Faire | Ne pas faire |
| --- | --- |
| Prendre les couleurs dans les jetons | Écrire un hexadécimal dans un composant |
| Une action principale pleine par écran | Multiplier les boutons pleins |
| Photo réelle, grande, créditée | Motifs « africains » décoratifs, clichés |
| Séparer par le ton ou l'espace | Bordure + ombre sur une même carte |
| Titres courts, coupés avant un groupe de mots | Mot coloré/italique dans un titre |
| Squelette de la forme du contenu | Spinner + « Chargement… » |
| Tester les deux thèmes | Contraste vérifié en clair seulement |

## 9. Photo d'accueil et crédit

- « Lomé view » par **Edouard TAMBA**, Unsplash —
  <https://unsplash.com/photos/QpPBoQw9O3U> — licence Unsplash (usage libre, crédit
  apprécié). Crédit discret affiché à l'accueil (« Photo Edouard TAMBA / Unsplash »).
- Fichiers : `public/images/hero-lome-1600.webp` (≈ 155 Ko) et
  `public/images/hero-lome-800.webp` (≈ 37 Ko), WebP générés avec ffmpeg depuis
  `images.unsplash.com/photo-1507975840173-2ea123318205`.
- Chargement : `srcset`/`sizes`, `fetchpriority="high"`, préchargement dans `index.html`.
  Repli : le panneau jaune et la bande « Woezon » seuls si l'image ne charge pas.

## 10. Textes de l'interface (i18n)

Les textes ajoutés par la refonte vivent dans `src/context/translations.design.js`
(espace de noms `ui.*`, 5 langues). `LanguageContext` les fusionne en profondeur avec
`translations.js` au chargement (`mergeTranslations`) ; en cas de collision,
`translations.js` garde la priorité. Un test vérifie que les 5 langues ont les mêmes clés.

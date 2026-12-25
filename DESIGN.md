# AfrikaBnB — Design system « Woezon »

Direction artistique (remplace « Lagune », vague 2). Ce document est la référence : toute nouvelle
interface prend ses valeurs dans les jetons de `src/index.css`, jamais en dur.

## 1. Idée

**« Woezon », bienvenue en éwé, aux couleurs du drapeau togolais.** Le mot défile en jaune sur
le vert du drapeau, l'étoile blanche sur carré rouge entre chaque répétition, et passe au blanc en traversant
une photo carrée de Lomé.

- Signes de marque : **les bandes vert/jaune** (accueil, pied de page), **l'étoile blanche**
  (accueil, logo), **l'étiquette de prix jaune** posée sur la photo.
- Le logo est `afrikabnb` en bas de casse, précédé d'un « a » à panse rouge étoilée et fût vert, sur
  carré jaune. Le nom revient en jaune et en pleine largeur au pied de page.
- **Se distinguer d'Airbnb** : jamais de rouge ou corail comme couleur de marque, pas de
  pilules, pas de rangée d'icônes de catégories, pas de prix en petit sous la photo.
- Afrique contemporaine, **sans motif « tribal »** ni wax en décor.
- Mode d'usage : l'accueil persuade ; le reste de l'app sert une tâche (chercher, réserver,
  gérer) : précision et lisibilité avant l'effet.

## 2. Couleurs (jetons sémantiques)

| Jeton | Clair | Sombre | Usage |
| --- | --- | --- | --- |
| `--color-togo-green` | `#006a4e` | idem | aplat de marque : accueil, pied de page, catégorie active |
| `--color-togo-yellow` | `#ffce00` | idem | mot géant, prix, bouton d'accueil, logo (texte encre dessus) |
| `--color-togo-red` | `#d21034` | idem | carré de l'étoile (accueil, logo) |
| `--color-ink` | `#101512` | idem | texte sur jaune |
| `--color-bg` | `#f4f4f2` | `#12100f` | fond de page |
| `--color-surface` | `#ffffff` | `#1c1917` | panneaux, cartes, champs |
| `--color-surface-2` | `#eaeae7` | `#26221f` | survols, zones tonales |
| `--color-surface-3` | `#dededa` | `#302b27` | étoiles vides, images absentes |
| `--color-text` | `#17110d` | `#f0edea` | texte courant (16:1) |
| `--color-text-muted` | `#57504a` | `#b5aea8` | texte secondaire (≥ 6,5:1) |
| `--color-text-subtle` | `#655d57` | `#9a928b` | placeholders, indices (≥ 5:1) |
| `--color-border` | `#d9d8d4` | `#332e2a` | séparateurs discrets |
| `--color-border-strong` | `#857d77` | `#7d756e` | contours de champs (≥ 3:1) |
| `--color-primary` | `#006a4e` | `#4fbf93` | action principale, liens, focus |
| `--color-on-primary` | `#ffffff` | `#04251a` | texte sur primaire (7,9:1 / 7,2:1) |
| `--color-primary-soft` | `#d9ece4` | `#183a2d` | sélection, pastilles, états vides |
| `--color-accent-warm` | `#d21034` | `#ff7387` | rouge du drapeau : étoiles de notes, cœur favori |
| `--color-success-*`, `--color-warning-*`, `--color-danger*` | | | statuts, alertes |

Règles :
- **Le vert et le jaune signent, le vert agit.** Le jaune n'est jamais une couleur de texte sur
  fond clair (contraste insuffisant) : il sert d'aplat sous de l'encre, ou de texte sur le vert.
- Le rouge reste une petite touche : étoile du drapeau, notes et favoris. Sans lui, vert, jaune
  et étoile évoqueraient le Brésil ; en grand, il évoquerait Airbnb.
- Le texte courant est dans l'encre pleine ; le gris (`muted`) est réservé au secondaire.
- Les surfaces se séparent par un **pas de ton**, pas par une bordure + ombre.
- L'accueil et le pied de page (verts) gardent leurs couleurs dans les deux thèmes.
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
  `2xl` 30→44, titre d'accueil 28→44 px, mot « Woezon » 150→230 px (34vw sur mobile).
- Titres : approche −0,015 à −0,03 em, interligne 1,02–1,1, `text-wrap: balance`.
  Texte : 16 px mini, interligne 1,55, 65–75 caractères par ligne.
- Chiffres (prix, dates, notes) en `tabular-nums`.
- Pas de petites capitales espacées ni de surtitre au-dessus des titres.

## 5. Espacements, rayons, ombres

- Échelle 4 px : `--space-1` 4 → `--space-9` 96. Gouttière `--gutter` 16→40 px,
  largeur max `--page-max` 1320 px. Écart entre sections ≥ 96 px sur desktop.
- Rayons : angles nets. Contrôles 6 px (`--radius-pill`, nom historique), champs 4 px
  (`--radius-sm`), panneaux 6 et 8 px (`--radius-md`, `--radius-lg`), **photos sans rayon**.
- Ombres **uniquement pour ce qui flotte** : menus, dialogues, barre de recherche sur
  l'accueil, widget de réservation collant (`--shadow-md`, `--shadow-lg`). Rien au repos.

## 6. Mouvement

- Durées `--dur-fast` 120 ms, `--dur` 200 ms, `--dur-slow` 360 ms ;
  courbe `--ease-out` = `cubic-bezier(0.16, 1, 0.3, 1)`.
- Moment signature : la ligne « Woezon » défile en continu (48 s la boucle) et change de couleur
  sur la photo ; en mouvement réduit, elle s'arrête.
- Grille d'annonces : apparition en cascade (45 ms par carte, plafonnée).
- Retour d'interaction : zoom doux des photos au survol, pression des boutons (0,98),
  cœur favori qui « bat » une fois.
- `prefers-reduced-motion: reduce` coupe animations, transitions et le reflet des squelettes.

## 7. Composants

- **Boutons** : `.btn` + `.btn--primary` (vert plein), `.btn--secondary` (contour fort),
  `.btn--ghost`. Hauteur ≥ 44 px. Les classes historiques (`host-btn`, `account-btn`…)
  suivent la même grammaire.
- **Champs** : contour `--color-border-strong`, rayon 10 px, focus = contour primaire
  + halo 1 px ; erreurs en `--color-danger` avec message texte.
- **Focus** : anneau 2 px `--color-focus`, décalé de 2 px, partout (`:focus-visible`).
- **Cartes d'annonce** : photo carrée à angles vifs, pas de boîte ni d'ombre ; lieu en titre,
  note avec étoile SVG, prix en étiquette jaune au coin bas gauche de la photo.
- **Squelettes** (`Skeleton.jsx`) : `ListingGridSkeleton`, `ListSkeleton`,
  `PropertySkeleton`, `ProfileSkeleton`. Un seul `role="status"` avec texte masqué
  (`.sr-only`), formes `aria-hidden`.
- **États vides** (`EmptyState.jsx`) : pastille tonale + pictogramme au trait, titre,
  texte, action. Variante `compact`, ton `danger` pour les erreurs.
- **Icônes** (`Icons.jsx`, `CategoryIcons.jsx`) : SVG au trait 1,75, viewBox 24, bouts
  ronds. Aucune icône en caractère Unicode ou emoji.

## 8. Do / Don't

| Faire | Ne pas faire |
| --- | --- |
| Prendre les couleurs dans les jetons | Écrire un hexadécimal dans un composant |
| Une action principale verte par écran | Multiplier les boutons pleins |
| Photo réelle, grande, créditée | Motifs « africains » décoratifs, clichés |
| Séparer par le ton ou l'espace | Bordure + ombre sur une même carte |
| Titres qui tiennent en 2 lignes | Mot coloré/italique dans un titre |
| Squelette de la forme du contenu | Spinner + « Chargement… » |
| Tester les deux thèmes | Contraste vérifié en clair seulement |

## 9. Photo d'accueil et crédit

- « Lomé view » par **Edouard TAMBA**, Unsplash —
  <https://unsplash.com/photos/QpPBoQw9O3U> — licence Unsplash (usage libre, crédit
  apprécié). Crédit discret affiché sous les boutons d'accueil (« Photo Edouard TAMBA / Unsplash »).
- Fichiers : `public/images/hero-lome-1600.webp` (≈ 155 Ko) et
  `public/images/hero-lome-800.webp` (≈ 37 Ko), WebP générés avec ffmpeg depuis
  `images.unsplash.com/photo-1507975840173-2ea123318205`.
- Chargement : `srcset`/`sizes`, `fetchpriority="high"`, préchargement dans `index.html`.
  Repli : l'aplat vert et la ligne « Woezon » seuls si l'image ne charge pas.

## 10. Textes de l'interface (i18n)

Les textes ajoutés par la refonte vivent dans `src/context/translations.design.js`
(espace de noms `ui.*`, 5 langues). `LanguageContext` les fusionne en profondeur avec
`translations.js` au chargement (`mergeTranslations`) ; en cas de collision,
`translations.js` garde la priorité. Un test vérifie que les 5 langues ont les mêmes clés.

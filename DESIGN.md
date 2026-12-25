# Afenyo — Design system « Woezon »

Direction artistique (remplace « Lagune », vague 2). Ce document est la référence : toute nouvelle
interface prend ses valeurs dans les jetons de `src/index.css`, jamais en dur.

## 1. Idée

**« Woezon », bienvenue en éwé.** Un panneau cacao (titre et recherche) face à une photo de Lomé,
puis un bandeau sable où le mot défile entre des étoiles.

- Palette **cacao et mangue**, choisie par le client parmi trois (décembre 2026), après rejet des
  aplats aux couleurs du drapeau puis du vert. Clin d'œil au cacao de la région des Plateaux.
- Recette relevée sur les services en ligne togolais : fond clair, **une seule couleur dominante**, un
  accent par touches. Éviter le jaune et bleu de Yas, le vert de Gozem et tout rose ou corail (Airbnb).
- Le nom **Afenyo** vient de l'éwé *aƒe* (maison) et *nyo* (être bon) : « la bonne maison » (à faire
  relire par un locuteur). Les identifiants techniques gardent l'ancien nom `afrikabnb` (cookie,
  clés de stockage, base, URL Render).
- Le logo est `afenyo` en bas de casse, précédé d'un « a » blanc étoilé à fût mangue, sur carré cacao.
  Le nom revient ton sur ton, en grand, au pied de page.
- **L'ergonomie d'Airbnb, jamais son apparence.** On garde les parcours connus (chercher par
  lieu, dates, voyageurs ; filtrer ; réserver à côté des photos). On change toutes les formes :

| Airbnb | Afenyo |
| --- | --- |
| Capsule de recherche | Phrase à compléter : « Je vais à… à ces dates… avec… » |
| Rangée d'icônes de catégories | Liste de mots, à gauche des annonces |
| Photo carrée arrondie, texte dessous | Carte blanche, lieu en grand au-dessus de la photo |
| Cœur, points de défilement, étoile de note | Marque-page, segments, « 4/5 (1) » |
| Mosaïque d'une grande et quatre petites photos | Bandes verticales, celle survolée s'ouvre |
| Capsule avatar + menu | Liens près du logo, bouton texte « Menu » |

- Afrique contemporaine, **sans motif « tribal »** ni wax en décor.
- Mode d'usage : l'accueil persuade ; le reste de l'app sert une tâche (chercher, réserver,
  gérer) : précision et lisibilité avant l'effet.

## 2. Couleurs (jetons sémantiques)

| Jeton | Clair | Sombre | Usage |
| --- | --- | --- | --- |
| `--color-brand` | `#2f1a12` | `#3a2117` | aplat de marque : panneau d'accueil, pied de page, logo |
| `--color-amber` | `#ff9f1c` | idem | bouton Rechercher, étoiles, logo (texte encre dessus) |
| `--color-ink` | `#24130c` | idem | texte sur mangue |
| `--color-bg` | `#fdfaf6` | `#17100c` | fond de page |
| `--color-surface` | `#ffffff` | `#231812` | panneaux, cartes, champs |
| `--color-surface-2` | `#f7f0e7` | `#30221a` | survols, zones tonales |
| `--color-surface-3` | `#ecdfd0` | `#412f25` | étoiles vides, images absentes |
| `--color-text` | `#24130c` | `#f8f1ea` | texte courant (≥ 9:1) |
| `--color-text-muted` | `#65503f` | `#cdb9aa` | texte secondaire (≥ 5:1) |
| `--color-text-subtle` | `#735d4c` | `#b8a394` | placeholders, indices (≥ 4,5:1) |
| `--color-border` | `#e9ddd0` | `#3e2d23` | séparateurs discrets |
| `--color-border-strong` | `#8f7465` | `#9c8172` | contours de champs (≥ 3:1) |
| `--color-primary` | `#4a2616` | `#ffb454` | action principale, liens, focus |
| `--color-on-primary` | `#ffffff` | `#24130c` | texte sur primaire (6,6:1 / 8,1:1) |
| `--color-primary-soft` | `#fbeedd` | `#4a2f1a` | sélection, pastilles, états vides |
| `--color-success-*`, `--color-warning-*`, `--color-danger*` | | | statuts, alertes |

Règles :
- **Une couleur domine : le cacao.** Un seul grand aplat par écran ; ailleurs, le sable
  (`--color-primary-soft`).
- **La mangue se compte sur les doigts** : une action par écran au plus, jamais en texte sur fond clair.
  En thème sombre, elle porte les actions.
- Pas de vert (hors statut de succès), pas de rouge hors erreurs, pas de cartes de couleurs différentes.
- Le texte courant est dans l'encre pleine ; le gris (`muted`) est réservé au secondaire.
- Les surfaces se séparent par un **pas de ton**, pas par une bordure + ombre.
- Le cacao de marque s'éclaircit un peu en thème sombre ; la mangue ne change pas.
- Contrastes vérifiés AA (texte ≥ 4,5:1, composants ≥ 3:1) dans les deux thèmes.

> Note marque : `theme-color`, manifeste PWA et icônes reprennent le cacao `#2f1a12` et la mangue `#ff9f1c`.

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

- **Boutons** : `.btn` + `.btn--primary` (aplat plein), `.btn--secondary` (contour fort),
  `.btn--ghost`. Hauteur ≥ 44 px. Les classes historiques (`host-btn`, `account-btn`…)
  suivent la même grammaire.
- **Champs** : contour `--color-border-strong`, rayon 4 px, focus = contour primaire
  + halo 1 px ; erreurs en `--color-danger` avec message texte.
- **Focus** : anneau 2 px `--color-focus`, décalé de 2 px, partout (`:focus-visible`).
- **Cartes d'annonce** : fond de surface et filet, photo 4:3 sans rayon ;
  lieu en grand, région en petit, note « 4/5 (1) », prix en étiquette blanche sur la photo.
- **Recherche** : phrase à compléter, champs soulignés d'un trait épais. Échap ferme le panneau
  ouvert et rend le focus au champ.
- **Catégories** : liste de mots collante à gauche ; bande défilante sous 900 px.
- **Fenêtres** : en-tête tonal, titre à gauche, croix à droite. Aucun contrôle rond (boutons +/−,
  jours du calendrier, avatars, curseurs) ; seuls les boutons radio et indicateurs natifs le restent.
- **Fiche logement** : bandeau sable pleine largeur, photos en bandes qui le chevauchent.
- **Squelettes** (`Skeleton.jsx`) : `ListingGridSkeleton`, `ListSkeleton`,
  `PropertySkeleton`, `ProfileSkeleton`. Un seul `role="status"` avec texte masqué
  (`.sr-only`), formes `aria-hidden`.
- **États vides** (`EmptyState.jsx`) : carré sable + pictogramme au trait, titre,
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
  Repli : le panneau cacao et la bande « Woezon » seuls si l'image ne charge pas.

## 10. Textes de l'interface (i18n)

Les textes ajoutés par la refonte vivent dans `src/context/translations.design.js`
(espace de noms `ui.*`, 5 langues). `LanguageContext` les fusionne en profondeur avec
`translations.js` au chargement (`mergeTranslations`) ; en cas de collision,
`translations.js` garde la priorité. Un test vérifie que les 5 langues ont les mêmes clés.

# Portfolio — Badie Gmati

React 19 · Vite 7 · Tailwind CSS 4 · Framer Motion — **bilingue (FR / EN)** et **mode nuit / mode jour**.

## Démarrer

```bash
npm install
npm run dev       # http://localhost:5173/Portfolio/
npm run build     # production → dist/
npm run deploy    # publie dist/ sur GitHub Pages (gh-pages)
npm run lint
```

## Ce qui a changé par rapport à la version précédente

| Sujet | Avant | Maintenant |
|---|---|---|
| Structure | 8 gros fichiers (Projects.jsx ≈ 980 lignes, Loading ≈ 1040) | 95 modules ; le plus long composant fait 408 lignes |
| Langues | Français seul | **FR / EN** (bouton dans l'en-tête, mémorisé) |
| Thème | Nuit seule | **Nuit (identique à l'original) + Jour** (bouton, mémorisé) |
| Images | 2,9 Mo (PNG/JPEG) | 0,4 Mo (WebP) |
| CSS généré | 221 Ko | 129 Ko (Tailwind n'était importé qu'une fois de trop) |
| Performance | animations toujours actives | animations en pause hors écran, moins de calculs sur mobile |

Le **mode nuit reproduit à l'identique** les styles et animations d'origine : les couleurs d'origine sont
devenues des variables CSS dont les valeurs « nuit » sont exactement les anciennes valeurs.

## Arborescence

```
src/
├── assets/
├── components/
│   ├── common/
│   │   ├── GlobalBackground.jsx
│   │   └── StyleInject.jsx
│   ├── controls/
│   │   ├── LangToggle.jsx
│   │   └── ThemeToggle.jsx
│   ├── Footer/
│   │   ├── data.js
│   │   ├── FooterBackground.jsx
│   │   ├── FooterBottom.jsx
│   │   ├── FooterBrand.jsx
│   │   ├── FooterMadeWith.jsx
│   │   ├── FooterNav.jsx
│   │   ├── FooterSocials.jsx
│   │   ├── FooterStats.jsx
│   │   ├── index.jsx
│   │   ├── ScrollTopBtn.jsx
│   │   └── styles.js
│   ├── Header/
│   │   ├── index.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── navItems.js
│   │   └── NavLink.jsx
│   └── Loading/
│       ├── BrandHeader.jsx
│       ├── CenterIcon.jsx
│       ├── CodeRain.jsx
│       ├── constants.js
│       ├── index.jsx
│       ├── LoadingDots.jsx
│       ├── OrbitSystem.jsx
│       ├── ParticleCanvas.jsx
│       ├── ProgressBar.jsx
│       ├── styles.js
│       └── TechPills.jsx
├── context/
│   └── SettingsContext.jsx
├── hooks/
│   ├── useOffscreenPause.js
│   └── useVisible.js
├── i18n/
│   ├── en.js
│   └── index.js
├── lib/
│   ├── accent.js
│   └── easing.js
├── sections/
│   ├── About/
│   │   ├── AnimatedBar.jsx
│   │   ├── data.js
│   │   ├── EducationCard.jsx
│   │   ├── index.jsx
│   │   ├── InterestCard.jsx
│   │   ├── LanguageCard.jsx
│   │   ├── motion.js
│   │   ├── SectionTitle.jsx
│   │   ├── SoftSkillBar.jsx
│   │   ├── StatBadge.jsx
│   │   └── styles.js
│   ├── Contact/
│   │   ├── AvailabilityRow.jsx
│   │   ├── ContactBackground.jsx
│   │   ├── ContactCard.jsx
│   │   ├── ContactForm.jsx
│   │   ├── ContactHeader.jsx
│   │   ├── ContactSidebar.jsx
│   │   ├── data.js
│   │   ├── FormField.jsx
│   │   ├── index.jsx
│   │   ├── motion.js
│   │   └── styles.js
│   ├── Hero/
│   │   ├── Background.jsx
│   │   ├── data.js
│   │   ├── DownloadButton.jsx
│   │   ├── FloatingBadges.jsx
│   │   ├── index.jsx
│   │   ├── motion.js
│   │   ├── ProfileImage.jsx
│   │   ├── styles.js
│   │   └── TypeWriter.jsx
│   ├── Projects/
│   │   ├── BrowserPreview.jsx
│   │   ├── CountUp.jsx
│   │   ├── Cube.jsx
│   │   ├── data.js
│   │   ├── DetailModal.jsx
│   │   ├── index.jsx
│   │   ├── LiveDemo.jsx
│   │   ├── motion.js
│   │   ├── ProjectCard.jsx
│   │   ├── ScreenshotGallery.jsx
│   │   ├── Showcase.jsx
│   │   ├── StatCard.jsx
│   │   ├── styles.js
│   │   └── Timeline.jsx
│   └── Skills/
│       ├── Collapsible.jsx
│       ├── CountUp.jsx
│       ├── data.js
│       ├── FilterBar.jsx
│       ├── icons.jsx
│       ├── index.jsx
│       ├── motion.js
│       ├── SkillCard.jsx
│       ├── SkillCategory.jsx
│       ├── StatCard.jsx
│       └── styles.js
├── styles/
│   ├── animations.css
│   ├── index.css
│   ├── perf.css
│   ├── theme-light.css
│   └── tokens.css
├── App.jsx
└── main.jsx
```

## Ajouter / modifier une traduction

Le **français est la langue source** : le texte français sert de clé.

1. Dans un composant : `const t = useT()` puis `t('Mon texte français')`.
   Dans un tableau de données (`data.js`), écrire simplement le texte français : il est traduit automatiquement
   (`useDeepT`).
2. Ajouter la ligne dans `src/i18n/en.js` : `"Mon texte français": "My English text",`

Une clé absente s'affiche en français (aucune erreur). Pour ajouter une 3ᵉ langue : créer `src/i18n/xx.js`,
l'enregistrer dans `src/i18n/index.js` et dans `LANGS` / `LangToggle`.

## Thème nuit / jour

* `src/styles/tokens.css` : toutes les variables de couleur (nuit = valeurs d'origine, jour = valeurs claires).
* `src/styles/theme-light.css` : retouches propres au jour (titres dégradés, orbes, ombres, transition).
* `src/context/SettingsContext.jsx` : état thème + langue, mémorisés dans `localStorage`.
  Un petit script dans `index.html` applique le thème avant le premier affichage (pas de flash).
* Classe `on-dark` : à poser sur un élément qui doit garder un texte clair en mode jour
  (bouton dégradé, légende sur photo…).
* Le changement de thème utilise une révélation circulaire (View Transitions API) avec repli en fondu,
  et respecte `prefers-reduced-motion`.

## Performance

* `hooks/useOffscreenPause.js` + `styles/perf.css` : les animations CSS des sections hors écran sont suspendues.
* `GlobalBackground` : résolution du canvas plafonnée à 1,5×, moins de nœuds sur mobile, rendu jour allégé.
* `backdrop-filter` désactivé dans les sections (les cartes sont opaques à 90–99 %, le flou n'était pas visible
  mais coûteux au-dessus du canvas animé).
* Sections chargées à la demande (`lazy`) et bibliothèques séparées en chunks (`vite.config.js`).

## Notes

* Le CV téléchargé est `public/pdf/CV_Badie_Gmati_FR.pdf` (renommé sans accent pour éviter les problèmes de
  fichiers/URL). Le bouton télécharge ce même CV dans les deux langues : ajouter un CV anglais puis adapter
  `CV_URL` dans `src/sections/Hero/data.js`.
* `public/pdf/CV_Badie_Gmati_final.pdf` est l'ancienne version, non utilisée par le site.
* `public/logo.svg` + `favicon*.png` / `favicon.ico` / `apple-touch-icon.png` : logo « BG » et icônes (onglet, Google, iPhone).
* `public/google…html` : fichier de vérification Google Search Console (à conserver).
* `public/og-image.png` : aperçu affiché quand le lien est partagé (LinkedIn, WhatsApp…).
* Les textes de l'écran de chargement sont volontairement restés en anglais, comme dans l'original.

## Mise en ligne (GitHub Pages)

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/badiegmati/Portfolio.git
git push -u origin main
npm run deploy        # publie dist/ sur la branche gh-pages
```

Puis sur GitHub : **Settings → Pages → Source : Deploy from a branch → `gh-pages` / `(root)`**.
Le site est alors disponible sur https://badiegmati.github.io/Portfolio/

## Être trouvé sur Google

1. **Google Search Console** → « Ajouter une propriété » → *Préfixe d'URL* → `https://badiegmati.github.io/Portfolio/`
   (vérification par balise HTML : coller la balise `<meta name="google-site-verification" …>` dans `index.html`, puis `npm run deploy`).
2. Dans Search Console : **Sitemaps** → ajouter `sitemap.xml`, puis **Inspection d'URL** → « Demander une indexation ».
3. Mettre le lien du site dans : le champ *Website* du **profil GitHub**, le champ *About → Website* du **dépôt**, et **LinkedIn**.
4. Fournis dans le projet : `<title>`, description, `canonical`, données structurées « Person » et `sitemap.xml`.

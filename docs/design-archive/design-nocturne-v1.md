# Design nocturne v1 (août à novembre 2026)

Version du portfolio en ligne du 20 août au 29 novembre 2026, sauvegardée avant la refonte
cinématique (portrait détouré, GSAP, défilement horizontal des projets).

## Où la retrouver

- Étiquette git `design-nocturne-v1` et branche `archive/design-nocturne-v1`, poussées sur GitHub.
- Pour la revoir telle quelle, sans toucher au dossier de travail :

  ```sh
  git worktree add ../portfolio-nocturne design-nocturne-v1
  cd ../portfolio-nocturne
  npm ci
  npm run dev
  ```

## Ce qui la composait

- **Hero** : vidéo `public/hero.mp4` (1280 px, CRF 30, 560 ko) avec son image d'attente
  `public/hero-poster.jpg`. Ciel étoilé, écrans dorés, livres et soucis orangés. Boucle avec un
  fondu de 520 ms en fin de vidéo (fonction `fondre` dans `src/pages/Index.tsx`), voile linéaire
  vers `--bg` et voile radial sous le texte. Titre centré, quatre boutons.
- **HeroHalo** (`src/components/HeroHalo.tsx`) : coquille de 1 400 étoiles en Three.js, halo doré,
  parallaxe au pointeur, chargé à part. La refonte l'a gardé et enrichi.
- **Palette et polices** : bleu nuit (teinte 237) et or (teinte 87) en OKLCH, Petrona et Archivo.
  Inchangées par la refonte.
- **Animations** : Framer Motion, un `useInView` par section (fondu et montée), flèche de
  défilement animée, cartes projets inclinables au pointeur.
- **Projets** : Africa Connection Tours en pleine largeur, puis une grille de trois colonnes.
- **À propos** : grand titre, portrait d'origine `src/assets/arfang-portrait.jpeg` (toujours dans le
  dépôt, le CV l'utilise) et paragraphe de présentation.
- **Icône de Campus Crush** : illustration `src/assets/campus-crush-icon.webp`, remplacée par le logo
  officiel `campus-crush-logo.svg`.
- **Image de partage** : `public/og-image.jpg`, tirée de la vidéo du hero.

## Reprendre un élément ou tout remettre

- Un fichier : `git checkout design-nocturne-v1 -- public/hero.mp4 public/hero-poster.jpg`
- Lire un ancien composant sans le restaurer : `git show design-nocturne-v1:src/pages/Index.tsx`
- Tout remettre :

  ```sh
  git checkout design-nocturne-v1 -- src public index.html package.json package-lock.json
  npm ci
  ```

  puis supprimer les fichiers ajoutés par la refonte s'ils gênent (`src/components/HeroSection.tsx`,
  `Chapitre.tsx`, `WhatsAppIcon.tsx`, `src/lib/gsap.ts`), vérifier l'export PDF du CV, et commiter.

Render garde les anciens fichiers publiés : après un retour en arrière, faire
*Manual Deploy → Clear build cache & deploy*.

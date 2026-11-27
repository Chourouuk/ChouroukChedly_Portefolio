# Portfolio — Chourouk Chedly

Portfolio 3D (React · TypeScript · Tailwind · Three.js / React Three Fiber · Framer Motion · GSAP · Lenis), déployé automatiquement sur **GitHub Pages**.

## 1. Mettre en ligne sur GitHub Pages (≈ 5 minutes)

1. Sur GitHub, crée un nouveau dépôt **public**, par exemple `portfolio`
   (ou `ton-pseudo.github.io` si tu veux l'adresse courte `https://ton-pseudo.github.io`).
2. Dans le dossier du projet, sur ton PC :
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/portfolio.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
4. Onglet **Actions** : le workflow « Deploy portfolio to GitHub Pages » se lance (1–2 min).
   Le site est ensuite en ligne sur `https://TON-PSEUDO.github.io/portfolio/`.

Chaque `git push` sur `main` redéploie le site automatiquement.

## 2. À personnaliser avant de partager le lien

| Quoi | Où |
|---|---|
| Email, LinkedIn, GitHub | `src/data/site.ts` (4 lignes marquées `TODO`) |
| Ton vrai CV | remplace `public/cv/Chourouk-Chedly-CV.pdf` (garde le même nom) |
| Liens de vérification des certifications | `src/data/content.ts` → `certifications[].url` (le badge devient « VERIFY ↗ ») |
| Liens GitHub des projets | `src/data/content.ts` → ajoute `repo: 'https://github.com/...'` à un projet |
| Captures d'écran des projets | mets les images dans `public/projects/<slug>/` puis ajoute `screenshots: [{ src: 'projects/<slug>/1.png', caption: '...' }]` |
| Niveaux des compétences | `src/data/content.ts` → `skillCategories` (`applied` / `working` / `learning`) |

Tous les textes (projets, timeline, compétences) sont dans `src/data/content.ts`.
Les schémas d'architecture sont dans `src/components/Diagrams.tsx` (vues simplifiées : ajuste les noms des services si besoin).

## 3. Travailler en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production dans dist/
```

## Notes techniques

- **Fallback 3D** : sans WebGL, ou avec « réduire les animations » activé, la scène 3D est remplacée par une illustration SVG statique. Test : ajoute `?lite` à l'URL.
- Les scènes 3D se mettent en pause quand elles sortent de l'écran (performances, batterie).
- Les études de cas utilisent des URL en `#/projects/...` : elles fonctionnent sur GitHub Pages sans configuration serveur, et peuvent être partagées directement.
- Le formulaire de contact ouvre l'application email du visiteur (pas de serveur, aucune donnée stockée).

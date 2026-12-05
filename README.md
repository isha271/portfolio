# Isha Shrivastava — A Small World 🌍

An interactive **3D floating-island portfolio** paired with a dark, editorial **Plain View** built for recruiters. Explore a tiny world where every landmark is a case study, or switch to a clean scrollable view of projects, research and experience.

**Built with:** React 18 · TypeScript · Three.js · Vite

## ✨ Features

- **3D Island World** – a custom Three.js engine with buildings, an avatar, day / sunset / night cycles and a generative ambient soundtrack.
- **Plain View for recruiters** – particle-portrait hero and a scroll-driven project reel.
- **Interactive ML demos** – PPG signal-quality gating, FinBERT + FAISS RAG, and an Avalanche Cipher demo.
- **Resume-grounded assistant** – a local Q&A chat that answers questions about my background (no external API).
- **Case-study drawers** – each landmark opens a slide-over with details, visuals and links.

## 🏝️ Landmarks

| Stop | Topic |
|------|-------|
| Welcome | Overview and impact |
| Lab | SugarSync – non-invasive glucose monitoring (NIR-PPG) |
| Library | Financial Document Intelligence (FinBERT + MoE RAG) |
| Vault | Cryptography with neural networks and FHE |
| Studio | Design philosophy |

## 🗂️ Project structure

```text
src/
├── components/
│   ├── demos/    # Interactive ML demos
│   ├── hud/      # Intro overlay, navigation dock, theme/sound controls
│   ├── panel/    # Slide-over case-study drawer
│   ├── plain/    # Recruiter-friendly Plain View
│   ├── shared/   # Lightbox, Toast, AI assistant
│   └── world/    # React bindings for the 3D engine
├── data/         # Single source of truth: projects, papers, experience, skills
├── styles/       # Design tokens and themes
├── types/        # TypeScript interfaces
├── utils/        # Assistant engine and sound engine
└── world/        # Three.js engine (buildings, environment, avatar, camera)
```

## 🚀 Getting started

```bash
git clone https://github.com/isha271/portfolio.git
cd portfolio
npm install
npm run dev        # local dev server
npm run typecheck  # TypeScript check
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## ☁️ Deployment

Deployed on [Vercel](https://vercel.com). Framework preset: **Vite**, build command `npm run build`, output directory `dist`.

## 📬 Contact

**Isha Shrivastava** – ML & GenAI Engineer, B.Tech CSE (AI & ML), VIT Chennai 2026

- GitHub: [@isha271](https://github.com/isha271)
- LinkedIn: [isha-shrivastava](https://www.linkedin.com/in/isha-shrivastava-0628b1355)
- Email: ishrivastava271@gmail.com

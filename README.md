<div align="center">

# Isha Shrivastava — A Small World

**An interactive 3D portfolio for an ML & GenAI engineer.**
Explore a floating island where every landmark is a case study, or switch to a clean Plain View built for recruiters.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-black?style=for-the-badge&logo=vercel)](https://portfolio-ishrivastava271-5763s-projects.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](#license)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.170-000000?logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Featured Work](#featured-work)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customizing the Content](#customizing-the-content)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [License](#license)
- [Contact](#contact)

## Overview

Most portfolios are a list of links. This one is a small world you can walk through.

The site has two modes that share a single data source:

| Mode | Audience | Experience |
|------|----------|------------|
| **3D Island World** | Anyone curious | A Three.js island with eight landmarks, an avatar, a day / sunset / night cycle and a generative ambient soundtrack. Each landmark opens a case-study drawer. |
| **Plain View** | Recruiters and hiring managers | A dark editorial layout with a particle-portrait hero, a scroll-driven project reel, metrics, experience and a downloadable resume. |

## Features

- **Custom 3D engine.** Modular Three.js code for buildings, environment, avatar and camera rig, plus a GLSL hologram hero.
- **Interactive ML demos.** Playable demos for PPG signal-quality gating, a FinBERT + FAISS RAG pipeline and an avalanche-effect cipher.
- **Resume-grounded assistant.** A local Q&A chat that answers questions about my background. It runs fully in the browser and uses no external API or API key.
- **Case-study drawers.** Each landmark opens a slide-over with the problem, what was built, results, metrics and links.
- **Themes and sound.** Day, sunset and night themes with an optional generative ambient score.
- **Single source of truth.** All projects, papers, experience and skills live in one typed data file.
- **Strict TypeScript.** Typed domain models throughout, with a production build that type-checks first.

## Featured Work

| Project | Highlights |
|---------|------------|
| **SugarSync** — non-invasive glucose monitoring (NIR-PPG) | Custom dual-wavelength sensor (660 nm + 940 nm) on Arduino, 40 features across 4 domains. XGBoost reached MAE 9.12 mg/dL and R² 0.868. LightGBM reached ROC-AUC 0.959. Explained with SHAP, LIME and LRP. *Paper under review. Research prototype, not a medical device.* |
| **Financial Document Intelligence** | Mixture-of-experts + FinBERT RAG pipeline with LangChain and FAISS. 0.92+ F1 on a held-out set, clause-level SHAP/LIME explanations and about 80% less analyst review time. |
| **Encryption via Invertible Neural Networks** | Key-conditioned normalizing flows in PyTorch with 30% lower compute than deeper baselines. *Research prototype, not a replacement for standard cryptography.* |
| **Colour-Coded Self-Destructing Messenger** | Ephemeral messaging on TenSEAL homomorphic encryption with TTL auto-destruction. *Paper under review.* |

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **3D and graphics:** Three.js, GLSL shaders
- **UI:** Custom CSS design tokens, Lucide icons
- **Audio:** Web Audio API generative ambient engine
- **Hosting:** Vercel

## Project Structure

```text
.
├── public/
│   ├── images/              # Portrait and certificate images
│   └── resume/              # Downloadable resume (PDF)
├── src/
│   ├── components/
│   │   ├── demos/           # Interactive ML demos (PPG, RAG, Avalanche)
│   │   ├── hud/             # Intro overlay, navigation dock, theme and sound controls
│   │   ├── panel/           # Slide-over case-study drawer
│   │   ├── plain/           # Recruiter-friendly Plain View
│   │   ├── projects/        # Project visuals
│   │   ├── shared/          # Lightbox, Toast, AI assistant
│   │   └── world/           # React bindings for the 3D engine
│   ├── data/                # Projects, papers, experience and skills
│   ├── styles/              # Design tokens and themes
│   ├── types/               # TypeScript interfaces
│   ├── utils/               # Assistant engine and sound engine
│   └── world/               # Three.js engine (buildings, environment, avatar, camera)
├── index.html
├── vite.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/isha271/portfolio.git

# 2. Move into the project
cd portfolio

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the local development server |
| `npm run typecheck` | Run the strict TypeScript check |
| `npm run build` | Type-check and create the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |

## Customizing the Content

Everything shown on the site comes from `src/data/portfolioData.ts`.

| To change | Edit |
|-----------|------|
| Name, links, email, resume path | `PROFILE` |
| Island landmarks and their titles | `STOPS` |
| Headline metrics | `HERO_STATS` |
| Projects and case studies | `PROJECTS` |
| Papers | `RESEARCH_PAPERS` |
| Experience and education | `EXPERIENCE`, `EDUCATION` |
| Skills | `WORKSHOP_SKILL_GROUPS`, `SKILL_GROUPS` |

Replace `public/resume/Isha_Shrivastava_Resume.pdf` and the images in `public/images/` to update the resume and photos.

## Deployment

The site is deployed on [Vercel](https://vercel.com) with these settings:

| Setting | Value |
|---------|-------|
| Framework preset | Vite |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |

Every push to `main` triggers an automatic redeploy.

## Roadmap

- [ ] Mobile touch controls for the 3D world
- [ ] Optional reduced-motion mode
- [ ] Additional interactive demos
- [ ] Blog and write-ups section

## License

Released under the [MIT License](LICENSE). The personal content (text, images, resume) belongs to Isha Shrivastava and is not licensed for reuse.

## Contact

**Isha Shrivastava** — ML & GenAI Engineer
B.Tech CSE (AI & ML), VIT Chennai, 2026 · Indore, India

[![GitHub](https://img.shields.io/badge/GitHub-isha271-181717?logo=github&logoColor=white)](https://github.com/isha271)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Isha%20Shrivastava-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/isha-shrivastava-0628b1355)
[![Email](https://img.shields.io/badge/Email-ishrivastava271%40gmail.com-EA4335?logo=gmail&logoColor=white)](mailto:ishrivastava271@gmail.com)

# Roosc-Portfolio

Personal developer portfolio web application for **Roosc Zaño**, built with React 19, Vite 8, Tailwind CSS v4, DaisyUI 5, and Headless UI.

## Features

- **Single-Page Portfolio Sections:**
  - `Navbar` — Fixed top navigation bar (`src/components/layout/Navbar.jsx`).
  - `HeroSection` — Introduction, location, social links (`SocialButton`), and downloadable/viewable CV (`src/assets/hero/Roosc_Zaño_CV.pdf`).
  - `AboutSection` — Categorized technical stack (`StrongFoundation`, `Background`, `Tools`, and `currentlyLearning` icons via `react-icons`).
  - `ProjectSection` — Project cards (`ProjectCard`) featuring `Lock-Ad-v3`, `Gridy`, `Scrib`, `Paldo`, `NSync`, and `Com`, with GitHub links, optional `liveHref` Live Demo actions, and screenshot previews.
  - `ParticipationSection` — Competition/event participation cards with preview modal (`ParticipationPreviewModal`) and PDF/image assets (`hackercup.pdf`, `inventi.jpg`, `topPerformer.jpg`).
  - `CertificationSection` — Certification cards (`CertificateCard`) linking to local PDF certificates under `src/assets/certifications/`.
- **SEO & Metadata:** Open Graph tags, `schema.org` JSON-LD `Person` entity markup in `index.html`, plus `public/robots.txt` and `public/sitemap.xml`.

## Directory Layout

```text
Roosc-Portfolio/
├── index.html                  # Document shell, Open Graph & schema.org JSON-LD metadata
├── package.json                # React 19, Vite 8, Tailwind CSS v4, DaisyUI 5, ESLint 10
├── vite.config.js              # Vite + @tailwindcss/vite + @vitejs/plugin-react
├── tailwind.config.js
├── eslint.config.js
├── STRUCTURE.md                # Planned modular refactor notes
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── App.jsx                 # Composes Navbar and page sections
    ├── main.jsx
    ├── assets/                 # Profile photo, CV PDF, project screenshots, cert & event PDFs
    ├── components/
    │   ├── layout/Navbar.jsx
    │   └── ui/                 # ActionButton, CertificateCard, ParticipationPreviewModal, ProjectCard, SocialButton
    ├── sections/               # HeroSection, AboutSection, ProjectSection, ParticipationSection, CertificationSection
    └── styles/globals.css
```

## Prerequisites & Local Setup

- **Node.js** (LTS recommended) and `npm`. No environment variables are required.

```bash
npm install
npm run dev
```

Open the local Vite URL printed in the terminal (typically `http://localhost:5173`).

## Scripts

```bash
npm run dev       # Start Vite dev server with HMR
npm run build     # Build production bundle into dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint across the repository
```

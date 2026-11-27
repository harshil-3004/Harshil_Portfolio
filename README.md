# Harshil Antala — Developer Portfolio

> *"I don't just build websites. I build worlds."*

An interactive, chapter-driven developer portfolio built with **React**, **Three.js / React Three Fiber**, **GSAP**, **Lenis**, and **Tailwind CSS v4**. Designed around distinct visual chapters—from an opening particle-to-3D-Earth sequence and persistent mouse-reactive cosmic background to structured editorial layouts for projects, skills, and influences.

---

## Architecture & Chapters

| Chapter | Title | Visual Theme | Highlights |
| --- | --- | --- | --- |
| **00** | **Prologue** | Obsidian & Crimson | Canvas particle forge (`IntroAnimation`) morphing typography into a drag-to-rotate 3D geometric Earth (`HeroScene3D`) with a Gujarat, India beacon |
| **01** | **The Origin** | Spider-Verse Editorial | Asymmetrical 4-panel halftone grid (`ComicPanel`) with interactive *Creator Instinct* / *Developer Rigor* dual-lens switcher |
| **02** | **The Mind** | Starboy Matrix | Interactive 2D SVG skill constellation (`SkillConstellation`), cluster filters, and architectural `SkillInspector` across 15 core tools |
| **03** | **The Archive** | Born to Die Darkroom | Warm 35mm editorial contact sheet spread and masonry influence plates (`EditorialCard`) |
| **04** | **The Work** | Bugatti Precision | Detailed engineering showcases (`FeaturedProject`, `ProjectCard`) for **Fyno**, **Dwellio**, **MoviGo**, and **Qx-Shooz** |
| **05** | **Next Chapter** | Final Transmission | Copy-to-clipboard email slot, verified GitHub link (`@harshil-3004`), LinkedIn config slot, and print-ready Resume modal (`ResumeModal`) |

Behind the chapters runs a persistent, lazy-loaded WebGL particle field (`UniverseCanvas`) with custom GLSL shaders, depth parallax, and real-time 3D mouse repulsion (automatically disabled when `prefers-reduced-motion` is enabled or WebGL is unavailable).

---

## Tech Stack

- **Core:** React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D & Shaders:** Three.js, `@react-three/fiber`, `@react-three/drei`, custom GLSL vertex/fragment shaders
- **Motion & Scroll:** GSAP + ScrollTrigger (`@gsap/react`), Lenis smooth scrolling, Framer Motion
- **UI & Utilities:** Lucide React, `react-helmet-async`, `react-intersection-observer`, `oxlint`

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production bundle locally
npm run preview
```

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── textures/
│       ├── earth-bump.png
│       └── earth-map.png
├── src/
│   ├── components/
│   │   ├── chapters/
│   │   │   ├── archive/        # Archive & EditorialCard
│   │   │   ├── mind/           # Mind, SkillConstellation, SkillInspector
│   │   │   ├── origin/         # Origin & ComicPanel
│   │   │   └── work/           # Work, FeaturedProject, ProjectCard, ProjectVisualStage
│   │   ├── contact/            # Contact & ResumeModal
│   │   ├── hero/               # Hero, HeroScene3D, HeroVisual, ScrollIndicator
│   │   ├── intro/              # IntroAnimation (particle-to-Earth morph)
│   │   ├── navigation/         # Navbar, ChapterNav, MobileMenu, Monogram, ScrollProgress
│   │   ├── shared/             # CustomCursor, GrainOverlay, MagneticButton, SectionHeading, SmoothScroll
│   │   └── three/              # UniverseCanvas (persistent GLSL particle cosmos)
│   ├── data/                   # personal.js, projects.js, skills.js
│   ├── hooks/                  # useActiveChapter, useMediaQuery, useReducedMotion, useScrollProgress
│   └── utils/                  # constants.js, scroll.js, webgl.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Customization Notes

- **Personal Details & Links (`src/data/personal.js`):** Replace the placeholder email (`isEmailPlaceholder`), add your `linkedin` URL, or link an external `resumeUrl`.
- **Projects (`src/data/projects.js`) & Skills (`src/data/skills.js`):** Update project metadata, tech stacks, or skill connections directly from structured data files.

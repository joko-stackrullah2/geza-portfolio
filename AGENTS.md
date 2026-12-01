# AGENTS.md

## Project Overview

Personal developer portfolio for **Geza Fiqrullah Alamsyah Vitsu Budi Wardana** (Web Developer & IT Specialist — WordPress, E-Commerce & ERP Web Systems | Android Developer), customized from `react-portfolio-template`.

- **Framework**: React 18 + TypeScript 4.9 (`strict: true`) bootstrapped with Create React App (`react-scripts` 5.0.1)
- **UI & Icons**: Material UI v5 (`@mui/material`, `@mui/icons-material` for AppBar/Drawer & theme toggle), FontAwesome 6 (`@fortawesome/react-fontawesome`)
- **Styling**: Sass/SCSS (`sass`) using CSS custom properties in `src/index.scss` for dark/light themes and per-section stylesheets in `src/assets/styles/`
- **Typography**: `Plus Jakarta Sans` and `JetBrains Mono` loaded via Google Fonts in `public/index.html`

## Commands

| Command | Purpose |
| :--- | :--- |
| `npm start` | Start development server at `http://localhost:3000` |
| `npm run build` | Build production bundle into `build/` |
| `npm test` | Run Jest / React Testing Library in watch mode (`CI=true npm test` for a single run) |
| `npm run deploy` | Build and deploy `build/` to GitHub Pages via `gh-pages` |

## Architecture & Directory Structure

```text
public/
  index.html                 # HTML entry point (lang="id", Plus Jakarta Sans & JetBrains Mono)
  _redirects                 # SPA redirect rules (e.g., Netlify)
src/
  App.tsx                    # Root layout, dark/light mode state, section ordering
  App.test.tsx               # Unit tests covering sections, project filtering, and theme toggle
  index.scss                 # Global design tokens (--bg-*, --text-*, --accent), shared controls, navbar
  data/
    portfolioData.ts         # Single source of truth for CV profile, stats, skills, experience, education, clients, projects
  components/
    index.js                 # Barrel exports for all section components (except FadeIn)
    Navigation.tsx           # Sticky glass AppBar + themed mobile Drawer, active section tracking, theme toggle
    FadeIn.tsx               # Staggered fade/slide-up entrance wrapper
    Main.tsx                 # Executive hero section (profile summary, avatar card, live links, 4-stat bar)
    Expertise.tsx            # 2x2 grid of 4 core skill categories from CV
    Timeline.tsx             # Single-rail vertical work experience timeline + education card
    WhoHasWorkedWithMe.tsx   # Filterable clients & delivered systems showcase
    Project.tsx              # Tab-filterable portfolio projects grid (Web & E-Commerce, Web ERP & Backend, Mobile Android)
    Contact.tsx              # Direct contact cards (copy email, WhatsApp, live sites) + validated quick message form
    Footer.tsx               # Brand summary, direct links, and copyright
  assets/
    images/                  # geza_avatar.jpg, bg-dark.png, bg-light.png, mock01-mock10.png
    styles/                  # Component-specific SCSS files matching component names
```

## Key Conventions & Gotchas

- **Single Source of Truth**: Update CV information (profile, contact, stats, skills, experience, education, clients, projects) in `src/data/portfolioData.ts`.
- **Dark & Light Mode**: Theme state lives in `App.tsx` (`'dark'` by default) and toggles `.dark-mode` / `.light-mode` on `.main-container`. Styling uses CSS custom properties defined in `src/index.scss` (`--bg-page`, `--bg-card`, `--text-primary`, `--accent`, etc.) so dark and light modes stay consistent automatically.
- **Accent Color**: Orange `#ff6b00` in dark mode and `#e65100` in light mode.
- **Navigation & Section IDs**: `Navigation.tsx` smooth-scrolls to DOM IDs defined in `navItems`: `about`, `expertise`, `history`, `clients`, `projects`, `contact`. Keep `navItems`, section `id` attributes, `src/components/index.js`, and `src/App.tsx` in sync when adding or renaming sections.
- **Language**: Consistent professional Indonesian across UI labels and CV copy, preserving standard English technical terms.
- **Contact Form**: `Contact.tsx` validates non-empty fields and opens pre-filled Email (`mailto:`) or WhatsApp (`wa.me`) drafts with inline feedback—no external API keys required.

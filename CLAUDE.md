# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Nibar Ahmed's personal portfolio: a single-page Next.js 13 (App Router) site with a space / Star Wars theme, deployed on Vercel. It is a fork of Raman Mohammed's portfolio (credited in README.md).

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run build`: production build (also the type check)
- `npm run lint`: ESLint (`next/core-web-vitals`)

There are no tests.

## Architecture

- `app/layout.tsx` renders the shared chrome around every page: the Three.js star field (`components/main/StarBackground.tsx`), `Navbar`, and Vercel `Analytics`.
- `app/page.tsx` stacks the sections in order: Hero, Skills, Certification, Timeline, Projects, Footer.
- `components/main/` holds one component per page section. `components/ui/` holds the presentational pieces they render (cards, the timeline element, the section header, the modal).
- `data/*.ts` holds all of the portfolio content as plain exported arrays. Most content updates (new job, project, skill or certification) are data edits only:
  - `Projects.ts`: `projectsData`. `src` points at `public/project-img/`. `githubUrl`, `sourceUrl` and `youtubeUrl` may be `null`, and `ProjectCard` renders a disabled icon for null links.
  - `Skills.ts`: four arrays (`Frontend_skill`, `Backend_skill`, `Devops`, `Other_skill`). Each is one row in `Skills.tsx`, with logos in `public/logo/`.
  - `Experience.ts`: `ExperienceData`, jobs and education in one list, rendered in array order (not sorted by date).
  - `Certification.ts`: `CertificationData`, with card art from `public/card-background/` and `public/card-border/`.
- Animations use framer-motion. Shared variants live in `utils/motion.ts`.
- Styling is Tailwind plus `app/globals.css`, which also sets the custom `.cur` cursors from `public/`.
- Import with the `@/*` path alias (repo root).

## Gotchas

- In `Experience.ts`, `type` is free text. `TimelineElement` shows the pink graduation cap only for `"education"`. Any other value (`"Freelance"`, `"Contract"` and so on) gets the blue briefcase.
- Navbar links are hash anchors (`#hero`, `#skills`, `#certifications`, `#Timeline`, `#projects`). They must match the section `id`s, including case.
- Personal links (GitHub, LinkedIn, email) are hardcoded in `Navbar.tsx` and `Footer.tsx`. Site metadata is in `app/layout.tsx`.

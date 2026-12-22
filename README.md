# Puja Maharana — Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **Vite**, and custom CSS — designed around a dark navy aesthetic with lavender, purple, and electric-blue accents, glassmorphism cards, subtle grid backdrops, and smooth scroll animations.

## Features

- **Hero Section** — Prominent introduction, animated developer profile visual (`puja.profile.js`), quick CTAs, and social links
- **About Me & Quick Profile** — Academic background, interests in frontend development, UI/UX design, and AI, plus biodata summary
- **Technical Skills** — Organized into clean category cards (Programming Languages, Web Development, Database, Tools & Workflow) without arbitrary percentages
- **Featured Projects** — Interactive project cards with a details modal featuring key highlights, tech stack, and blueprint screenshot placeholders ready for real images
- **Education Timeline** — B.Tech CSE at Roland Institute of Technology (2024–2028), Higher Secondary, and Secondary education
- **Languages** — English, Hindi, and Odia
- **Contact Section** — Email, GitHub, LinkedIn links, and a validated contact form
- **Responsive & Accessible** — Mobile drawer navigation, keyboard-accessible modals, focus-visible rings, and `prefers-reduced-motion` support

## Tech Stack

- **React 18**
- **Vite 6**
- **HTML5 / CSS3 / JavaScript (ES Modules)**
- **Lucide React** icons

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

1. **Personal info, links & projects**: Edit `src/data/portfolioData.js` to replace the remaining placeholders (email, LinkedIn URL, and individual project repository links).
2. **Project screenshots**: Drop real PNG exports into `public/projects/` (e.g., `task-manager.png`, `grocery-app.png`) and update each project's `image` property in `src/data/portfolioData.js`.

## Repository

`https://github.com/pujamaharana029-cpu/My-Portfolio`

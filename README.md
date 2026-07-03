# Isha Pal — Playful Portfolio (React)

A clean, component-based React portfolio with scroll animations, confetti contact form, and a playful light design.

## Quick Start

```bash
npm install
npm start
```

## Project Structure

```
src/
├── App.jsx                      # Root layout & hooks
├── index.js
├── constants/
│   └── sections.js              # Shared section IDs
├── data/
│   └── portfolioData.js         # All content — edit here
├── hooks/
│   ├── useActiveNav.js          # Highlights nav on scroll
│   ├── useConfetti.js           # Canvas confetti burst
│   └── useScrollReveal.js       # Fade-up on scroll
├── styles/
│   └── playful.css              # Design system & layout
└── components/
    ├── common/                  # Reusable UI primitives
    │   ├── Blob.jsx
    │   ├── Button.jsx
    │   ├── ConfettiCanvas.jsx
    │   ├── Eyebrow.jsx
    │   ├── Reveal.jsx
    │   ├── RichText.jsx
    │   ├── Section.jsx
    │   ├── SectionHeader.jsx
    │   └── TechStack.jsx
    ├── layout/
    │   ├── Footer.jsx
    │   └── Navbar.jsx
    ├── sections/                # Page sections
    │   ├── About.jsx
    │   ├── Contact.jsx
    │   ├── Experience.jsx
    │   ├── Hero.jsx
    │   ├── Skills.jsx
    │   └── Work.jsx
    ├── cards/                   # Card-style blocks
    │   ├── ProjectCard.jsx
    │   ├── StatChip.jsx
    │   └── TimelineItem.jsx
    └── contact/
        ├── ContactForm.jsx
        ├── ContactInfo.jsx
        └── FormSuccess.jsx
```

## Customize Content

Edit `src/data/portfolioData.js` — name, bio, projects, skills, experience, and contact links all live in one file.

## Build

```bash
npm run build
```

## License

MIT

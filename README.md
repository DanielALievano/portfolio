# Daniel Alievano — Developer Portfolio

Personal portfolio website built with vanilla HTML, CSS, and JavaScript.

## Features

- **Dark / Light mode** toggle with `localStorage` persistence
- **Fully responsive** — mobile-first design with hamburger nav
- **Smooth scroll** + active section tracking
- **Scroll-reveal animations** via IntersectionObserver
- **3D tilt hover effect** on project cards
- **Typewriter effect** component (opt-in)
- **Contact form** ready to wire up (Formspree / EmailJS / custom API)
- **Accessible** — semantic HTML, ARIA labels, keyboard navigation
- **Performance** — no build step, no frameworks, fast TTI

## Project Structure

```
portfolio/
├── index.html              # Main page (all sections)
├── css/
│   ├── reset.css           # Modern CSS reset
│   ├── variables.css       # Design tokens (colors, spacing, fonts)
│   ├── style.css           # Layout & component styles
│   └── animations.css      # Keyframes & scroll-triggered classes
├── js/
│   ├── main.js             # Core interactions (nav, tabs, form, etc.)
│   └── animations.js       # Scroll reveal, typewriter, tilt
├── assets/
│   ├── images/             # Profile photo, project screenshots, OG image
│   ├── icons/              # favicon.svg
│   └── resume.pdf          # Your resume
├── .gitignore
├── package.json            # Dev tools (live-server, prettier)
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (optional — only needed for `live-server`)
- A modern browser

### Run locally

```bash
# Clone the repo
git clone https://github.com/DanielALievano/portfolio.git
cd portfolio

# Option 1: Open directly
open index.html

# Option 2: Use live-server (hot reload)
npm install
npm run dev
```

## Customization Checklist

### Content
- [ ] Update name, tagline, and description in `index.html`
- [ ] Replace placeholder bio text in the About section
- [ ] Add your real skills to the Skills section
- [ ] Add your projects (screenshots, links, tech stacks)
- [ ] Fill in your work experience
- [ ] Update contact email and social links
- [ ] Add your LinkedIn and Twitter/X handles
- [ ] Replace `./assets/images/profile.jpg` with your photo
- [ ] Add `./assets/resume.pdf`

### Styling
- Edit `css/variables.css` to change the color palette, fonts, and spacing
- The accent color is `--color-primary` (default: teal `#64ffda`)
- Light mode colors are defined in `[data-theme="light"]`

### Contact Form
- Sign up at [Formspree](https://formspree.io) (free tier available)
- Replace `YOUR_FORM_ID` in `js/main.js` with your Formspree form ID
- Or swap in [EmailJS](https://www.emailjs.com/) / your own backend

### Deployment
- **Vercel**: Push to GitHub → import repo on Vercel → done
- **Netlify**: Drag-and-drop the folder or connect your repo
- **GitHub Pages**: Enable Pages in repo settings, set source to `main`

## Tech Stack

| Layer | Tech |
|-------|------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Scripting | Vanilla JS (ES2020+) |
| Icons | Font Awesome 6 |
| Fonts | Google Fonts (Inter + Fira Code) |
| Dev server | live-server |

## License

MIT © Daniel Alievano

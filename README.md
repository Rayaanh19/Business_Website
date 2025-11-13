# NovaWorks Business Site

A modern multi-page business website with a vibrant gradient theme (Option C), built with HTML/CSS/JS.

## Quick start
- Requirements: Python 3 (or any static server)
- Start local server (Windows PowerShell):
  - `python -m http.server 5500`
  - Open http://127.0.0.1:5500

## Pages
- `index.html` — Home
- `services.html` — Services
- `pricing.html` — Pricing
- `about.html` — About (Leadership section with portraits)
- `blog.html` + `article-*.html` — Blog
- `careers.html` — Careers (roles listing)
- `apply.html` — Application form (resume upload, validation)
- `contact.html` — Contact (map + form)

## Key features
- Responsive header with desktop and mobile drawer
- Theming: vibrant gradient (purple/cyan/amber accents)
- Components: buttons, cards, badges, forms, tables
- Micro-interactions: hover lifts, ripple effect, reveal on scroll
- Accessibility: visible focus states, better color contrast

## Applying to roles
- Careers -> Apply opens `apply.html?role=Role+Name`
- Form validates name, email, numeric experience, and PDF resume
- Demo submission shows a confirmation (no backend storage)

## Styling
- Compiled CSS: `assets/css/styles.css`
- Source SCSS (optional): `assets/scss/styles.scss`
  - If you edit SCSS, recompile to CSS (a build step is not included here). The CSS file contains appended overrides for the current theme.

## Scripts
- `assets/js/main.js`
  - Header scroll behavior, reveal animations, ripple effect
  - Smooth scroll for in-page anchors
  - Contact form validation
  - Apply page: role prefill from query string, validation, success feedback

## Assets & attribution
- Leadership images use Unsplash placeholders. Replace with your team photos for production.

## Deploy
- Any static host (Netlify, GitHub Pages, Vercel static) works out of the box.
- Upload the `business-site` directory contents.

## Customize
- Update theme colors at the end of `assets/css/styles.css` under "Theme C: Vibrant Gradient"
- Edit navigation links in each page header/footer as needed.

## License
This project is for educational/demo purposes. Replace assets and copy before production use.

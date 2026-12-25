# Hari Krishnan — Developer Portfolio

A clean, responsive personal portfolio website built with **React.js**, **Vite**, **Tailwind CSS**, **Lucide React**, and **Framer Motion** for Hari Krishnan, a Junior Freelance Software Developer based in Chennai, Tamil Nadu, India.

All profile text, skills, project placeholders, experience details, and contact links live in a single central configuration file so updates take seconds.

## Technologies Used

- **React 19** (JavaScript ES6+)
- **Vite 6** (Development server & production bundler)
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Lucide React** (UI icons)
- **Framer Motion** (Subtle, reduced-motion-aware animations)
- **ESLint** (Code quality checks)

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   └── og-image.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   ├── sections/
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Skills.jsx
│   │   │   └── WorkProcess.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── HeroVisual.jsx
│   │       ├── ProjectVisual.jsx
│   │       ├── Reveal.jsx
│   │       └── SectionHeader.jsx
│   ├── data/
│   │   └── portfolioConfig.js   # Central config (edit personal info here)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── netlify.toml
├── package.json
├── vercel.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- **Node.js** 18+ (tested with Node 24)
- **npm** 9+

### Installation

```bash
npm install
```

### Development

Start the local Vite dev server:

```bash
npm run dev
```

Open the URL printed in your terminal (typically `http://localhost:5173`).

### Lint

```bash
npm run lint
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

The production-ready static files are generated inside the `dist/` folder.

## Customising Your Personal Details

Open [`src/data/portfolioConfig.js`](src/data/portfolioConfig.js) and replace the clearly marked placeholders:

1. **Email address** (`contactConfig.email`) and set `emailIsPlaceholder: false`.
2. **LinkedIn URL & label** (`contactConfig.linkedinUrl`, `contactConfig.linkedinLabel`).
3. **GitHub URL & label** (`contactConfig.githubUrl`, `contactConfig.githubLabel`).
4. **Contact form submission endpoint (optional)** (`contactConfig.formEndpoint`):
   - Leave empty (`''`) to keep demo mode with the working `mailto:` fallback.
   - Or paste a Formspree / Web3Forms endpoint URL to enable direct submissions.
5. **Project screenshots** (`projects[i].screenshotUrl`):
   - Place images inside `public/images/` and reference them like `'/images/food-mart.png'`.
6. **Project URLs** (`projects[i].githubUrl` and `projects[i].liveUrl`):
   - Once added, the disabled "Pending" buttons automatically become active clickable links.
7. **Sparkh Infotech dates, location, and responsibilities** (`experiences[0]`):
   - Replace the bracketed placeholders with verified employment dates and responsibilities you are permitted to share. Do **not** include confidential code or screenshots for the AROX Application.
8. **Open Graph URL / Image**:
   - Optionally replace `public/og-image.svg` with a PNG (`1200x630`) if you want wider preview support on LinkedIn/WhatsApp, and update `index.html`.

## Deployment

This project includes configuration files for both **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml`).

### Deploy on Vercel

1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm defaults (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
5. Click **Deploy**.

### Deploy on Netlify

1. Push this repository to GitHub.
2. Sign in to [Netlify](https://www.netlify.com) and click **Add new site → Import an existing project**.
3. Select your repository.
4. Netlify automatically detects `netlify.toml` (`npm run build`, publish `dist`).
5. Click **Deploy site**.


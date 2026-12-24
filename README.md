
# Take Next Target — Promotional Website

Take Next Target is a responsive promotional website for an indie multiplayer game currently in development. The website introduces players to the game's concept, gameplay mechanics, champions, news, and community through an interactive web experience.

## Live Demo

[Visit Take Next Target](https://take-next-target-demo.bogdan-zlatanovic-dev.workers.dev/)

The demo is publicly available and hosted on Cloudflare Workers.

## My Role

My responsibilities in this project focus on frontend development and web design. I work alongside the game development team, adapting the website's content and visual direction as the game evolves.

My work includes designing and implementing the interface, developing reusable components, integrating visual assets, improving performance, testing across different devices, and managing deployment.

## Key Features

- Fully responsive layout across desktop, tablet, and mobile devices
- Reusable React components and modular CSS architecture
- Interactive champion and ability selection
- Dynamic routing for champion details and news articles
- News categorization and content filtering
- Interactive power-up presentation
- Image galleries and sliders
- Scroll-based animations and interface transitions
- Dedicated community and game information pages

## Tech Stack

| Category | Technologies |
| --- | --- |
| Frontend | React, JavaScript, HTML, CSS Modules |
| Build Tool | Vite |
| Routing | React Router |
| Animations | Framer Motion |
| Icons | Lucide React |
| Sliders | Swiper |
| Version Control | Git, GitHub |
| Code Quality | ESLint |
| Deployment | Cloudflare Workers, Wrangler |

## Development Approach

The website was originally built using HTML, CSS, and JavaScript. As the project grew, I migrated it to React to make the codebase easier to maintain and extend.

During the migration, I adopted an AI-assisted development workflow, often referred to as vibe coding. I used AI to support implementation, explore technical solutions, and identify potential improvements.

I remained responsible for architectural decisions, code integration, debugging, testing, and reviewing the generated code before including it in the project.

The development process was divided into several phases, covering component architecture, routing, visual refinement, responsive design, performance optimization, testing, and deployment.

## Performance Optimization

Several optimization techniques were introduced before deploying the demo:

- Conversion of large PNG assets to WebP
- Responsive images with mobile-specific resolutions
- Lazy loading of non-critical resources
- Route-based code splitting
- Optimization of font loading
- Removal of unused code and duplicate resources

### Results

| Metric | Before | After |
| --- | --- | --- |
| Main JavaScript bundle | 651.55 kB | 437.49 kB |
| Mobile Lighthouse Performance | Approximately 65–67 | Median of 81 |
| Vite chunk size warning | Present | Resolved |

The main JavaScript bundle was reduced by approximately 33% while preserving the website's visual quality and functionality.

Lighthouse results are based on local test runs and may vary depending on the device, browser, and testing environment.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Cvaree/take-next-target.git
```

Navigate to the project directory:

```bash
cd take-next-target
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the codebase with ESLint |

## Deployment

The demo is deployed using Cloudflare Workers and Wrangler.

A production build is generated with Vite before deployment:

```bash
npm run build
```

For authorized Cloudflare account users, the project can be deployed using:

```bash
npx wrangler deploy
```

## Project Status

The promotional website is currently available as a public demo.

The game itself remains in development, and the website will continue to evolve alongside it. Some character information, visual assets, and promotional content are based on early development material and may change before the official release.

The website is a promotional frontend project and is separate from the game's development and infrastructure.

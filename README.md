# Amaan Mansoori — Portfolio

A dark, responsive portfolio built with React and Vite. The page uses a custom CSS design system, a desktop-only lazy-loaded React Three Fiber sculpture, GSAP/ScrollTrigger entrance motion, and native smooth scrolling with proximity snapping.

Project and certification content is maintained in `src/data/projects.js` and `src/data/certifications.js`. Optional repository, demo, screenshot, case-study, credential URL, and completion-date fields are deliberately supported without placeholder values.

The project gallery presents the six featured projects; YourBuddy AI's backend and frontend repositories are grouped as one product. Descriptions and stacks are sourced from repository READMEs. The Skills section reflects the supplied resume skills list. The company selector contains the deduplicated 53-item certification and job-simulation inventory, grouped under NVIDIA, Oracle, Google Cloud Skills Boost, Microsoft, AWS / Forage, Cisco Networking Academy, Infosys Springboard, Google, and Anthropic / Claude Academy.

The six main sections use native mandatory scroll snapping, while longer sections remain scrollable. Issuer logos are loaded from established brand-icon CDNs when available, with readable text fallbacks; no logo package or additional runtime dependency is required.

## Run locally

1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Open the URL printed by Vite (by default, http://localhost:5173).

Run `npm run build` to create the production site in `dist/`, or `npm run preview` to serve that build locally.

## Deploy to Vercel

Import the repository into Vercel and use the Vite defaults:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

No server-side functions or routing rewrites are required.

## Portfolio content

No live demo URLs, credential verification URLs, credential completion dates, or resume file were supplied. Repository links are included where provided; credential verification actions only appear when a URL is added to the data. Resume actions currently open an email request.

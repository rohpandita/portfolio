<h1 align="center">🚀 Rohit Pandita: Interactive 3D Portfolio</h1>

<p align="center">
  An immersive developer portfolio built with <b>React</b>, <b>TypeScript</b>, <b>Three.js</b> and <b>Tailwind CSS</b>: every page has its own live WebGL scene, and the whole site is packed with interactive, techy details.
</p>

<p align="center">
  <a href="https://rohitpandita.vercel.app"><b>🌐 Live site: rohitpandita.vercel.app</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/React_Three_Fiber-000000?style=for-the-badge&logo=react&logoColor=white" alt="React Three Fiber" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

---

## 📖 About

This is my personal portfolio: a single-page React app with four routes (**Home**, **Resume**, **Projects** and **Contact**). Each route renders its own real-time **Three.js** background through **React Three Fiber**, and pages change with blur-and-slide transitions.

It's built to show what I enjoy doing: polished, responsive front ends with real engineering underneath. That means lazy-loaded 3D chunks, custom animation hooks, accessible markup, and a contact form with layered spam protection.

---

## 🧭 Pages

| Page | What's there | 3D background |
|---|---|---|
| 🏠 **Home** | Holographic photo frame, glitch name, typing role rotator, animated stats, 76 skills in 8 interactive groups, cards linking to every section | A constellation of glowing stars joined by lines, with parallax |
| 📄 **Resume** | Expandable work-experience timeline, education, interactive skills matrix, research paper card, certifications, embedded PDF and a **download** button | A rotating DNA-style double helix above a neon grid floor |
| 🗂️ **Projects** | Four featured projects with custom animated SVG illustrations (randomly left or right), highlights, tech stacks, repo and live-demo buttons | A hyperspace warp tunnel that speeds up with the mouse |
| ✉️ **Contact** | A get-in-touch note, email, LinkedIn and GitHub links, and a contact form that ends in a 🌸 **sakura petal** shower | A dotted globe with data arcs, travelling packets, landing pulses and orbiting satellites |

Every page shares a scrolling **"made by Rohit Pandita"** banner, a glass header with an animated nav pill, and a **fixed footer** with my email on the left and LinkedIn and GitHub on the right.

---

## ✨ Interactive features

- 🖥️ **Boot sequence:** a terminal-style loader with a progress bar (once per session, click to skip)
- 🖱️ **Multi-cursor:** five followers float beside the real cursor (ring, crosshair, spinning hexagon, `</>` tag, live hex coordinates) plus an orbiting satellite and a neon particle trail
- 🌌 **Four WebGL scenes:** a different real-time Three.js background per page, all reacting to the pointer
- ⌨️ **Ctrl + K terminal:** a command palette with commands like `help`, `whoami`, `skills`, `resume`, `projects`, `contact`, `github`, `linkedin`, `matrix` and `clear`
- 🟩 **Matrix mode:** triggered by the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) or the `matrix` command
- ⚡ **Glitch text:** RGB-split glitch on headings
- 🔐 **Decrypt text:** headings scramble through random glyphs and "decrypt" on hover
- ⌨️ **Typewriter:** rotating job titles with a blinking block cursor
- 🧊 **3D tilt cards:** cards tilt toward the pointer with a moving glare and spotlight
- 🧲 **Magnetic buttons:** buttons pull toward the cursor, with a sweeping shine
- 💥 **Click sparks:** a ring and particle burst on every click
- 📊 **Live HUD:** FPS, clock and session uptime in the corner
- 📈 **Scroll progress bar** and **count-up stats**
- 🎬 **Page transitions:** blur, fade and slide between routes
- 🌸 **Sakura petals:** fall when a message is sent

---

## 🛡️ Contact form and spam protection

The form posts straight from the browser to **[Web3Forms](https://web3forms.com)**, which delivers messages to my inbox with no backend to run. It is sent as `FormData`, so the browser makes a simple request with no CORS preflight.

Three bot traps run **before** anything is sent:

1. 🍯 A hidden `botcheck` checkbox that real visitors can't see or reach
2. 🍯 A hidden `website` text field that bots love to fill in
3. ⏱️ A minimum fill time: humans can't complete five fields in under 4 seconds

A caught bot sees a normal "Message sent" response, but **nothing is sent**, so spam never uses up the monthly form quota. The trap fields sit off-screen and are skipped by the Tab key, screen readers and browser autofill, so real visitors are never caught.

---

## 🛠️ Tech stack

| Category | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) + [React Router 7](https://reactrouter.com/) |
| **Language** | TypeScript |
| **Build tool** | [Vite](https://vite.dev/) |
| **3D / WebGL** | [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), [Drei](https://drei.docs.pmnd.rs/), custom GLSL atmosphere shader |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) with custom theme tokens, keyframes and utilities |
| **Animation** | [Framer Motion](https://motion.dev/), `requestAnimationFrame` loops, SVG SMIL |
| **Forms** | [Web3Forms](https://web3forms.com/) with honeypot and timing traps |
| **Fonts** | Space Grotesk and JetBrains Mono |
| **Hosting** | [Vercel](https://vercel.com/) with automatic deploys from `main` |

**Performance:** the Three.js scenes are lazy-loaded as a separate chunk, pixel ratio is capped, and animations respect `prefers-reduced-motion`.

---

## 📁 Project structure

```
src/
├── App.tsx               # Routes, page transitions, global effects, keyboard shortcuts
├── data.ts               # ✏️ All content: profile, skills, experience, education, projects
├── index.css             # Tailwind v4 theme, keyframes, glitch and scanline effects
├── pages/
│   ├── Home.tsx          # Hero, portrait, stats, skills, section cards
│   ├── Resume.tsx        # Timeline, education, skills matrix, paper, certifications, PDF
│   ├── Projects.tsx      # Featured projects with illustrations and links
│   └── Contact.tsx       # Contact links and the spam-protected form
├── three/
│   └── Scenes.tsx        # Constellation, helix, warp tunnel and globe scenes
└── components/
    ├── Chrome.tsx        # Banner, header, fixed footer
    ├── Cursor.tsx        # Multi-follower cursor and particle trail
    ├── Overlays.tsx      # Boot screen, terminal, Matrix rain, sakura petals
    ├── ProjectArt.tsx    # Animated SVG project illustrations
    ├── fx.tsx            # Scramble, Typewriter, TiltCard, Magnetic, NeonButton, HUD...
    └── Icons.tsx         # LinkedIn, GitHub and UI icons
public/
├── rohit.webp            # Profile photo
├── Rohit_Pandita_Resume.pdf
└── favicon.svg           # Briefcase-and-code portfolio icon
```

---

## 🚀 Getting started

```bash
git clone https://github.com/rohpandita/portfolio.git
cd portfolio
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check and production build into dist/
npm run preview    # serve the production build locally
npm run lint       # lint with oxlint
```

### 🔑 Environment variables

| Variable | Purpose |
|---|---|
| `VITE_WEB3FORMS_KEY` | Web3Forms access key that delivers contact-form messages to my inbox. Without it, the form asks visitors to email directly. |

Copy `.env.example` to `.env` and fill it in for local development. In production it is set in the Vercel project's environment variables.

---

## ✏️ Editing content

All text lives in **`src/data.ts`**: intro, roles, stats, skills, experience, education, certifications, research paper and projects. Swap `public/rohit.webp` for a new photo, or `public/Rohit_Pandita_Resume.pdf` for a new resume.

---

## 📬 Contact

- 📧 **Email:** [rohpandita@gmail.com](mailto:rohpandita@gmail.com)
- 💼 **LinkedIn:** [linkedin.com/in/rohpandita](https://www.linkedin.com/in/rohpandita)
- 🐙 **GitHub:** [@rohpandita](https://github.com/rohpandita)

<p align="center">Designed and built by <b>Rohit Pandita</b></p>

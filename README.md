# Hüseyin Deniz — Personal Portfolio

Personal developer & researcher portfolio showcasing full-stack web engineering, **IoT & Digital Twin** systems, and satellite remote-sensing research, built with interactive **Three.js** scenes and synthesized Web Audio soundscapes.

**Live Site:** [https://huseyindeniz.me](https://huseyindeniz.me/)

---

## Highlights

- **Interactive 3D Worlds (`Three.js`):** Custom-coded Three.js scenes (digital twin hive, Earth surface & satellite scan, software service constellation) with pointer/touch controls, pixel-density capping, and automatic off-screen / hidden-tab pausing.
- **Editorial Case Study & Research Showcase:** Deep-dive BeeTwin architecture breakdown, publications, experience, and downloadable CV (`public/documents/Huseyin-Deniz-CV.pdf`).
- **Web Audio Soundscape:** Synthesized ambient soundscape and subtle interaction tones built directly with the browser Web Audio API (opt-in toggle, zero external audio assets).
- **Accessible & Motion-Aware:** Native keyboard navigation, focus management, reduced-motion support, and graceful non-WebGL fallbacks.

---

## Tech Stack

- **Core:** React 19, TypeScript 5.9, Vite 8
- **3D & Styling:** Three.js, Tailwind CSS 4, Lucide React
- **Hosting:** Vercel (`vercel.json`)

---

## Project Structure

| Path | Purpose |
| --- | --- |
| `src/main.tsx` | Application entry point and stylesheet loading order |
| `src/page.tsx` | Hero, navigation, interactive project worlds, and detail dialogs |
| `src/immersive-scene.tsx` | Three.js scenes (hive, Earth & satellite scan, constellation) and render loop |
| `src/soundscape.tsx` | Web Audio API ambient soundtrack and interaction tones |
| `src/portfolio-story.tsx` | BeeTwin case study, architecture explorer, About, Experience, Publications & Contact |
| `src/profile.ts` | Centralized contact, CV, GitHub, LinkedIn, and Google Scholar links |
| `public/documents/` | Production CV PDF |
| `public/images/` | Portrait, world artwork, and Earth surface texture |

---

## Local Development

Requires **Node.js `>= 22.13`** (see `.nvmrc`).

```bash
git clone https://github.com/huseyin-deniz/huseyindeniz-portfolio.git
cd huseyindeniz-portfolio

npm install
npm run dev
```

Open `http://localhost:5173`.

### Useful Scripts

```bash
npm run typecheck   # TypeScript type checking
npm run build       # Type-check & production build to dist/
npm run preview     # Preview production build locally
npm run format      # Format with Prettier
```

---

## Author

- **Hüseyin Deniz** — [huseyindeniz.me](https://huseyindeniz.me/) · [GitHub (@huseyin-deniz)](https://github.com/huseyin-deniz) · `huseyinn.dnz@gmail.com`

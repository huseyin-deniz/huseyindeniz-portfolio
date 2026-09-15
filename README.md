# Hüseyin Deniz — Portfolio Version 2

The editable source export of the approved production Version 2 portfolio. The original React components, content, Three.js scenes, styles and media are retained. This is a standalone application: no ChatGPT account, Sites service, Cloudflare Worker or backend is required to build or operate it.

## Quick start

Use Node.js **22.13 or later** (Node 22 LTS recommended; `.nvmrc` selects 22) and npm. Open this directory, which contains `package.json`, in VS Code.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Do not open `index.html` directly from the filesystem. To reproduce the locked dependencies in CI, use `npm ci`.

```bash
npm run typecheck
npm run build
npm run preview
```

The build creates `dist/`. Preview normally runs at `http://localhost:4173`. Both servers stop with Ctrl+C. No environment variables are required. No `.env.example` is necessary; the public contact details are ordinary source data, not secrets.

## Stack and structure

React 19, TypeScript, Vite 8, Three.js, Lucide React icons, Tailwind CSS 4/PostCSS and custom CSS. Versions and resolved dependencies are recorded in `package.json` and `package-lock.json`. Prettier is available via `npm run format`; TypeScript checks run before every production build.

| Location                                               | Responsibility                                                                                    |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `src/main.tsx`                                         | React entry point and stylesheet order                                                            |
| `src/page.tsx`                                         | Hero, navigation, three project worlds, detail dialogs, feature data, Escape/focus handling       |
| `src/immersive-scene.tsx`                              | Hive, bees, Earth texture, satellite scan, service constellation, pointer input and render loop   |
| `src/soundscape.tsx`                                   | Ambient music, interaction tones, sound toggle and audio lifecycle                                |
| `src/portfolio-story.tsx`                              | BeeTwin case study, architecture interaction, About, Experience, Publications, Contact and footer |
| `src/profile.ts`                                       | Email, CV, GitHub, LinkedIn and Google Scholar URLs                                               |
| `src/globals.css`                                      | Original world layouts, typography, imagery, transitions and responsive rules                     |
| `src/portfolio.css`                                    | Editorial sections, case study and final visual overrides                                         |
| `public/images/`                                       | Original portrait, three photographic environments and Earth texture                              |
| `public/documents/Huseyin-Deniz-CV.pdf`                | Exact current production CV                                                                       |
| `public/favicon.svg`                                   | HD monogram                                                                                       |
| `index.html`                                           | Document language, title, canonical and social metadata                                           |
| `public/robots.txt`, `public/sitemap.xml`              | Search indexing configuration                                                                     |
| `vite.config.ts`, `postcss.config.js`, `tsconfig.json` | Portable development/build configuration                                                          |
| `vercel.json`                                          | Vercel build and output settings                                                                  |

This is one page with anchor navigation, not a multi-route application. Components are deliberately kept near the original source structure to make fidelity review easy. No empty pages, hooks or utility directories are required.

## Editing content

Edit `worlds`, `featureData` and `details` in `src/page.tsx` for the three interactive worlds and their overlay stories. Edit the section markup and arrays in `src/portfolio-story.tsx` for the long-form content. All eight BeeTwin sections are present: Problem, Architecture, My Role, Technologies, Data, Results, Challenges and What I Learned. The architecture nodes have selectable explanatory content.

The approved version uses illustrative 3D acquisition and sensing scenes; it does not connect to live field telemetry. Preserve this distinction when adding future data. Planned features that were not in the approved version (such as a map comparison slider or command palette) have not been invented during export.

Styles contain intentional successive overrides. Keep the import order in `main.tsx`. Changing or consolidating those rules can alter the approved spacing, overlays and responsive behavior.

## Images, icons and fonts

All required image files are served locally from `public/images/`, using `/images/...` URLs. Replace an image at the same filename to avoid changing code; preserve its aspect ratio for the closest result. Decorative scenes are marked as decorative; the portrait has descriptive alt text. Scene geometry is editable Three.js code, not an external model or hosted embed. Lucide icons are bundled during build, and inline SVG icons remain in the components.

The original CSS font stacks are preserved (including Inter/system sans, Georgia and monospace fallbacks). No hosted font service or font binary was used by the approved source. Font rendering can vary with OS and installed fonts. `earth-surface-source.txt` retains the original texture source attribution. Photographic world images are illustrative generated artwork, not claimed to be actual drone captures. No new license has been imposed on your portfolio; dependency licenses remain with their respective packages.

## Sound

There are **no missing MP3/WAV files**. The approved soundtrack and subtle interaction effects are synthesized locally using the browser Web Audio API in `src/soundscape.tsx`. It creates sine oscillators, chords, a low-pass filter and a delay. Sound starts off and only activates after the sound button is clicked. It suspends when the tab is hidden and closes when disabled. No Spotify, Apple Music, STRFKR recording, remote audio URL or API key is involved. Edit oscillator levels, chord frequencies or timing in that component to change the sound later.

## CV and public links

The CV PDF is copied byte-for-byte from the approved website, without rewriting its content or metadata. The existing “Download CV” action opens the PDF in a new tab; the browser PDF viewer provides Save/Download, matching the approved behavior.

To update it later, replace `public/documents/Huseyin-Deniz-CV.pdf` with your new PDF. Keep the filename, or update `profile.cv` in `src/profile.ts`. Commit the replacement and let Vercel rebuild.

Update GitHub, LinkedIn, Google Scholar and email in **one place**, `src/profile.ts`. All corresponding links and the copy-email button use that data. Contact uses `mailto:` and does not submit a form or send mail through a server. Copy-email uses the Clipboard API on HTTPS or localhost; browsers that deny clipboard access receive the original manual-copy message. Scholar publication links currently open the author profile, not invented DOI pages.

## Accessibility, mobile and performance

The original native navigation links, buttons, mobile details menu, portrait alt text, dialog labels, focus loop and Escape-to-close behavior are retained. Project layers can be selected using ordinary buttons as well as scene hotspots. Pointer events support mouse and touch input, with a touch-specific instruction on coarse-pointer devices. No gyroscope permission is needed.

The original reduced-motion CSS and scene fallback remain in place. Three.js caps pixel density and rendering frequency, pauses when the scene is off-screen or the document is hidden, and reduces motion when requested. If WebGL is unavailable, photographic backgrounds and all HTML content and controls remain accessible. Animations are not removed from capable devices.

## GitHub

Create an empty repository on GitHub, then run these commands in this directory:

```bash
git init
git add .
git commit -m "Preserve approved portfolio Version 2"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace the remote placeholder with your repository URL. Dependencies, build output, caches, environment files and Vercel local settings are ignored. The exported project does not include the previous repository's history or internal hosting files. No credentials are needed in source control.

## Deploy through GitHub → Vercel

1. Push this directory to GitHub, with `package.json` at the repository root.
2. In Vercel, add a new project and import that repository.
3. Use the **Vite** framework preset and Node.js 22.x or a compatible newer version.
4. Install command: `npm ci`. Build command: `npm run build`. Output directory: `dist`.
5. No environment variables or backend integration are needed. Deploy and verify the generated preview URL.

These settings are also included in `vercel.json`. The current site uses root URLs and `#section` anchors, so no wildcard rewrite is required. If you later introduce client-side path routes, configure a fallback then. Any static host that serves `dist/` can run this app; Vercel is not a runtime dependency either.

Reference: [Vercel's Vite guide](https://vercel.com/docs/frameworks/frontend/vite), [Vite development and build guide](https://vite.dev/guide/).

## Connect huseyindeniz.me later

After deployment, add `huseyindeniz.me` in the Vercel project's Domains settings. Follow the DNS records Vercel supplies at that time in your domain registrar's control panel, and wait for verification and HTTPS activation. Choose your preferred `www` redirect if desired. This export does not create DNS records, register a domain or include domain credentials.

The canonical URL is already `https://huseyindeniz.me/`. It appears in `index.html`, `public/robots.txt` and `public/sitemap.xml`; update all three if the domain changes. The Open Graph/Twitter image uses the existing local Digital Twin artwork at the future production domain. A preview deployment may not show that sharing image until the custom domain is connected. You can replace the image reference in `index.html` later. The sitemap lists the root page; in-page anchors are not separate pages.

## Export changes and fidelity

The original source was available; this export does not reconstruct the website from screenshots or compiled HTML. Existing application components and visual assets were transferred directly. The original Next-compatible Vinext/Sites build wrapper, hosting/auth helpers and Cloudflare deployment configuration were replaced with standard Vite and React DOM. The old framework layout became `index.html` plus `src/main.tsx`. Metadata was expanded for your canonical domain. No existing content, worlds or sound features were intentionally removed.

The standalone app renders its body client-side, whereas the previous framework could render an initial HTML body on the server. Metadata is present directly in HTML, but content indexing relies on JavaScript-capable crawlers. This delivery has no server runtime. This bootstrapping difference does not change the rendered interactive page. No analytics, authentication or database was used by the approved portfolio itself; descriptions of BeeTwin backend services are portfolio content, not required portfolio infrastructure.

See `VERIFICATION.md` for performed checks and practical testing limits. Keep this export as your Version 2 baseline before making optional improvements.

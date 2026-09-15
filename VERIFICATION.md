# Export verification

Checked on 15 September 2026. This report distinguishes executable checks from source preservation; it is not a claim of exhaustive browser certification.

## Passed

- `npm install` completed using the public npm registry.
- Clean `npm ci` completed from the delivered lockfile. All 105 resolved lockfile URLs point to the public npm registry.
- `npm run build` passed TypeScript checking and Vite production bundling after formatting. No missing imports or build errors.
- `npm run dev` started successfully on loopback. `npm run preview` started successfully. Production HTML, JS, CSS and every file under `public/` were requested over local HTTP; all assets returned their exact file bytes.
- All seven original application/component/data/style files compare equal after applying the same Prettier formatting to both versions. There were no application behavior edits.
- All eight original static files, including the CV PDF, portrait, photographic worlds, Earth texture, attribution and favicon, are byte-identical. `asset-integrity.json` records SHA-256 hashes. The only new public files are robots.txt and sitemap.xml.
- A DOM integration harness mounted the real React application and exercised: all three world selections; all three project dialogs; humidity feature selection; Escape and return-button closing; all four architecture stages and their explanations; valid section anchor targets; About, Experience, Research and Contact presence; mobile menu closing; CV/social/mailto links; copy-email action and confirmation text.
- The clipboard API was mocked in that DOM harness to verify the exact email written and the resulting UI. This is not an actual operating-system clipboard test.
- The no-WebGL fallback was exercised in the DOM harness: the HTML interface stayed functional.
- Source and configuration scanning found no common secret/key patterns, internal asset hosts or previous hosted-domain runtime references. No private environment files, auth helpers, original Git history, hosting credentials, node_modules, dist or build caches are included in the ZIP.
- The original site checkout remained unchanged.

## Testing limits

The supervised preview reported running, but the provided browser could not connect to it. Consequently this export did **not** receive a fresh rendered desktop/tablet/mobile screenshot comparison, GPU scene/hotspot test, real touch-device test, audible playback test or real clipboard permission test. Existing responsive rules, pointer interactions, reduced-motion behavior, 3D animation code and audio synthesis are retained exactly and compile successfully, but preservation and DOM tests do not substitute for those device checks.

GitHub, LinkedIn and Scholar URLs are preserved and their rendered link targets were checked. Their destination pages were not independently verified for availability, redirects or sign-in restrictions. Email was not sent. CV HTTP bytes were checked; opening the native browser PDF viewer was not tested.

The build emits a non-failing chunk-size advisory because Three.js is bundled with the application (approximately 761 kB minified JavaScript, 206 kB gzip). No optional loading redesign was applied during the preservation export.

## Final device check after extracting

1. Run `npm install` and `npm run dev`, open localhost in a WebGL-capable browser.
2. At desktop, tablet and phone sizes, inspect the hero and all lower sections for overflow; open the mobile menu and follow Contact.
3. Switch all three worlds, open each project, move the pointer or drag on touch, select feature markers and corresponding buttons; close using Escape and the return control.
4. Open the full BeeTwin case study, select all architecture stages, and use the section links.
5. Toggle sound on, switch worlds/features, then turn it off. Confirm off-by-default behavior after reloading.
6. Enable reduced motion in your OS, reload and verify the calmer scene and readable content.
7. Open the CV and social links. Click Copy email on localhost or HTTPS and paste into a local text editor.
8. Run `npm run build` and `npm run preview`, then repeat a brief smoke check before connecting the custom domain.

These remaining checks require an accessible graphical browser/device and are disclosed rather than reported as passed.

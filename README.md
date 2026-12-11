# Piña Anghang — Premium Website

## Files
- `index.html` — page structure and inline SVG artwork
- `css/style.css` — original layout styles plus the cinematic visual redesign
- `js/script.js` — scroll effects, ingredient/flavour interactions, food pairings, team list, freshness display and order-message builder

## Run locally
Open `index.html` in a modern browser. For the best clipboard and local-preview behavior, run a local server (for example, VS Code Live Server).

## Customize
- Change colors and typography in `:root` near the top of `css/style.css`.
- Change team names in the `NM` array in `js/script.js`.
- Update the price, phone number, address, and batch dates in `index.html` and `js/script.js` where they appear.
- The bottle and ingredient illustrations are inline SVG symbols in `index.html`; no external image assets are required.

The website uses Google Fonts (Fraunces and Bricolage Grotesque) when internet access is available, with system fallbacks.

## Mobile and performance notes
- Scroll work runs in a single `requestAnimationFrame` loop with cached geometry; the progress bar and parallax only use `transform`.
- On touch or low-power devices the page gets `html.lite`, which swaps blur, blend-mode, noise-filter and shadow effects for cheap equivalents. Every animation is kept.
- Looping animations pause while off screen (`.paused`).
- The story section crossfades colour layers and uses `svh` units so the browser address bar no longer causes jumps.

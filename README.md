# EcoMind.AI

EcoMind.AI is a lightweight, responsive static website that helps people find practical reuse ideas and recycling guidance for everyday materials.

**Live site:** [https://akshathau.github.io/EcoMind/](https://akshathau.github.io/EcoMind/)

## What it does

- Suggests reuse ideas and recycling guidance for plastic, textiles, paper, glass, metal, and wood.
- Accepts a written description or a selected material.
- Lets visitors select an image for an in-page preview. The image is not uploaded or analyzed.
- Tracks reused and recycled items, estimated waste diverted, and estimated CO2 avoided.
- Saves each visitor's activity history in that browser's local storage.
- Adapts to mobile and desktop screen sizes.

## How it works

This project is plain HTML, CSS, and JavaScript. Idea suggestions are selected from a built-in local library in `app.js`; the site does not call an AI service or backend. The dashboard is local to each browser and is not shared between devices. The CO2 figures are simple estimates for demonstration, not independently verified measurements. Recycling guidance is general; visitors should check local rules.

Google Fonts are loaded from Google's font CDN. If that service is unavailable, the page falls back to system fonts.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and structure |
| `styles.css` | Responsive layout, colors, and visual styles |
| `app.js` | Material ideas, form behavior, photo preview, and browser-local dashboard |
| `.gitignore` | Ignores local secrets, keys, dependencies, and generated files |

## Run locally

No dependencies or build step are required. From the project directory, start a simple static server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). If Python is not installed, open the folder in an editor with a static-site preview extension, such as Live Server in Visual Studio Code.

## Publish and update the site

The site is hosted with GitHub Pages from the `main` branch and the repository root. There is no build command or output folder.

To publish future changes from a local checkout:

```bash
git add .
git commit -m "Describe the change"
git push origin main
```

GitHub Pages automatically starts a deployment after a push to `main`. Check **Actions** in the [EcoMind repository](https://github.com/akshathau/EcoMind/actions) and wait for the **pages build and deployment** run to succeed. The published site is at [https://akshathau.github.io/EcoMind/](https://akshathau.github.io/EcoMind/).

To configure hosting in GitHub, open the repository's **Settings > Pages** and set **Source** to **Deploy from a branch**, **Branch** to **main**, and the folder to **/(root)**, then save. GitHub Pages must be enabled for the repository. The default `github.io` domain supports HTTPS.

## Privacy and safety notes

- Do not commit passwords, API keys, private certificates, or `.env` files. The provided `.gitignore` excludes common local secret and generated-file patterns.
- The photo picker creates a local preview only; it does not upload the selected file.
- Activity descriptions, notes, and totals stay in the visitor's browser storage. Clearing browser site data removes that local history; the dashboard also has a **Clear my local history** control.
- The site has no server-side accounts, database, or synchronization.

## License

No license is currently included. Add a `LICENSE` file before reusing or distributing this project under specific terms.

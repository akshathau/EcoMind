# EcoMind.AI

EcoMind.AI is a lightweight, responsive static website that helps people find practical reuse ideas and recycling guidance for everyday materials.

**Live site:** [https://akshathau.github.io/EcoMind/](https://akshathau.github.io/EcoMind/)

## What it does

- Offers seven reuse projects and recycling guidance for plastic, textiles, paper, glass, metal, wood, and rope/cordage.
- Provides item-specific offline starter guides for common household waste, food scraps, textiles, electronics, and specialty items.
- Accepts a written description or a selected material.
- Lets visitors describe an item or submit a JPG, PNG, or WebP image (up to 4 MB) for tailored suggestions when the API is configured.
- Tracks reused and recycled items, estimated waste diverted, and estimated CO2 avoided.
- Saves each visitor's activity history in that browser's local storage.
- Adapts to mobile and desktop screen sizes.

## How it works

The frontend is plain HTML, CSS, and JavaScript. When configured, it sends a description and optional image to a Cloudflare Worker that calls Workers AI and returns structured, object-specific suggestions. The Worker keeps the AI binding on the server and never exposes a provider key in browser code. AI suggestions are generated from the provided item; they are not live Google search results and currently do not include citations. Without the Worker URL, the site offers built-in material ideas, curated offline guides in `item-guides.js` for common paper, glass, metal, textile, food, electronics, and plastic items, and clearly labeled general starter guidance for other text descriptions. Photo identification requires the online AI service. The dashboard is local to each browser and is not shared between devices. CO2 figures are demonstration estimates, not independently verified measurements. Recycling guidance is general; visitors should check local rules.

Google Fonts are loaded from Google's font CDN. If that service is unavailable, the page falls back to system fonts.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and structure |
| `styles.css` | Responsive layout, colors, and visual styles |
| `app.js` | Material ideas, form behavior, photo preview, and browser-local dashboard |
| `item-guides.js` | Curated offline reuse and disposal guides matched to common item descriptions |
| `api-config.js` | Public Worker URL configuration; leave blank until the API is deployed |
| `worker/src/index.js` | Cloudflare Worker API, input validation, AI call, and response normalization |
| `worker/wrangler.jsonc` | Worker AI binding, allowed origins, and request rate limit |
| `.gitignore` | Ignores local secrets, keys, dependencies, and generated files |

## Enable tailored AI suggestions

The GitHub Pages frontend cannot run server-side code. Deploy the separate Worker in `worker/` to Cloudflare, then point the static site at its public URL.

1. Install Node.js, open a terminal in the project, and run:

   ```bash
   cd worker
   npx wrangler login
   npx wrangler deploy
   ```

2. The Worker uses the Cloudflare Workers AI binding and the `@cf/mistralai/mistral-small-3.1-24b-instruct` model for both text and image requests. The model accepts image inputs and structured JSON output. [Model details](https://developers.cloudflare.com/workers-ai/models/mistral-small-3.1-24b-instruct/)
3. Copy the deployed `workers.dev` URL into `window.ECOMIND_API_URL` in `api-config.js` (for example, `https://ecomind-suggestions-api.<your-workers-subdomain>.workers.dev`). This is a public URL, not a secret.
4. Push that `api-config.js` change to `main`. GitHub Pages will publish the frontend update. The Worker allows the EcoMind GitHub Pages origin and localhost development origins; change `ALLOWED_ORIGINS` in `worker/wrangler.jsonc` only if the site uses another domain.
5. Check the Worker health endpoint at `<workers.dev URL>/health`. It should return `{"ok":true,"aiReady":true}`. Then try descriptions such as “old phone” and test an image from the site.

Workers AI currently publishes a free daily allocation of 10,000 Neurons. Usage above that requires a Workers Paid plan and is billed; requests will fail after the free limit on a Free plan. Review [current pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) and your Cloudflare account’s billing settings before enabling paid usage. The Worker also applies an approximate per-IP limit of 8 suggestion requests per minute, per Cloudflare location; rate limits are not a strict global spending cap.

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
- When the API URL is configured, the selected photo is sent to Cloudflare for analysis. EcoMind does not save uploaded photos. Avoid uploading images containing private or sensitive information.
- Activity descriptions, notes, and totals stay in the visitor's browser storage. Clearing browser site data removes that local history; the dashboard also has a **Clear my local history** control.
- The site has no server-side accounts, database, or synchronization.

## License

No license is currently included. Add a `LICENSE` file before reusing or distributing this project under specific terms.

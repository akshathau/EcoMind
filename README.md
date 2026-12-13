# EcoMind — Give Waste a Second Life

EcoMind is a responsive, static website for exploring reuse ideas, checking general recycling guidance, and tracking activities in the current browser.

**Live website:** https://akshathau.github.io/EcoMind/
**GitHub repository:** https://github.com/akshathau/EcoMind

## Features

- Built-in reuse ideas and recycling notes for plastic, paper, cardboard, textiles, glass, metal, wood, and rope.
- Curated item-specific offline guidance in `item-guides.js`.
- Optional Cloudflare Workers AI photo classification for six material classes: plastic, paper, cardboard, textile/clothes, glass, and metal.
- A required material confirmation/correction step after photo analysis.
- No confidence score is displayed. The configured model does not provide a calibrated probability score.
- Clear error handling when the image service is not configured or unavailable. A photo preview by itself is never described as image analysis.
- Step-by-step idea instructions, material-specific recycling guidance, and safety notes.
- Activity history saved in browser local storage, with total reuse/recycling counts, user-entered weight, and category counts.
- Responsive desktop and mobile layout.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Existing page structure and accessible controls |
| `styles.css` | Existing responsive EcoMind design and visual styles |
| `app.js` | Material ideas, photo flow, confirmation, activity logging, and dashboard |
| `item-guides.js` | Curated offline guides for common objects |
| `api-config.js` | Public Worker URL setting; contains no secret |
| `worker/src/index.js` | Cloudflare Worker routes, validation, AI calls, and JSON responses |
| `worker/wrangler.jsonc` | Worker name, Workers AI binding, CORS origins, and per-IP rate limit |
| `.gitignore` | Excludes local secrets, dependencies, and generated files |

## Photo identification setup

GitHub Pages only serves the frontend. Genuine image analysis requires a separately deployed Cloudflare Worker with access to Workers AI.

1. Install a current Node.js release and authenticate Wrangler with the Cloudflare account that owns the site’s Worker.
2. From the project folder, deploy the existing Worker:

   ```powershell
   cd worker
   npx wrangler login
   npx wrangler deploy
   ```

3. The Worker uses the server-side `AI` binding and the `@cf/mistralai/mistral-small-3.1-24b-instruct` model. It has no provider API key in frontend code. Review current model availability and Cloudflare account limits before deployment.
4. Open `../api-config.js` and set `window.ECOMIND_API_URL` to the exact deployed `workers.dev` origin, for example `https://ecomind-suggestions-api.<your-workers-subdomain>.workers.dev`. Do not include a route, slash suffix, token, or secret.
5. Commit and push the `api-config.js` change to `main`; GitHub Pages will publish it. The allowed production origin is already set to `https://akshathau.github.io`. Add a new exact origin to `ALLOWED_ORIGINS` in `wrangler.jsonc` and redeploy if you use a custom domain.
6. Open `<Worker URL>/health`. A configured deployment should respond with `{"ok":true,"aiReady":true}`. The frontend calls `/api/identify` for photos and `/api/suggest` for text suggestions.
7. Test a photo in the live site. It should show “Photo analysis complete,” a best-match material, and a confirmation menu. If the Worker is unreachable, the page reports an error and does not claim the photo was identified. A manually selected material can still be used to get the built-in ideas.

The Worker allows JPEG, PNG, and WebP data URLs up to 4 MB, checks request size and format, restricts browser origins, and applies an 8-request-per-minute per-IP rate limit. The image is sent to Cloudflare for analysis and is not stored by EcoMind. Avoid uploading private or sensitive images. Cloudflare plan limits and any applicable AI usage charges depend on the account; review the current Cloudflare dashboard and pricing before enabling paid usage.

## Dashboard and environmental figures

Activity records are stored only in the visitor’s browser and are not synchronized to another device. The dashboard counts confirmed reuse and recycling activities by material. Weight is the amount entered by the visitor; it is not independently measured. EcoMind does not calculate CO₂ savings or claim an emissions benefit because it has no documented, item-specific calculation method.

## Run locally

No build step is required for the static frontend. From the project root, run:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000. The Worker’s configured origins include `http://localhost:8000` and `http://127.0.0.1:8000`.

## Publish updates

The public site uses GitHub Pages from the `main` branch and repository root. From the project root:

```powershell
git add index.html styles.css app.js item-guides.js api-config.js worker README.md
git commit -m "Fix photo material identification"
git push origin main
```

Check the repository’s **Actions** tab for the Pages deployment. The live page is https://akshathau.github.io/EcoMind/.

## Safety and privacy

- Never put Cloudflare API tokens, passwords, or private credentials in frontend files or commit them to GitHub. `api-config.js` contains only a public service URL.
- Photo uploads are sent to the configured Cloudflare Worker for processing and are not saved by EcoMind.
- Reuse ideas are suggestions; inspect item condition and follow the stated precautions.
- Recycling acceptance varies by location. Confirm current instructions with the local waste service or collection provider.
- Activity descriptions, notes, and totals remain in local browser storage. Clearing site data or using the dashboard’s clear control removes them.

## License

No license is included. Add a `LICENSE` file before redistributing the project under specific terms.

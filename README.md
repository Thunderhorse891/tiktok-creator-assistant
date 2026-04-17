# Still Haven TikTok Video Assistant

A lightweight, reviewable web app to plan and generate TikTok concepts for **The Silos at Still Haven** (Central Texas).

## What this app includes

- Brand guardrails to keep voice grounded and accurate.
- Creator photo anchor that is always injected into generated outputs.
- Concept planner with audience, goal, angle, and format controls.
- Hook/caption/script generator with tone and runtime options.
- 7-day posting plan builder.
- Seeded starter library aligned to a veteran-owned hospitality project in development.

## Run locally

Because this is a static app, you can run it with any local static server.

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Files

- `index.html` – UI layout.
- `styles.css` – visual styling.
- `app.js` – seeded data, generation logic, and interactions.

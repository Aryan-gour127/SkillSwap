# Deployment, Build & Troubleshooting Guide

This guide covers building SkillSwap for production, deploying the static SPA bundle, and resolving common development issues.

---

## 1. NPM Scripts (`package.json`)

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `vite` | Starts local Vite dev server on `http://localhost:3000` (`open: true`) |
| `npm run build` | `vite build` | Compiles production assets into `dist/` |
| `npm run preview` | `vite preview` | Serves the compiled `dist/` folder locally for smoke testing |

---

## 2. Static Hosting & SPA Routing

Because SkillSwap uses React Router v7 `<BrowserRouter>` (`src/App.jsx`), direct visits or browser refreshes on deep routes such as `/matches`, `/passport`, or `/community/circ-1` require your static host to fall back to `index.html`.

### Vercel (`vercel.json`)
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Netlify (`public/_redirects`)
```text
/* /index.html 200
```

### Vite Configuration Notes (`vite.config.js`)
- Path alias `@` maps to `./src`.
- Production output directory defaults to `dist/`.

---

## 3. Troubleshooting

### Stale Demo State in `localStorage`
- **Symptom**: Old exchanges, modified skills, or depleted credits persist across reloads.
- **Fix**: Open the **Profile Menu -> Reset Demo**, click **Reset Demo State** in `/settings`, click **Reset Demo DB** in `/admin`, or run `localStorage.clear()` in DevTools.

### Port `3000` Already in Use
- **Fix**: Stop the conflicting process or pass a different port via CLI:
  ```bash
  npm run dev -- --port 3001
  ```

### Digital Skill Passport PDF Print Formatting
- Use the **Print / PDF Export** button on `/passport` (`window.print()`).
- `@media print` rules in [`src/index.css`](../src/index.css) automatically hide `nav`, `footer`, `.no-print`, `button`, and `.ai-assistant-btn` while preserving the `.passport-print-container` card.
- Enable **Background graphics** in the browser print dialog so skill progress bars render cleanly.

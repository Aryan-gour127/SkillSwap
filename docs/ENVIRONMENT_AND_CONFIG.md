# Environment, Fonts & Build Configuration Reference

This guide summarizes the root configuration files controlling SkillSwap's HTML shell, CSS pipeline, Vite bundler, and environment variables.

---

## 1. HTML Entry Shell (`index.html`)

- **Title & Meta**: `SkillSwap — AI-Powered Peer-to-Peer Skill Economy` with description meta tag.
- **Inline SVG Favicon**: Embedded orange (`#FF5733`) exchange arrow icon (`data:image/svg+xml`) so no external icon asset request is required.
- **Google Fonts Preconnect & Families**:
  - `JetBrains Mono` (weights `400`, `500`, `600`, `700`)
  - `Newsreader` (normal & italic, weights `400`, `500`, `600`)
  - `Plus Jakarta Sans` (weights `400`–`800`)
  - `Space Grotesk` (weights `500`, `600`, `700`)
- **Root Mount**: `<div id="root"></div>` styled via `body` classes `bg-cream-100 text-charcoal-900 font-sans selection:bg-coral-500 selection:text-white antialiased min-h-screen`, loading `/src/main.jsx`.

---

## 2. CSS & Bundler Configuration

### PostCSS (`postcss.config.js`)
Configures `tailwindcss` and `autoprefixer` plugins in ES module syntax.

### Vite (`vite.config.js`)
- Enables `@vitejs/plugin-react`.
- Defines `@` alias resolving to `./src`.
- Starts local development server on port `3000` with `open: true`.
- Configures `build.rollupOptions.output.manualChunks` to split `charts-vendor`, `motion-vendor`, `icons-vendor`, and `react-vendor`.

---

## 3. Environment Template (`.env.example`)

Copy `.env.example` to `.env` when running or extending `server/server.js`:
- `PORT=5000`, `NODE_ENV=development`
- `MONGODB_URI=mongodb://localhost:27017/skillswap`
- `JWT_SECRET`, `JWT_EXPIRE=30d`
- `OPENAI_API_KEY`, `GEMINI_API_KEY`
- `CLIENT_URL=http://localhost:3000`

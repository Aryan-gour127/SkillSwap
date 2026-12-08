# Security, Privacy & Secret Management Guide

This document outlines SkillSwap's current client-side data model, secret management practices, and planned server-side security controls.

---

## 1. Current Client-Side Storage & Demo Boundaries

In the current standalone browser mode:
- **No external API keys are bundled in `src/`**: All AI matching (`matchingService.js`), AI Advisor responses (`AIAssistantModal.jsx`), and seed records (`seedData.js`) execute locally in the browser.
- **Browser Persistence**: `AppContext` writes demo session state (`skillswap_user`, `skillswap_exchanges`, `skillswap_transactions`, `skillswap_notifications`, and initial keys `skillswap_users`, `skillswap_communities`, `skillswap_services`) to `localStorage`.
- **Demo Authentication Notice**: `LoginPage`, `RegisterPage`, and the Navbar persona switcher (`switchUser`) operate on client-side seed state for interactive evaluation and are **not** backed by real password verification or signed JWTs yet.

---

## 2. Secret & Environment Hygiene

- Template variables live in [`.env.example`](../.env.example) (`PORT`, `NODE_ENV`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRE`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, `CLIENT_URL`).
- **Never commit `.env` files or real credentials.** Note that the current [`.gitignore`](../.gitignore) only lists `node_modules` — ensure `.env` and `.env.local` are added to `.gitignore` before storing local secrets.
- Never expose `OPENAI_API_KEY`, `GEMINI_API_KEY`, or `JWT_SECRET` in `VITE_*` client environment variables; route LLM calls through `server/`.

---

## 3. Production Backend Hardening Checklist (`server/`)

When promoting the starter Express server (`server/server.js`) and schemas (`server/models/`) to production:
1. **Password Hashing**: Hash `userSchema.password` with `bcryptjs` (`>= 10` salt rounds) before persistence; never return password hashes in API responses.
2. **JWT & Protected Routes**: Issue signed JWTs using `process.env.JWT_SECRET` (`JWT_EXPIRE=30d`), enforce `authMiddleware` on private endpoints, and enforce `roleMiddleware` on `/college` and `/admin` routes.
3. **CORS & Headers**: Restrict `cors({ origin: process.env.CLIENT_URL, credentials: true })` to verified frontend origins and add `helmet` security headers.
4. **Validation & Rate Limiting**: Validate request payloads (e.g., email domain, credit amount bounds, exchange state transitions) and apply rate limiting on `/api/auth/*` and AI endpoints.

---

## 4. Vulnerability Reporting

See [`SECURITY.md`](../SECURITY.md) for supported versions and responsible disclosure instructions.

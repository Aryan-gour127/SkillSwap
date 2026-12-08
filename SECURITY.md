# Security Policy

## Supported Versions

| Version | Supported | Notes |
| :--- | :---: | :--- |
| `1.0.x` | ✅ | Current Vite + React client and starter Express schemas |

---

## Scope & Current Architecture

- **Frontend (`src/`)**: Runs as a client-side SPA with local seed data (`src/data/seedData.js`) and `localStorage` persistence (`AppContext.jsx`).
- **Backend (`server/`)**: Contains starter Express server (`server/server.js`) and schema definitions (`server/models/User.js`, `server/models/Exchange.js`) for future database & JWT wiring.

---

## Reporting a Vulnerability

If you discover a security issue (for example, XSS in user-rendered notes/posts, exposed secrets, or insecure dependency vulnerabilities):

1. **Do not** open a public GitHub issue with exploit details or sensitive credentials.
2. Report the issue privately to the repository maintainer via GitHub Security Advisories or direct contact with reproduction steps and affected file paths.
3. For dependency advisories, run `npm audit` locally and include the package name and advisory ID in your report.

We aim to acknowledge reports promptly and release fixes in the next patch update.

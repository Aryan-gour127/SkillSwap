# Changelog

All notable changes and documentation milestones for **SkillSwap** are recorded in this file.

---

## [1.0.0] — Initial Platform & Documentation Suite

### Added — Core Application (`src/`, `server/`)
- **Editorial Design System**: Configured Tailwind theme (`cream`, `charcoal`, `coral`, `sun`, `olive`, `sand`), custom editorial utility classes, print stylesheet (`@media print`), and SVG graphic accents (`Starburst`, `Squiggle`, `DoodleLoop`, `ComicBadge`).
- **6-Factor AI Semantic Matching Engine** (`src/services/matchingService.js`): Weighted scoring across skill compatibility (40%), goal synergy (20%), availability (15%), experience (10%), proximity (10%), and reputation (5%) with 9 domain clusters.
- **State Store & Persistence** (`src/context/AppContext.jsx`): Centralized state for `currentUser`, `users`, `exchanges`, `transactions`, `communities`, `services`, `notifications`, and `chatThreads` with `localStorage` synchronization and demo persona switching.
- **Complete Page Suite**:
  - Public & Auth: `/`, `/login`, `/register`, `/forgot-password`, `/onboarding` (6-step wizard)
  - Core Economy: `/dashboard`, `/discover`, `/matches`, `/exchanges`, `/exchange/:id`, `/credits`, `/messages`, `/profile/:username`, `/passport`
  - Community & Marketplace: `/community`, `/community/:id`, `/services`, `/services/:id`, `/services/create`
  - Institutional & Ops: `/college`, `/admin`, `/settings`
- **Global Widgets**: `GlobalSearchModal` (`⌘K`), `AIAssistantModal` (`Ask SkillSwap AI`), and `Toast` alerts.
- **Starter Backend Scaffolding**: `server/server.js` (`/api/health`), `server/models/User.js`, `server/models/Exchange.js`, and `.env.example`.

### Added — Documentation (`README.md`, `HOW_IT_WORKS.md`, `CONTRIBUTING.md`, `docs/`)
- Architecture, AI matching engine, credit economy & passport, design system, pages & demo guide, backend/API, college SaaS & admin, AI advisor & search, community circles, messaging & notifications, services marketplace, auth & onboarding, discovery marketplace, data model & seeding, responsive layout, deployment & troubleshooting, and product glossary.

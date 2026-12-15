# Changelog

All notable changes and documentation milestones for **SkillSwap** are recorded in this file.

---

## [1.9.0] — Safe Persistence, Dynamic Credit Analytics, 404 Routing & Code Splitting

### Added
- `src/utils/storage.js` (`readStorageJson`, `writeStorageJson`) with unit tests in `tests/storage.test.js`
- `src/utils/creditAnalytics.js` (`computeCreditStats`, `buildCreditChartData`) with unit tests in `tests/creditAnalytics.test.js`
- `NotFoundPage` (`src/pages/NotFound/NotFoundPage.jsx`) wired to wildcard `*` fallback route in `App.jsx`
- `tests/routesAndNavigation.test.js` verifying core route declarations and 404 fallback
- Persisted `joinedCircles` (`skillswap_joined_circles`) and `toggleJoinCommunity` action in `AppContext`

### Improved & Fixed
- Migrated `AppContext.jsx` to `readStorageJson` / `writeStorageJson`
- Dynamic credit summary metrics and chronological chart series in `CreditsPage.jsx`
- Merged completed exchange reviews with deduplicated testimonials on `ProfilePage.jsx`
- Synced `SettingsPage.jsx` inputs on persona switch and persisted notification preferences (`skillswap_prefs`)
- Persisted `AdminDashboardPage.jsx` verification queue (`skillswap_admin_requests`) with `Restore Sample Queue`
- Generated normalized `username` slug on `RegisterPage.jsx` and resolved taxonomy categories in `OnboardingPage.jsx`
- Applied `formatCurrencyINR`, controlled brief state, and `aria-pressed` accessibility state in `ServiceCard.jsx` and `CommunityCard.jsx`
- Lazy-loaded `CommunityDetailPage`, `ServiceDetailPage`, and `CreateServicePage` in `App.jsx`
- Updated `docs/ARCHITECTURE.md`, `docs/COMMUNITY_CIRCLES.md`, `docs/PAGES_AND_DEMO_GUIDE.md`, and `docs/QA_CHECKLIST.md`

---

## [1.8.0] — Route Code-Splitting, Exporters, CSV Reports & UX Polish

### Added
- `src/utils/exporters.js` (`buildCampusReportCSV`, `downloadTextFile`) with unit tests in `tests/exporters.test.js`
- Real CSV accreditation report export in `CollegeAdminPage.jsx`
- `EmptyState` fallbacks in `MatchesPage.jsx` and `CreditsPage.jsx`

### Improved & Fixed
- Lazy-loaded `CreditsPage`, `PassportPage`, `CollegeAdminPage`, and `AdminDashboardPage` with `<Suspense>` in `App.jsx`
- Replaced `window.alert` in `Footer.jsx` newsletter signup with controlled form validation and `showToast`
- Aligned `selectedSemester` state with `<option>` values in `CollegeAdminPage.jsx`
- Applied `formatCurrencyINR` consistently in `ServiceDetailPage.jsx` and `aria-pressed` filter controls in `MatchesPage.jsx`

---

## [1.7.0] — Vendor Bundle Splitting & Build Docs

### Improved
- Configured `build.rollupOptions.output.manualChunks` in `vite.config.js` to split `charts-vendor`, `motion-vendor`, `icons-vendor`, and `react-vendor`
- Updated `docs/ACCESSIBILITY_AND_PERFORMANCE.md` and `docs/ENVIRONMENT_AND_CONFIG.md` with vendor chunking details

---

## [1.6.0] — Pure Services, Persistence, ErrorBoundary & Test Expansion

### Added
- `src/utils/formatters.js` pure helpers (`formatCurrencyINR`, `formatCredits`, `computeWeightedReputation`, `getVerificationTier`) with unit tests in `tests/formatters.test.js`
- `src/services/aiAdvisorService.js` contextual reply generator with unit tests in `tests/aiAdvisorService.test.js`
- `tests/serverSchemas.test.js` validating `User` & `Exchange` model enums and `.env.example` keys
- `src/components/common/StateViews.jsx` (`EmptyState`, `ErrorState`) and `src/components/common/ErrorBoundary.jsx` wrapping routes in `App.jsx`
- `addCommunity` and `addService` actions with `localStorage` persistence in `AppContext.jsx`
- Per-exchange `localStorage` scratchpad sync (`skillswap_notes_<id>`) and real `.md` download in `ExchangeDetailPage.jsx`

### Fixed & Improved
- Personalized `LoginPage.jsx` welcome toast using matched user's first name
- Computed `PassportPage.jsx` level badge and 5-tier progression dynamically from user stats
- Added `role="dialog"`, `aria-modal`, `Escape` closing in `AIAssistantModal.jsx`, `aria-pressed` in `CreditsPage.jsx`, and `aria-label` in `MessagesPage.jsx`

---

## [1.5.0] — Deep-Link Discovery, Navbar Accessibility & Seed Data Tests

### Fixed
- Wired `?skill=` URL query parameter deep-linking via `useSearchParams` in `DiscoverPage.jsx` so search suggestions from `GlobalSearchModal` pre-populate and clear cleanly

### Improved
- Added `aria-label`, `aria-expanded`, `aria-haspopup`, and `Escape` key dismissal to `Navbar.jsx` search, notification, and profile dropdown controls

### Added
- Expanded `tests/matchingService.test.js` factor breakdown assertions (location, availability, experience, reputation, and `reasonSummary`)
- Added `tests/seedData.test.js` validating referential integrity and counts across `MOCK_USERS`, `SKILL_TAXONOMY`, `INITIAL_EXCHANGES`, and `INITIAL_SERVICES`

---

## [1.4.0] — Accessibility, Toast Lifecycle & Matching Unit Tests

### Fixed
- Wired `dismissToast` in `AppContext.jsx` to `Toast` `onClose` in `App.jsx` and cleared stale toast timeouts via `useRef`

### Improved
- Added `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, and accessible close button labels in `Modal.jsx`
- Added backdrop-click dismissal, `Cmd/Ctrl+K` toggle behavior, and dialog ARIA attributes in `GlobalSearchModal.jsx`
- Rendered `Toast` inside a persistent `aria-live="polite"` region in `FeedbackComponents.jsx`

### Added
- Unit tests for `matchingService.js` in `tests/matchingService.test.js` (`npm test`) and CI test execution in `.github/workflows/ci.yml`
- `.editorconfig` for consistent UTF-8, LF, and 2-space indentation across editors

---

## [1.3.0] — License & Skill Taxonomy Reference

### Added
- `LICENSE` (MIT License) at repository root
- `docs/SKILL_TAXONOMY_REFERENCE.md` cataloging all 28 seeded skills and 12 categories

---

## [1.2.0] — CI Workflow, Conduct & Session Room Docs

### Added
- `CODE_OF_CONDUCT.md` community and contributor behavior guidelines
- `docs/ENVIRONMENT_AND_CONFIG.md` covering `index.html`, Google Fonts, `postcss.config.js`, `vite.config.js`, and `.env.example`
- `docs/EXCHANGE_SESSION_ROOM.md` detailing `/exchanges` tabs and `/exchange/:id` WebRTC session rooms
- `.github/workflows/ci.yml` automated Vite build check on `master` / `main`

---

## [1.1.0] — Documentation Deep-Dives & Repository Health

### Added — Reference Documentation (`docs/`)
- **Component & Modal Specs**: `docs/COMPONENT_API.md`, `docs/CARDS_AND_MODALS.md`, `docs/STYLING_REFERENCE.md`
- **Page Walkthroughs**: `docs/LANDING_AND_DASHBOARD.md`, `docs/PROFILE_AND_VERIFICATION.md`
- **Engineering & Quality**: `docs/QA_CHECKLIST.md`, `docs/SECURITY_AND_PRIVACY.md`, `docs/ACCESSIBILITY_AND_PERFORMANCE.md`, `docs/API_BLUEPRINT.md`

### Added — Repository Governance & GitHub Templates
- `SECURITY.md` vulnerability disclosure policy
- `.github/ISSUE_TEMPLATE/bug_report.md` and `.github/ISSUE_TEMPLATE/feature_request.md`
- `.github/PULL_REQUEST_TEMPLATE.md`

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

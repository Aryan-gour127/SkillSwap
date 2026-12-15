# System Architecture & State Management

This document explains SkillSwap's client-side application shell, routing topology, global state management in `src/context/AppContext.jsx`, and browser persistence layer.

---

## 1. Application Entry & Shell (`src/main.jsx`, `src/App.jsx`)

The React 19 application mounts at `src/main.jsx` and wraps all views inside `<AppProvider>` and `<BrowserRouter>`.

```mermaid
graph TB
    Main[src/main.jsx] --> Provider[AppProvider - src/context/AppContext.jsx]
    Provider --> Router[BrowserRouter - src/App.jsx]
    Router --> Layout[AppLayout]
    Layout --> NavCheck{Public/Auth Route?}
    NavCheck -->|No| Navbar[Navbar + Footer + MobileNav]
    NavCheck -->|Yes| Pages[Route Views]
    Navbar --> Pages
    Layout --> GlobalModals[GlobalSearchModal + AIAssistantModal + Toast]
```

### Layout Shell Behavior (`AppLayout`)
`AppLayout` inspects `useLocation().pathname` to toggle chrome visibility:
- **Chrome hidden** (`Navbar`, `Footer`, and `MobileNav` omitted) on public/onboarding routes:
  - `/`, `/login`, `/register`, `/forgot-password`, `/onboarding`
- **Chrome active** on all authenticated application routes (`/dashboard`, `/discover`, `/matches`, `/exchanges`, etc.).
- **Global overlays** always mounted inside `AppLayout`:
  - `GlobalSearchModal` (triggered via navbar search or `Cmd/Ctrl + K`)
  - `AIAssistantModal` (floating `Ask SkillSwap AI` button / dialog)
  - `Toast` (transient 4-second feedback banner)

---

## 2. Routing Table (`src/App.jsx`)

| Category | Path | Component | Notes |
| :--- | :--- | :--- | :--- |
| Public | `/` | `LandingPage` | Editorial hero & product showcase |
| Auth | `/login` | `LoginPage` | Email/password & 1-click demo persona login |
| Auth | `/register` | `RegisterPage` | Student registration -> redirects to `/onboarding` |
| Auth | `/forgot-password` | `ForgotPasswordPage` | Recovery email confirmation flow |
| Auth | `/onboarding` | `OnboardingPage` | 6-step skill & passport wizard |
| Core | `/dashboard` | `DashboardPage` | Personalized home, stats, top 3 AI matches |
| Core | `/discover` | `DiscoverPage` | Marketplace search & 12 category filters |
| Core | `/matches` | `MatchesPage` | 6-factor AI match rankings & breakdowns |
| Core | `/exchanges` | `ExchangeListPage` | Tabbed exchange tracker & proposal launcher |
| Core | `/exchange/:id` | `ExchangeDetailPage` | Simulated WebRTC room & shared scratchpad |
| Core | `/credits` | `CreditsPage` | Credit wallet, Recharts velocity & ledger |
| Core | `/messages` | `MessagesPage` | Split-pane messaging & simulated replies |
| Core | `/profile/:username` | `ProfilePage` | Public/private student skill profile |
| Core | `/passport` | `PassportPage` | Printable verified Skill Passport |
| Core | `/community` | `CommunityListPage` | Campus Skill Circles directory |
| Core | `/community/:id` | `CommunityDetailPage` | Circle posts & Study Jam RSVPs |
| Core | `/services` | `ServicesListPage` | Paid student services marketplace |
| Core | `/services/:id` | `ServiceDetailPage` | Gig details & escrow booking modal |
| Core | `/services/create` | `CreateServicePage` | Seller gig publishing form |
| Admin | `/college` | `CollegeAdminPage` | B2B university supply/demand analytics |
| Admin | `/admin` | `AdminDashboardPage` | Verification approval queue & DB reset |
| Settings | `/settings` | `SettingsPage` | Profile details & persisted notification toggles |
| Fallback | `*` | `NotFoundPage` | Editorial 404 fallback with recovery navigation |

Detail and analytics routes (`CreditsPage`, `PassportPage`, `CollegeAdminPage`, `AdminDashboardPage`, `NotFoundPage`, `CommunityDetailPage`, `ServiceDetailPage`, `CreateServicePage`) are code-split via `React.lazy` and wrapped in `Suspense` + `ErrorBoundary`.

---

## 3. Global State Store (`src/context/AppContext.jsx`)

`AppProvider` exposes state and domain actions via the `useApp()` hook and safely reads/writes browser state via `readStorageJson` / `writeStorageJson` (`src/utils/storage.js`).

### Core State Slices
- `currentUser` — Active user profile (defaults to `INITIAL_CURRENT_USER`, Aryan Gour)
- `users` — Seeded peer directory (`MOCK_USERS`)
- `exchanges` — Active, scheduled, requested, and completed exchanges (`INITIAL_EXCHANGES`)
- `transactions` — Skill Credit activity ledger (`INITIAL_TRANSACTIONS`, analyzed via `computeCreditStats` & `buildCreditChartData` in `src/utils/creditAnalytics.js`)
- `communities` — Skill Circles (`INITIAL_COMMUNITIES`)
- `joinedCircles` — Array of joined Skill Circle IDs (`skillswap_joined_circles`)
- `services` — Student paid gigs (`INITIAL_SERVICES`)
- `notifications` — Activity alerts (`INITIAL_NOTIFICATIONS`)
- `chatThreads` — Direct message history keyed by `partnerId`
- `rankedMatches` — Derived in real-time via `getRankedMatches(currentUser, users)`
- `skillsTaxonomy` — Reference taxonomy (`SKILL_TAXONOMY`)

### Domain Actions
| Action | Effect |
| :--- | :--- |
| `addOfferedSkill` / `removeOfferedSkill` | Updates `currentUser.skillsOffered` and recalculates `rankedMatches` |
| `addWantedSkill` / `removeWantedSkill` | Updates `currentUser.skillsWanted` and recalculates `rankedMatches` |
| `proposeExchange(proposalData)` | Prepends a `"Requested"` exchange, adds a notification, and posts a chat message |
| `acceptExchange(exchangeId)` | Transitions an exchange to `"Scheduled"` |
| `completeExchange(exchangeId, rating, review)` | Marks `"Completed"`, awards `+10` credits, increments `teachingHours` & `completedExchanges`, updates weighted `reputation` via `computeWeightedReputation()`, appends a ledger transaction & notification, and triggers confetti |
| `addCommunity(circleData)` | Prepends a new Skill Circle to `communities` (`skillswap_communities`) and displays a toast |
| `toggleJoinCommunity(circleId)` | Toggles circle membership in `joinedCircles` (`skillswap_joined_circles`) and updates `membersCount` |
| `addService(serviceData)` | Publishes a new paid student gig to `services` (`skillswap_services`), triggers confetti, and displays a toast |
| `sendMessage(partnerId, text)` | Appends user message and simulates a peer reply after `1500ms` |
| `switchUser(userId)` | Switches active demo persona |
| `resetDemoState()` | Clears `localStorage` and restores initial seed data including `INITIAL_CHAT_THREADS` |

---

## 4. Browser Persistence (`localStorage`)

`AppContext` and feature pages safely hydrate and sync state to `localStorage` using `src/utils/storage.js`:

| Key | Synced State |
| :--- | :--- |
| `skillswap_user` | `currentUser` |
| `skillswap_users` | `users` (initial hydration) |
| `skillswap_exchanges` | `exchanges` |
| `skillswap_transactions` | `transactions` |
| `skillswap_communities` | `communities` |
| `skillswap_joined_circles` | `joinedCircles` membership IDs |
| `skillswap_services` | `services` |
| `skillswap_notifications` | `notifications` |
| `skillswap_prefs` | User notification toggle preferences (`SettingsPage`) |
| `skillswap_admin_requests` | Verification approval queue (`AdminDashboardPage`) |
| `skillswap_notes_<exchangeId>` | Per-exchange scratchpad notes (`ExchangeDetailPage`) |

Use `resetDemoState()` from the navbar profile menu, `/settings`, or `/admin` to wipe `localStorage` and return to the initial seeded demo state.

---

## 5. Build & Path Aliasing (`vite.config.js`)

- Dev server port: `3000` (`open: true`)
- Path alias: `@` resolves to `./src`
- Production bundle builds via `vite build` into `dist/`.

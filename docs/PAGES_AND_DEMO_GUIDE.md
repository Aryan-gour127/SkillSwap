# Pages, Routes & Demo Personas Guide

This reference documents every page implemented under `src/pages/` and the pre-seeded demo profiles in [`src/data/seedData.js`](../src/data/seedData.js).

---

## 1. Public & Authentication Flows

- **Landing Page (`/`, `LandingPage.jsx`)**: Split hero with match preview card, 5-step workflow explainer, three exchange models (`SKILL ↔ SKILL`, `SKILL → CREDITS`, `SKILL → MONEY`), interactive AI domain clustering demo, sample Digital Skill Passport, and campus network strip.
- **Login (`/login`, `LoginPage.jsx`)**: Email/password sign-in, institutional SSO placeholder button, and **1-Click Demo Access** cards for *Aryan Gour* and *Aarav Sharma*.
- **Register (`/register`, `RegisterPage.jsx`)**: Captures full name, college, department, year, email, location, and password, updating `currentUser` and redirecting to `/onboarding`.
- **Forgot Password (`/forgot-password`, `ForgotPasswordPage.jsx`)**: Recovery link confirmation flow.
- **6-Step Onboarding (`/onboarding`, `OnboardingPage.jsx`)**:
  1. Role selection (`student`, `freelancer`, `mentor`, `professional`)
  2. Teach skills multi-select
  3. Learn skills multi-select
  4. Schedule availability slots
  5. Preferred exchange models
  6. Initial Skill Passport summary & dashboard launch

---

## 2. Core Student Workspace

- **Dashboard (`/dashboard`, `DashboardPage.jsx`)**: Personalized greeting, 4 metric cards (`Skill Credits`, `Active Exchanges`, `Teaching Hours`, `Reputation`), top 3 AI matches, active exchanges, teaching/learning skill cards with quick `Add Skill` modal, and trending campus demand.
- **Discover (`/discover`, `DiscoverPage.jsx`)**: Search across peer names, colleges, departments, and skills; filter by `ALL_SKILL_CATEGORIES` (12 categories), minimum reputation (`4.5+`, `4.8+`), and campus network (`IIT`, `DTU`, `NID`, `BITS`, `SRCC`, `Xavier`).
- **AI Matches (`/matches`, `MatchesPage.jsx`)**: Full ranked list from `getRankedMatches` with `All`, `Perfect 2-Way Swaps`, and `85%+ High Compatibility` filters.
- **Exchanges (`/exchanges`, `ExchangeListPage.jsx`) & Session Room (`/exchange/:id`, `ExchangeDetailPage.jsx`)**: Status tabs (`All`, `In Progress`, `Scheduled`, `Proposals`, `Completed`), new proposal modal, simulated WebRTC room, collaborative markdown scratchpad, and completion/review flow.
- **Credits Wallet (`/credits`, `CreditsPage.jsx`)**: Balance banner, total earned/spent/escrow summary via `computeCreditStats`, Recharts credit velocity `<AreaChart>` built dynamically with `buildCreditChartData`, transaction log, and Earn/Spend info modals.
- **Messages (`/messages`, `MessagesPage.jsx`)**: Split-pane peer thread list, embedded swap banner, and simulated peer replies after `1500ms`.
- **Profile (`/profile/:username`, `ProfilePage.jsx`) & Passport (`/passport`, `PassportPage.jsx`)**: Public/private profile tabs (`Skills`, `Reviews` merging completed exchange reviews with seeded testimonials, `Projects`) and printable Digital Skill Passport.
- **Skill Circles (`/community`, `CommunityListPage.jsx` & `/community/:id`, `CommunityDetailPage.jsx`)**: 5 pre-seeded campus circles with persisted membership (`joinedCircles`), circle creator modal, discussion post composer (`Question`, `Project`, `Resource`, `Event`), likes, and Study Jam RSVPs.
- **Services Marketplace (`/services`, `/services/:id`, `/services/create`)**: Browse student gigs priced in `₹`, filter by category, book with simulated escrow modal, or publish a new service.
- **Admin & Settings (`/admin`, `/settings`)**: `AdminDashboardPage` persists verification queue changes (`skillswap_admin_requests`) with an empty-state `Restore Sample Queue` action; `SettingsPage` syncs edits with the active `currentUser` and persists notification preferences (`skillswap_prefs`). Unknown routes render `NotFoundPage` (`*`).

---

## 3. Seeded Demo Personas (`MOCK_USERS`)

`src/data/seedData.js` seeds **10 student/mentor profiles** across Indian campuses, **28 skills** in `SKILL_TAXONOMY`, **4 initial exchanges**, **6 transactions**, **5 communities**, **4 services**, and **4 notifications**:

| Persona | Username | College | Key Offered Skills | Wants to Learn | Credits / Rep |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Aryan Gour** *(Default)* | `aryangour` | IIT Delhi | React (88%), Python (82%), UI/UX (85%), Godot Engine (74%) | Blender, Three.js, Video Editing | 248 CR / 4.8 |
| **Aarav Sharma** | `aarav_dev` | DTU | Blender (92%), Three.js (89%), WebGL / GLSL (76%) | Python, Machine Learning | 310 CR / 4.9 |
| **Riya Sen** | `riyasen_ux` | NID Ahmedabad | UI/UX (95%), Figma Design Systems (94%), User Research (88%) | React, Framer Motion | 195 CR / 4.9 |
| **Dev Patel** | `dev_cine` | St. Xavier's, Mumbai | Video Editing (94%), DaVinci Resolve (90%), Cinematography (86%) | Godot Engine, React | 160 CR / 4.7 |
| **Ananya Iyer** | `ananya_ai` | IIIT Hyderabad | Python (96%), Machine Learning (92%), Prompt Engineering & LLMs (90%) | Public Speaking, UI/UX | 420 CR / 5.0 |
| **Kabir Verma** | `kabir_cad` | IIT Bombay | CAD & SolidWorks (93%), 3D Printing (89%), Ansys FEA (78%) | React, Python | 220 CR / 4.8 |
| **Meera Nair** | `meera_finance` | SRCC, DU | Financial Modeling (95%), Advanced Excel (98%), Startup Valuation (86%) | Python, SQL | 280 CR / 4.9 |
| **Rohan Gupta** | `rohan_music` | Ashoka University | Guitar (91%), Music Production (87%), Audio Mastering (75%) | Content Marketing, Video Editing | 140 CR / 4.6 |
| **Tanvi Shah** | `tanvi_speak` | BITS Pilani | Public Speaking (98%), Case Interview Prep (94%), Storytelling (92%) | React, Figma Design Systems | 390 CR / 5.0 |
| **Aditya Kulkarni** | `aditya_photo` | MIT WPU, Pune | Photography & Lighting (92%), Lightroom (95%), Photoshop (88%) | UI/UX, React | 170 CR / 4.7 |

You can switch personas anytime via the **Profile Menu -> Switch Demo Persona** in the navbar.

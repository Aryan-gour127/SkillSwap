# Landing Page & Student Dashboard Walkthrough

This guide documents the public entry experience ([`LandingPage.jsx`](../src/pages/Landing/LandingPage.jsx)) and the primary authenticated hub ([`DashboardPage.jsx`](../src/pages/Dashboard/DashboardPage.jsx)).

---

## 1. Editorial Landing Page (`/`, `LandingPage.jsx`)

`LandingPage` renders without the authenticated app shell (`Navbar`/`Footer`/`MobileNav`) and includes:

1. **Announcement Strip**: Highlights SkillSwap 2.0 beta and links to `/register`.
2. **Sticky Landing Header**: `SkillSwapLogo`, section anchors (`#how-it-works`, `#exchange-models`, `#ai-matching`, `#skill-passport`), `/college` link, `Log In`, and `Get Started ⚡` CTAs.
3. **Hero Split Composition**:
   - Left: Editorial headline (*"You know something I need. I know something you need."*), CTAs (`/register` and `/discover`), and campus social proof avatars.
   - Right: Charcoal framed preview card for **Aarav Sharma** (`94% MATCH`, DTU, *Blender 3D / Three.js* ↔ *Python FastAPI / Godot*).
4. **How It Works (`#how-it-works`)**: 5-step editorial grid (*Tell us what you know* -> *Tell us what you want* -> *AI finds your match* -> *Exchange skills* -> *Build your reputation*).
5. **Three Exchange Models (`#exchange-models`)**: `SKILL ↔ SKILL`, `SKILL → CREDITS`, and `SKILL → MONEY`.
6. **Interactive AI Matching Simulator (`#ai-matching`)**: Uses `selectedDemoSkill` and `demoSkillMap` to switch between `Game Development`, `Web Development`, `UI/UX Design`, and `AI & Data` skill clusters.
7. **Digital Skill Passport Preview (`#skill-passport`)**: Sample verified mentor card with proficiency bars and logged hours.
8. **Campus Network & Final CTA**: Highlights 9 campus networks and links to `/register` and `/login`.

---

## 2. Personalized Student Dashboard (`/dashboard`, `DashboardPage.jsx`)

Consumes `currentUser`, `rankedMatches`, `exchanges`, `addOfferedSkill`, and `addWantedSkill` from `useApp()`:

- **Greeting Banner**: Displays `currentUser.college`, `department`, `year`, personalized greeting (`Good morning, <firstName>.`), `/matches` CTA, and `+ Add Skill` trigger.
- **4 KPI Stat Cards**: `Skill Credits` (`CR`), `Active Exchanges` (`In Progress` + `Scheduled` + `Requested`), `Teaching Hours` + total swaps, and `Reputation` (`X / 5.0`).
- **Main 8/4 Grid**:
  - **Left (`lg:col-span-8`)**: Top 3 `MatchCard` recommendations (`rankedMatches.slice(0, 3)`) and up to 2 `ExchangeCard` items for active/pending exchanges.
  - **Right (`lg:col-span-4`)**:
    - *Your Skills (Teaching)* card with `ProgressBar` proficiency meters and `/passport` link.
    - *Skills You Want* card with `targetLevel` badges and learning goals.
    - *Trending On Campus* demand highlights (`Blender 3D`, `Three.js Shaders`, `Public Speaking`).
- **Quick Add Skill Modal**: Calls `addOfferedSkill` (default `percentage: 80`, `level: 'Contributor'`) or `addWantedSkill`, which immediately recalculates `rankedMatches`.

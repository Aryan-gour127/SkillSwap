# Responsive Layout & Navigation Guide

SkillSwap adapts its editorial layout across desktop (`lg:`), tablet (`md:`), and mobile viewports using Tailwind responsive grids and dedicated navigation components.

---

## 1. Breakpoint Strategy

- **Desktop (`lg:` / `1024px+`)**:
  - Multi-column editorial grids (e.g. `12`-column split on `DashboardPage` `8/4`, `ExchangeDetailPage` `5/7`, `CommunityDetailPage` `8/4`, `LandingPage` `7/5`).
  - Full horizontal top navigation bar visible in [`Navbar.jsx`](../src/components/navigation/Navbar.jsx).
  - Floating `Ask SkillSwap AI` button positioned at `bottom-6 right-6`.
- **Tablet (`md:` / `768px+`)**:
  - 2-column card grids (`md:grid-cols-2`) across Marketplace, Exchanges, Communities, and Services.
  - Split-pane Direct Messaging layout activates (`md:grid-cols-12`, `4/8` split).
- **Mobile (`< 1024px`)**:
  - Single-column stacked layouts (`grid-cols-1`).
  - Bottom padding (`pb-16 lg:pb-0` on `<main>` in `App.jsx` and `pb-24 lg:pb-12` on `Footer.jsx`) ensures content clears the fixed bottom bar.
  - Floating AI assistant shifts upward (`bottom-20 lg:bottom-6`) so it never overlaps [`MobileNav`](../src/components/navigation/MobileNav.jsx).

---

## 2. Desktop Navbar (`src/components/navigation/Navbar.jsx`)

- **Top Campus Micro-Bar**: Displays active campus (`currentUser.college`), live network status indicator, and quick links to `/college` (`College SaaS Portal`) and `/admin`.
- **Primary Links (`hidden lg:flex`)**: `Discover`, `AI Matches` (`AI` badge), `Exchanges`, `Community`, `Services`, `Passport`.
- **Utility Controls**:
  - `⌘K` global search trigger button
  - Skill Credits pill (`/credits`) displaying `currentUser.credits CR`
  - Notifications bell with unread counter and click-outside dismissal (`useRef`)
  - Profile dropdown with `/profile/:username`, `/passport`, `/settings`, 4-user demo persona switcher, `Reset Demo`, and logout link to `/`.

---

## 3. Mobile Bottom Navigation (`src/components/navigation/MobileNav.jsx`)

Visible below `lg` (`lg:hidden fixed bottom-0 left-0 right-0 z-40`), rendering a 6-column grid:

| Tab | Route | Icon | Dynamic Indicator |
| :--- | :--- | :--- | :--- |
| `Home` | `/dashboard` | `Home` | Active bottom coral bar |
| `Discover` | `/discover` | `Compass` | Active bottom coral bar |
| `Matches` | `/matches` | `Sparkles` | Active bottom coral bar |
| `Exchanges` | `/exchanges` | `Repeat` | Coral badge counting `In Progress` + `Scheduled` exchanges |
| `Messages` | `/messages` | `MessageSquare` | Active bottom coral bar |
| `Profile` | `/profile/:username` | `User` | Active bottom coral bar |

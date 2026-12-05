# Contributing to SkillSwap

Thank you for contributing to **SkillSwap**! This guide covers local development setup, repository conventions, and how to extend core modules cleanly.

---

## 1. Local Development Setup

### Prerequisites
- **Node.js** `v18+` (tested on `v24.18.0`)
- **npm** `v9+`

### Commands
```bash
# Install dependencies
npm install

# Start Vite dev server (http://localhost:3000)
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build
npm run preview
```

---

## 2. Code & Design Conventions

1. **Editorial Styling**:
   - Follow the design tokens in [`tailwind.config.js`](./tailwind.config.js) (`cream-*`, `charcoal-*`, `coral-*`, `sun-*`, `olive-*`) and utility shadows (`shadow-editorial`, `shadow-editorial-sm`, `shadow-editorial-lg`).
   - Reuse common primitives from `src/components/common/` (`Button`, `Badge`, `Modal`, `ProgressBar`, `RatingStars`, `MatchScoreBadge`).
2. **State Management**:
   - Access global state and actions exclusively through `useApp()` from [`src/context/AppContext.jsx`](./src/context/AppContext.jsx).
   - Avoid mutating state directly; use functional updates (`setCurrentUser(prev => ...)`).
3. **Extending AI Matching**:
   - To add a new skill domain or semantic relationship, update `SKILL_SEMANTIC_CLUSTERS` in [`src/services/matchingService.js`](./src/services/matchingService.js) and `SKILL_TAXONOMY` in [`src/data/seedData.js`](./src/data/seedData.js).
4. **Adding New Routes**:
   - Create page components under `src/pages/<Feature>/` and register the `<Route>` inside [`src/App.jsx`](./src/App.jsx).
   - If the route is a public/auth screen without the app shell, add its pathname to `isPublicAuthPage` in `AppLayout`.

---

## 3. Documentation & Pull Request Checklist

Before opening a pull request:
- [ ] Run `npm run build` and verify zero build or import errors.
- [ ] Verify responsive layout across desktop (`1280px+`), tablet (`768px`), and mobile (`375px` with `MobileNav`).
- [ ] Never commit `.env` or secret API keys (use `.env.example` for new keys).
- [ ] Update relevant documentation in [`README.md`](./README.md) or [`docs/`](./docs/) when adding routes, state actions, or schemas.
- [ ] Use clear commit prefixes (`feat:`, `fix:`, `docs:`, `refactor:`).

# Accessibility & Performance Guidelines

Documentation of keyboard interactions, contrast choices, render optimizations, and bundle improvement paths in SkillSwap.

---

## 1. Accessibility Implemented & Guidelines

- **Keyboard Shortcuts & Modal Dismissal**:
  - [`GlobalSearchModal`](../src/components/common/GlobalSearchModal.jsx) opens on `Cmd + K` / `Ctrl + K` and closes on `Escape`.
  - [`Modal`](../src/components/common/Modal.jsx) binds a `keydown` listener for `Escape` and restores `document.body.style.overflow = 'unset'` on cleanup.
- **High-Contrast Editorial Palette**:
  - Primary foreground (`#121826`) on `#FAF7F2` / `#FFFFFF` provides strong contrast across cards, inputs, and monospace labels.
- **Form Labels & Semantic Controls**:
  - Auth, onboarding, exchange proposal, service creation, and settings forms pair `<label>` elements with `<input>`, `<select>`, and `<textarea>` controls.
  - `Button` renders native `<button type="...">` elements with explicit `disabled:opacity-50 disabled:cursor-not-allowed` states.
- **Areas to Harden in Future Releases**:
  - Add `aria-label` attributes to icon-only buttons (such as notification bell, modal close buttons, and attachment clip in `MessagesPage`).
  - Add focus trapping inside `Modal` and `GlobalSearchModal` when open.

---

## 2. Performance Practices & Build Optimization

- **Memoized Marketplace Filtering**: [`DiscoverPage`](../src/pages/Discover/DiscoverPage.jsx) wraps peer filtering in `useMemo([users, currentUser, searchQuery, selectedCategory, minRating, collegeFilter])` to prevent unnecessary filter passes on unrelated renders.
- **CSS & Print Efficiency**: `@media print` rules in [`src/index.css`](../src/index.css) hide non-printable chrome natively in CSS rather than maintaining duplicate React render trees.
- **Bundle Splitting Opportunity (`src/App.jsx`, `vite.config.js`)**:
  - Currently `src/App.jsx` statically imports all page components and `recharts`.
  - For further chunk size reduction below Vite's `500 kB` warning threshold, convert heavy routes (`CollegeAdminPage`, `CreditsPage`, `PassportPage`, `LandingPage`) to `React.lazy()` + `<Suspense>` or configure `build.rollupOptions.output.manualChunks` in `vite.config.js`.

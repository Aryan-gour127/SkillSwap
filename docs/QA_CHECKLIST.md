# Interactive QA & Manual Verification Checklist

Use this checklist to verify SkillSwap end-to-end before demos, releases, or pull requests.

---

## 1. Build & Startup Checks

- [ ] `npm install` completes cleanly with zero peer dependency errors.
- [ ] `npm test` (`node --test tests/*.test.js`) passes all unit and routing tests with zero failures.
- [ ] `npm run dev` boots Vite on `http://localhost:3000/` with no runtime console errors.
- [ ] `npm run build` outputs `dist/` cleanly with exit code `0`.

---

## 2. Core User Journey (End-to-End Loop)

1. **Registration & Onboarding**
   - [ ] Open `/register`, submit student details -> generates normalized `username` and redirects to `/onboarding`.
   - [ ] Complete all 6 onboarding steps -> maps skills to `SKILL_TAXONOMY` categories, triggers confetti, and navigates to `/dashboard`.
2. **Skill Portfolio & AI Recalculation**
   - [ ] Add a new skill via `+ Add Skill` on `/dashboard` -> appears in *Your Skills* or *Skills You Want* and updates match scores on `/matches`.
3. **AI Match Discovery & Breakdown**
   - [ ] Open `/matches`, toggle `All Matches`, `Perfect 2-Way Swaps`, and `85%+ High Compatibility`.
   - [ ] Expand `View 6-Factor Score` on a `MatchCard` -> verifies 6 breakdown bars sum cleanly.
4. **Exchange Proposal -> Acceptance -> Completion**
   - [ ] Click `Propose Exchange ⚡` -> submit `NewExchangeModal` -> verify new `Requested` card on `/exchanges`, unread notification in navbar bell, and `[Exchange Proposal]` message on `/messages`.
   - [ ] Click `Accept Swap ⚡` -> status transitions to `Scheduled`.
   - [ ] Open `Session Room` (`/exchange/:id`) -> toggle `Launch Session Room` -> edit `Shared Session Scratchpad` -> click `Complete & Claim 10 CR`.
   - [ ] Submit 5-star review in `CompleteExchangeModal` -> verify confetti, `+10 CR` balance increase in `/credits` (`248 -> 258`) and dynamic chart series update, `+1` teaching hour, new review on `/profile/:username`, and updated `/passport`.

---

## 3. Feature & Overlay Verification

- [ ] **Global Search (`⌘K` / `Ctrl+K`)**: Opens modal, filters across Students, Skills, Circles, and Services, closes on `Escape`.
- [ ] **SkillSwap AI Advisor**: Floating button opens chat panel; clicking sample prompts returns tailored responses after `900ms`.
- [ ] **Skill Circles (`/community`, `/community/:id`)**: Circle Join/Leave membership persists across reloads (`skillswap_joined_circles`), post creation, likes, and Study Jam RSVP counter increment/decrement work.
- [ ] **Paid Services (`/services`, `/services/:id`, `/services/create`)**: Category filter, escrow confirmation modal, and new gig submission.
- [ ] **College SaaS & Admin (`/college`, `/admin`)**: Recharts bar chart renders cleanly; verification queue approve/reject persists (`skillswap_admin_requests`) with `Restore Sample Queue`; `Reset Demo DB` restores `248 CR`.
- [ ] **Settings & 404 Fallback (`/settings`, `/unknown-route`)**: Notification toggles persist (`skillswap_prefs`), form syncs on persona switch, and unknown paths render `NotFoundPage`.
- [ ] **Skill Passport Print**: `Print / PDF Export` triggers `window.print()` with `.no-print` chrome hidden.

---

## 4. Responsive Viewport Checks

- [ ] **Desktop (`1280px+`)**: Top navbar links visible, multi-column editorial grids aligned.
- [ ] **Tablet (`768px`)**: 2-column grids and split-pane `/messages` render without horizontal overflow.
- [ ] **Mobile (`375px`)**: 6-tab `MobileNav` fixed at bottom; floating AI button clears `MobileNav`.

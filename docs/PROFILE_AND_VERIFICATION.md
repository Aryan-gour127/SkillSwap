# Student Profile & Skill Passport Verification Guide

Documents public/private student profiles ([`ProfilePage.jsx`](../src/pages/Profile/ProfilePage.jsx)) and the printable Digital Skill Passport ([`PassportPage.jsx`](../src/pages/SkillPassport/PassportPage.jsx)).

---

## 1. Student Profile (`/profile/:username`, `ProfilePage.jsx`)

- **Profile Lookup**: Resolves `:username` from `users`, falling back to `currentUser` when `username === currentUser.username` or `users[1]` otherwise.
- **Own vs. Peer Actions (`isOwnProfile`)**:
  - When viewing a peer: renders `Propose Exchange ⚡` (opens `NewExchangeModal`) and `Chat` (links to `/messages`).
  - When viewing own profile: renders `View Verified Skill Passport 📜` linking to `/passport`.
- **Header & Stats Strip**: Avatar with verified icon (`verificationStatus === 'verified'`), `VERIFIED MENTOR` tag, college/department/year, location, reputation (`X / 5.0`), `completedExchanges`, `teachingHours`, `learningHours`, and `credits`.
- **Profile Tabs**:
  1. `Skills & Proficiency`: Two-column split showing `skillsOffered` (with `ProgressBar` and peer endorsements) and `skillsWanted` (with `targetLevel` and `goal`).
  2. `Peer Reviews & Testimonials`: Dynamically merges completed `exchanges` reviews (`status === 'Completed'` with `review` text) ahead of deduplicated fallback testimonials, displaying star ratings and verification status.
  3. `Verified Projects`: Showcases verified project cards (*Godot 2D Physics Engine Sandbox*, *Campus SkillSwap Prototype*, *FastAPI Async Data Pipeline*).

---

## 2. Digital Skill Passport (`/passport`, `PassportPage.jsx`)

- **Top Action Bar (`.no-print`)**:
  - **Share Link**: Copies `window.location.href` to clipboard and shows a confirmation toast.
  - **Print / PDF Export**: Calls `window.print()`, activating `@media print` styles in `src/index.css` on `.passport-print-container`.
- **Credential Document Layout**:
  - **Passport Metadata**: `PASSPORT ID: #SS-<ID>`, `PEER-VERIFIED STATUS` badge, and QR verification block (`QrCode`).
  - **Student Summary**: Avatar with `LEVEL 4` stamp, college/department/year, consensus rating, and 4 stat tiles (`Completed Swaps`, `Verified Teaching`, `Verified Learning`, `Credits Balance`).
  - **Skill Matrix**: Renders every skill in `currentUser.skillsOffered` with proficiency bar, level, category, and peer endorsement count.
  - **5-Tier Progression Strip**: `1. Novice` (Self Declared) -> `2. Learner` (Active Study) -> `3. Contributor` (3+ Exchanges) -> `4. Expert (Current)` (10+ Exchanges) -> `5. Mentor` (50+ Hours).

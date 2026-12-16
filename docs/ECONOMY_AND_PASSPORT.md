# Skill Credits, Exchange Lifecycle & Digital Skill Passport

This document details SkillSwap's three-model exchange economy, the Skill Credit ledger, the exchange state workflow, and the printable Digital Skill Passport.

---

## 1. Three Exchange Models

SkillSwap supports three exchange modes selectable in [`NewExchangeModal`](../src/components/exchange/NewExchangeModal.jsx):

1. **Skill ↔ Skill (`Skill-for-Skill`)**: Direct reciprocal peer swap with zero monetary cost (e.g., 60 mins of Python FastAPI for 60 mins of Blender 3D).
2. **Skill → Credits (`Skill Credits`)**: Time-banking currency where `1 hour of teaching = 10 Skill Credits`.
3. **Skill → Money (`Paid`)**: Student freelance services priced in INR (`₹`) on `/services` with simulated escrow protection.

---

## 2. Skill Credit Wallet (`/credits`)

Implemented in [`src/pages/Credits/CreditsPage.jsx`](../src/pages/Credits/CreditsPage.jsx) and backed by `transactions` in `AppContext` and analytics helpers in [`src/utils/creditAnalytics.js`](../src/utils/creditAnalytics.js):

- **Standard Rate**: `1 Teaching Hour = 10 Skill Credits (CR)`
- **Credit Summary Stats (`computeCreditStats`)**: Computes `totalEarned`, `totalSpent`, and `netChange` dynamically from `transactions`.
- **Earning Sources**:
  - `+10 CR`: Completing a 1-on-1 teaching session (`completeExchange`)
  - `+30 CR`: Hosting a Circle Study Jam / Workshop (documented in Earn Credits modal & seeded history)
  - `+20 CR`: Passing a Verified Skill Assessment bonus
- **Spending Sinks**:
  - `10 CR`: 1-hour 1-on-1 mentoring session
  - `15 CR`: Circle masterclass / portfolio feedback session
  - `25 CR`: Expert portfolio teardown
- **Credit Velocity Chart (`buildCreditChartData`)**: Recharts `<AreaChart>` dynamically builds the chronological balance series from `transactions` and appends a `Today` point synced with `currentUser.credits`.
- **Transaction Ledger**: Filterable by `all`, `earned`, and `spent`, showing amount, category, date, and `balanceAfter`.

---

## 3. Exchange Lifecycle & Session Room (`/exchanges`, `/exchange/:id`)

### State Transitions
Defined in `Exchange` schema (`server/models/Exchange.js`) and `AppContext`:

```mermaid
stateDiagram-v2
    [*] --> Requested: proposeExchange()
    Requested --> Scheduled: acceptExchange()
    Scheduled --> InProgress: Active session started
    InProgress --> Completed: completeExchange(id, rating, review)
    Scheduled --> Completed: completeExchange(id, rating, review)
```

### Key Workflows
1. **Proposal (`proposeExchange`)**:
   - Creates a new exchange object with status `"Requested"`.
   - Generates an unread notification linking to `/exchanges`.
   - Posts an automatic `[Exchange Proposal]` message into `chatThreads[partnerId]`.
2. **Acceptance (`acceptExchange`)**:
   - Transitions status from `"Requested"` to `"Scheduled"`.
3. **Session Room (`ExchangeDetailPage`)**:
   - **Simulated Video Call**: Toggleable encrypted peer WebRTC mock showing both peer and user feeds (`Launch Session Room` / `Leave Video Room`).
   - **Shared Session Scratchpad**: Editable collaborative markdown notepad with export action.
4. **Completion (`CompleteExchangeModal` -> `completeExchange`)**:
   - Accepts a 1–5 star rating and written review.
   - Marks exchange `"Completed"`, credits `+10 CR`, increments `teachingHours` (+1) and `completedExchanges` (+1), recalculates weighted `reputation`, inserts a new `"earned"` transaction, pushes a credit notification, and fires `canvas-confetti`.

---

## 4. Digital Skill Passport (`/passport`)

Implemented in [`src/pages/SkillPassport/PassportPage.jsx`](../src/pages/SkillPassport/PassportPage.jsx):

- **Header & Identity**: Displays `SkillSwapLogo`, Passport ID (`#SS-<USER_ID>`), peer-verified badge, avatar, college, department, year, consensus rating, and a `QrCode` verification block.
- **Stat Counters**: `completedExchanges`, `teachingHours`, `learningHours`, and `credits`.
- **Verified Skill Matrix**: Progress bars (`ProgressBar`) for each skill in `currentUser.skillsOffered` with proficiency percentage, level, category, and peer endorsement count.
- **5-Tier Verification Progression**:
  1. `Novice` — Self Declared
  2. `Learner` — Active Study
  3. `Contributor` — 3+ Exchanges
  4. `Expert` — 10+ Exchanges
  5. `Mentor` — 50+ Hours
- **Print / PDF Export**: Uses `@media print` CSS rules in `src/index.css` to hide `nav`, `footer`, `.no-print`, `button`, and `.ai-assistant-btn`, formatting `.passport-print-container` cleanly for PDF export via `window.print()`.

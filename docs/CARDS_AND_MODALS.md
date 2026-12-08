# Domain Cards & Exchange Modals Reference

Specification for domain card components under [`src/components/cards/`](../src/components/cards/) and exchange workflow dialogs under [`src/components/exchange/`](../src/components/exchange/).

---

## 1. Domain Cards (`src/components/cards/`)

### `MatchCard` (`MatchCard.jsx`)
- **Props**: `{ match, onPropose = null }` where `match` comes from `getRankedMatches()` (`user`, `totalScore`, `breakdown`, `reciprocalMatch`, `directSkillsWeCanLearn`, `directSkillsWeCanTeach`, `reasonSummary`).
- **Features**:
  - Top banner distinguishing `PERFECT 2-WAY MATCH` (`reciprocalMatch === true`) from `HIGH COMPATIBILITY`.
  - Highlights matching `skillsOffered` chips in emerald and matching `skillsWanted` chips in coral.
  - Expandable `View 6-Factor Score` drawer rendering six `MatchBreakdownBar` meters.
  - `Propose Exchange ⚡` launches `NewExchangeModal` pre-filled with `directSkillsWeCanLearn[0]?.offeredSkill` and `directSkillsWeCanTeach[0]?.offeredSkill`.

### `UserCard` (`UserCard.jsx`)
- **Props**: `{ user }`
- **Features**: Shows college, `★ <reputation>`, avatar with verified badge, department/year, truncated bio, up to 3 offered skills, up to 2 wanted skills, `Profile` link, and `Exchange ⚡` trigger.

### `ExchangeCard` (`ExchangeCard.jsx`)
- **Props**: `{ exchange }`
- **Status Badges**: `In Progress`, `Scheduled`, `Requested` (`PROPOSAL PENDING`), `Completed` (`COMPLETED & REVIEWED`).
- **Actions**:
  - Links to `/messages` and `/exchange/:id` (`Session Room`).
  - When `Requested`: renders `Accept Swap ⚡` (`acceptExchange(exchange.id)`).
  - When `Scheduled` / `In Progress`: renders `Complete & Review 🎉` opening `CompleteExchangeModal`.
  - When `Completed`: renders `View Summary`.

### `ServiceCard` (`ServiceCard.jsx`)
- **Props**: `{ service }`
- **Features**: Displays category, `₹<price>`, creator info, title link (`/services/:id`), skill tags, rating/reviews, delivery time, and `Order Service` button launching an escrow confirmation modal.

### `CommunityCard` (`CommunityCard.jsx`)
- **Props**: `{ community }`
- **Features**: Banner color strip, member count (updates optimistically when toggled via `Join Circle` / `Joined`), skill tags, moderator info, Study Jams count, and `Enter Circle` link to `/community/:id`.

---

## 2. Exchange Modals (`src/components/exchange/`)

### `NewExchangeModal` (`NewExchangeModal.jsx`)
- **Props**: `{ isOpen, onClose, targetUser, defaultSkillOffered = '', defaultSkillWanted = '' }`
- **Form Fields**:
  - Exchange Model: `'Skill-for-Skill'`, `'Skill Credits'`, `'Paid'`
  - `skillOffered` (select from `currentUser.skillsOffered`)
  - `skillWanted` (select from `targetUser.skillsOffered`)
  - `duration`: `'30 mins'`, `'60 mins'`, `'90 mins'`
  - `mode`: `'Online'`, `'Offline Campus'`
  - `scheduledDate` (default `'Saturday, 4:00 PM'`)
  - `notes`
- **Submit**: Calls `proposeExchange(...)` in `AppContext` and closes the modal.

### `CompleteExchangeModal` (`CompleteExchangeModal.jsx`)
- **Props**: `{ isOpen, onClose, exchange }`
- **Form Fields**: Interactive 1–5 `RatingStars` selector (`rating`, default `5`) and peer endorsement `review` textarea.
- **Submit**: Calls `completeExchange(exchange.id, rating, review)`, releasing `+10` Skill Credits, updating reputation/teaching hours, and triggering confetti.

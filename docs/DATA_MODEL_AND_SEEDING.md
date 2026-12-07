# Seed Dataset & Data Dictionary

All initial mock data resides in [`src/data/seedData.js`](../src/data/seedData.js) and is hydrated into [`AppContext`](../src/context/AppContext.jsx).

---

## 1. Exported Collections Overview

| Export Name | Count | Purpose |
| :--- | :---: | :--- |
| `INITIAL_CURRENT_USER` | `1` | Primary demo profile (`Aryan Gour`, `user-aryan-1`) |
| `MOCK_USERS` | `10` | Peer profiles including `INITIAL_CURRENT_USER` |
| `ALL_SKILL_CATEGORIES` | `12` | Category filter options for `/discover` |
| `SKILL_TAXONOMY` | `28` | Global skill catalog with learner/teacher counts & demand index |
| `INITIAL_EXCHANGES` | `4` | Pre-seeded exchanges (`In Progress`, `Scheduled`, `Completed`, `Requested`) |
| `INITIAL_TRANSACTIONS` | `6` | Skill Credit ledger entries (`earned` and `spent`) |
| `INITIAL_COMMUNITIES` | `5` | Campus Skill Circles |
| `INITIAL_SERVICES` | `4` | Paid student services priced in INR (`₹`) |
| `INITIAL_NOTIFICATIONS` | `4` | Activity notifications across exchange, credit, match, and passport |

---

## 2. Entity Field Specifications

### User (`INITIAL_CURRENT_USER` / `MOCK_USERS[]`)
- **Core**: `id`, `name`, `username`, `email`, `avatar`, `college`, `department`, `year`, `location`, `bio`, `role`
- **Metrics**: `credits`, `reputation`, `rating`, `teachingHours`, `learningHours`, `completedExchanges`, `verificationStatus`
- **Skills Offered**: `[{ id, name, level, percentage, category, verified, endorsements }]`
- **Skills Wanted**: `[{ id, name, targetLevel, goal, category }]`
- **Preferences**: `availability: string[]`, `exchangePreferences: string[]`
- **Achievements (`INITIAL_CURRENT_USER.badges`)**: `[{ id, title, icon, date, description }]` (`First Exchange`, `Top Mentor`, `Skill Explorer`, `Perfect Match`)

### Skill Taxonomy (`SKILL_TAXONOMY[]`)
- Fields: `id`, `name`, `category`, `learnersCount`, `teachersCount`, `demandIndex` (`"Medium"`, `"High"`, `"Very High"`, `"Extreme"`), `trending` (`boolean`).

### Exchange (`INITIAL_EXCHANGES[]`)
- Fields: `id`, `partnerId`, `partnerName`, `partnerAvatar`, `partnerCollege`, `skillOffered`, `skillWanted`, `type`, `status`, `scheduledDate`, `duration`, `mode`, `credits`, `notes`, `messagesCount`, `createdAt`, plus optional `ratingGiven`, `ratingReceived`, `review`.

### Transaction (`INITIAL_TRANSACTIONS[]`)
- Fields: `id`, `title`, `type` (`"earned"` | `"spent"`), `amount`, `balanceAfter`, `date`, `category`.

### Community (`INITIAL_COMMUNITIES[]`)
- Fields: `id`, `name`, `category`, `description`, `membersCount`, `skills`, `moderator`, `bannerColor`, `recentPosts`, `studyJamsCount`.

### Service (`INITIAL_SERVICES[]`)
- Fields: `id`, `creatorId`, `creatorName`, `creatorAvatar`, `creatorCollege`, `title`, `description`, `category`, `price`, `deliveryTime`, `rating`, `reviewsCount`, `skills`, `completedOrders`.

### Notification (`INITIAL_NOTIFICATIONS[]`)
- Fields: `id`, `title`, `message`, `time`, `read`, `type`, `link`.

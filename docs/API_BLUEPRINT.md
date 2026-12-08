# Backend REST API & Socket.IO Migration Blueprint

This blueprint maps current client actions in [`AppContext.jsx`](../src/context/AppContext.jsx) and schemas in [`server/models/`](../server/models/) to planned Express REST endpoints and Socket.IO events.

---

## 1. Current vs. Planned Endpoints

| Endpoint | Status | Request / Action Mapping |
| :--- | :--- | :--- |
| `GET /api/health` | ✅ Implemented (`server/server.js`) | Returns `{ status: 'ok', message, timestamp }` |
| `POST /api/auth/register` | Planned | Persists `userSchema`, hashes password (`bcrypt`), returns JWT |
| `POST /api/auth/login` | Planned | Validates credentials, returns JWT + user profile |
| `GET /api/users` / `GET /api/users/:username` | Planned | Powers `/discover` and `/profile/:username` |
| `PATCH /api/users/me/skills` | Planned | Replaces `addOfferedSkill`, `removeOfferedSkill`, `addWantedSkill`, `removeWantedSkill` |
| `GET /api/matches` | Planned | Executes server-side `getRankedMatches(currentUser, users)` |
| `GET /api/exchanges` | Planned | Fetches exchanges for `/exchanges` |
| `POST /api/exchanges` | Planned | Replaces `proposeExchange()` using `exchangeSchema` |
| `PATCH /api/exchanges/:id/accept` | Planned | Replaces `acceptExchange()` (`Requested` -> `Scheduled`) |
| `POST /api/exchanges/:id/complete` | Planned | Replaces `completeExchange()` (credits `+10 CR`, hours, rating/review) |
| `GET /api/credits/transactions` | Planned | Powers `/credits` ledger and velocity chart |
| `GET /api/services` / `POST /api/services` | Planned | Powers `/services` and `/services/create` |
| `GET /api/community` / `POST /api/community/:id/posts` | Planned | Powers `/community` and Circle feeds |
| `GET /api/notifications` / `PATCH /api/notifications/read` | Planned | Replaces `markNotificationAsRead` & `markAllNotificationsAsRead` |
| `POST /api/admin/verifications/:id/approve` | Planned | Powers `/admin` skill verification queue |

---

## 2. Socket.IO Event Contract (Planned Replacement for Simulated Chat)

Currently `AppContext.sendMessage(partnerId, text)` appends a message and simulates a peer reply after `1500ms`. When connected to Socket.IO:

| Event | Direction | Payload |
| :--- | :--- | :--- |
| `join_conversation` | Client -> Server | `{ conversationId, userId }` |
| `send_message` | Client -> Server | `{ conversationId, senderId, receiverId, text }` |
| `receive_message` | Server -> Client | `{ id, senderId, text, timestamp }` |
| `notification_push` | Server -> Client | `{ id, title, message, type, link, time }` |

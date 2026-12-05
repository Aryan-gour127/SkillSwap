# Backend Architecture, Models & Environment Guide

While the current interactive application runs standalone in the browser via `AppContext` and `localStorage`, SkillSwap includes starter backend scaffolding under [`server/`](../server/) and environment configuration in [`.env.example`](../.env.example).

---

## 1. Express Server Entrypoint (`server/server.js`)

`server/server.js` uses ES Modules (`"type": "module"` in `package.json`) and sets up:
- **Environment loading**: `dotenv.config()`
- **Port**: `process.env.PORT || 5000`
- **CORS**: `cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true })`
- **JSON parsing**: `express.json()`
- **Health endpoint**: `GET /api/health` returning:
  ```json
  {
    "status": "ok",
    "message": "SkillSwap API Node is online",
    "timestamp": "2026-12-06T00:00:00.000Z"
  }
  ```

> **Note**: `express`, `cors`, `dotenv`, `mongoose`, `jsonwebtoken`, `bcryptjs`, and `socket.io` are not yet added to the frontend `package.json`. Install them before running `server/server.js` with Node.js.

---

## 2. Data Schemas (`server/models/`)

### User Schema (`server/models/User.js` — `userSchema`)
Defines the structure for student, mentor, freelancer, and admin accounts:
- **Identity**: `name`, `username` (unique), `email` (unique), `password`, `avatar`, `bio`, `location`
- **Campus Metadata**: `college`, `department`, `year`
- **Role & Trust**: `role` (`'student' | 'mentor' | 'freelancer' | 'admin'`), `verificationStatus` (`'unverified' | 'pending' | 'verified'`)
- **Economy & Stats**: `credits` (default `248`), `reputation` (default `4.8`), `rating` (default `4.9`), `teachingHours`, `learningHours`, `completedExchanges`
- **Skill Arrays**:
  - `skillsOffered`: `[{ name, level ('Novice' | 'Learner' | 'Contributor' | 'Expert' | 'Mentor'), percentage, category, verified, endorsements }]`
  - `skillsWanted`: `[{ name, targetLevel, goal, category }]`
- **Scheduling**: `availability: [String]`, `exchangePreferences: [String]`

### Exchange Schema (`server/models/Exchange.js` — `exchangeSchema`)
Defines peer skill exchange records:
- **Participants**: `requesterId`, `recipientId`
- **Skills**: `skillOffered`, `skillWanted`
- **Exchange Configuration**:
  - `type`: `'Skill-for-Skill' | 'Skill Credits' | 'Paid'` (default `'Skill-for-Skill'`)
  - `status`: `'Requested' | 'Accepted' | 'Scheduled' | 'In Progress' | 'Completed' | 'Reviewed' | 'Cancelled'` (default `'Requested'`)
  - `duration` (default `'60 mins'`), `mode` (`'Online' | 'Offline Campus'`), `scheduledDate`
- **Settlement & Feedback**: `creditsAmount` (default `10`), `ratingGiven`, `review`, `notes`, `createdAt`

---

## 3. Environment Configuration (`.env.example`)

| Variable | Default / Example | Purpose |
| :--- | :--- | :--- |
| `PORT` | `5000` | Express API listening port |
| `NODE_ENV` | `development` | Execution mode (`test` skips `app.listen`) |
| `MONGODB_URI` | `mongodb://localhost:27017/skillswap` | MongoDB database connection string |
| `JWT_SECRET` | `skillswap_super_secret_jwt_key_2026_production` | Signing secret for JWT authentication tokens |
| `JWT_EXPIRE` | `30d` | Token expiration window |
| `OPENAI_API_KEY` | `your_openai_api_key_here` | Optional LLM API key for production AI advisor |
| `GEMINI_API_KEY` | `your_gemini_api_key_here` | Optional Gemini API key for semantic matching |
| `CLIENT_URL` | `http://localhost:3000` | Allowed frontend origin for CORS |

---

## 4. Planned Backend Integration Surface

When wiring `AppContext` to a live Express + MongoDB + Socket.IO server:
1. Connect Mongoose in `server/server.js` using `process.env.MONGODB_URI` and wrap `userSchema` / `exchangeSchema` in `mongoose.Schema`.
2. Add `/api/auth`, `/api/users`, `/api/matches`, `/api/exchanges`, `/api/credits`, `/api/messages`, `/api/services`, `/api/community`, and `/api/admin` routers with JWT and `bcrypt` password hashing.
3. Replace the `setTimeout` simulated auto-reply in `AppContext.sendMessage` with Socket.IO events.

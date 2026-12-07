# Direct Messaging & Notifications Specification

This guide describes peer-to-peer chat threads in [`MessagesPage.jsx`](../src/pages/Messages/MessagesPage.jsx) and the notification system managed via `AppContext` and [`Navbar.jsx`](../src/components/navigation/Navbar.jsx).

---

## 1. Split-Pane Messaging (`/messages`)

- **Left Pane (`md:col-span-4`)**: Lists up to 6 peer threads (`users.filter(u => u.id !== currentUser.id).slice(0, 6)`), displaying avatar, online status dot, college, and the latest message preview from `chatThreads[u.id]`.
- **Right Pane (`md:col-span-8`)**:
  - Top bar with partner link (`/profile/:username`), college, reputation score, and quick navigation to `/exchanges`.
  - Embedded **Active Swap Proposed** banner (`SKILL ↔ SKILL`).
  - Auto-scrolling message stream (`messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })`) distinguishing `currentUser` messages (`bg-coral-500 text-white`) from peer messages (`bg-white`).
  - Input bar with attachment button and `Send` trigger.

### Simulated Real-Time Replies (`AppContext.sendMessage`)
1. Appends the new user message (`senderId: currentUser.id`, `timestamp: "Just now"`) to `chatThreads[partnerId]`.
2. Schedules a `1500ms` timeout that appends a randomized peer reply (`senderId: partnerId`) to demonstrate interactive chat flow prior to Socket.IO integration.
3. Calling `proposeExchange()` also injects an `[Exchange Proposal]` message directly into `chatThreads[partnerId]`.

---

## 2. Notifications Center (`Navbar.jsx` & `AppContext`)

`INITIAL_NOTIFICATIONS` seeds 4 alerts across four notification categories:

| Type | Example Title | Target Route |
| :--- | :--- | :--- |
| `exchange` | *Aarav Sharma scheduled an exchange* | `/exchanges` |
| `credit` | *You earned 10 Skill Credits* | `/credits` |
| `match` | *New 94% AI Match Found!* | `/matches` |
| `passport` | *Skill Passport Verified* | `/passport` |

### Notification Actions
- **Unread Counter**: Displayed as a coral badge on the bell icon when `notifications.filter(n => !n.read).length > 0`.
- **`markNotificationAsRead(notifId)`**: Marks an individual notification read on click and navigates to `n.link`.
- **`markAllNotificationsAsRead()`**: Marks all notifications read and shows an info toast.
- **Persistence**: Synced to `localStorage` under `skillswap_notifications`.

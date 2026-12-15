# Campus Skill Circles & Community Guide

SkillSwap organizes peer learning around topic-focused **Skill Circles** implemented in [`CommunityListPage.jsx`](../src/pages/Community/CommunityListPage.jsx), [`CommunityDetailPage.jsx`](../src/pages/Community/CommunityDetailPage.jsx), and [`CommunityCard.jsx`](../src/components/cards/CommunityCard.jsx).

---

## 1. Seeded Skill Circles (`INITIAL_COMMUNITIES`)

Five circles are pre-seeded in `src/data/seedData.js`:

| ID | Circle Name | Category | Members | Moderator | Study Jams / mo |
| :--- | :--- | :--- | :---: | :--- | :---: |
| `circ-1` | **Web & Creative Dev Circle** | Technology | 218 | Aryan Gour (IIT Delhi) | 4 |
| `circ-2` | **AI & Machine Learning Guild** | Technology | 345 | Ananya Iyer (IIIT Hyderabad) | 6 |
| `circ-3` | **UI/UX & Product Design Collective** | Design | 290 | Riya Sen (NID Ahmedabad) | 5 |
| `circ-4` | **3D Art & Game Development** | Creative | 184 | Aarav Sharma (DTU) | 3 |
| `circ-5` | **Public Speaking & Case Competitions** | Career | 162 | Tanvi Shah (BITS Pilani) | 3 |

---

## 2. Circle Directory (`/community`)

- **Search**: Filters circles in real time across `name`, `description`, and `skills` tags, with an empty-search state and `Clear Search` trigger.
- **Join / Leave Toggle**: `CommunityCard` reads `joinedCircles` (`skillswap_joined_circles`) and invokes `toggleJoinCommunity(circle.id)` in `AppContext`, persisting membership across reloads, updating `membersCount`, exposing `aria-pressed`, and dispatching toast feedback (`Joined <name>` / `Left <name>`).
- **Create New Circle Modal**: Calls `addCommunity()` in `AppContext` to persist new circles (`skillswap_communities`) with name, category (`Technology`, `Design`, `Creative`, `Engineering`, `Business`, `Career`), and mission description.

---

## 3. Circle Detail Feed & Study Jams (`/community/:id`)

`CommunityDetailPage` resolves the active circle by `:id` (falling back to `communities[0]`) and provides:

### Discussion Composer & Feed
- **Post Types**: `Question`, `Project`, `Resource`, `Event`.
- **Interactive Actions**:
  - `handleCreatePost()` prepends a new post authored by `currentUser` (`author`, `authorCollege`, `avatar`).
  - Inline **Likes** button increments `likes` per post with toast confirmation.

### Upcoming Study Jams Sidebar
Pre-populated with live group workshops:
- *Live Shaders & WebGL Masterclass* (Saturday, 7:00 PM — Host: Aarav Sharma)
- *Interactive Framer Motion Layout Clinic* (Sunday, 4:00 PM — Host: Aryan Gour)

Clicking **RSVP Now** / **RSVP Confirmed** toggles `rsvp`, updates `attendees` (`+1` / `-1`), and displays a confirmation toast.

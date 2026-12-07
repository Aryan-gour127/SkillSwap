# SkillSwap AI Advisor & Global Search Guide

SkillSwap provides two globally mounted discovery assistants inside [`AppLayout`](../src/App.jsx): the floating **SkillSwap AI Advisor** and the **`⌘K` Global Search Modal**.

---

## 1. Floating SkillSwap AI Advisor (`src/components/ai/AIAssistantModal.jsx`)

Controlled by `isAIAssistantOpen` and `setIsAIAssistantOpen` in `AppContext`:

- **Floating Trigger**: Renders a fixed bottom-right button (`Ask SkillSwap AI · PRO`) when closed (`bottom-20 lg:bottom-6 right-6`), positioned above [`MobileNav`](../src/components/navigation/MobileNav.jsx) on small screens.
- **Quick Prompt Chips**:
  - `"Who can teach me Blender & 3D art?"`
  - `"What should I learn to become a creative frontend dev?"`
  - `"How can I boost my Skill Passport reputation?"`
  - `"Find people who can help me build a game."`
- **Intent & Response Routing (`handleSend`)**:
  After a `900ms` simulated thinking delay, responses adapt to the query keywords:
  1. **`blender` / `3d`**: Recommends **Aarav Sharma (DTU)** (Python & FastAPI ↔ Blender/Three.js) and **Kabir Verma (IIT Bombay)** (SolidWorks & 3D Prototyping).
  2. **`frontend` / `roadmap`**: Suggests a 4-step 2026 Creative Frontend roadmap (React 19, WebGL Shaders with Aarav, Figma Token Architectures with Riya Sen, and Framer Motion).
  3. **`passport` / `reputation`**: Summarizes current passport metrics (`4.8/5.0`, `38 teaching hours`) and concrete steps toward Mentor Level 5.
  4. **`game`**: Pairs the user's **Godot Engine** skill with **Dev Patel** (cinematics), **Aarav Sharma** (Blender), and **Rohan Gupta** (Ableton sound design).
  5. **Default fallback**: Recommends proposing a swap with Aarav Sharma or accepting pending requests.

---

## 2. Global Search Modal (`src/components/common/GlobalSearchModal.jsx`)

Controlled by `globalSearchOpen` and `setGlobalSearchOpen` in `AppContext`:

- **Keyboard Shortcuts**:
  - `Cmd + K` / `Ctrl + K` opens the modal (`e.preventDefault()`).
  - `Escape` closes the modal.
- **Empty State Quick Tags**: Clicking `#React`, `#Blender`, `#Machine Learning`, `#Public Speaking`, `#CAD`, or `#Figma` populates the search input immediately.
- **Multi-Entity Filtering**:
  - **Students & Mentors** (`users`, top 4): Matches `name`, `college`, or `skillsOffered` -> navigates to `/profile/:username`.
  - **Skills Marketplace** (`skillsTaxonomy`, top 4): Matches `name` or `category` -> navigates to `/discover?skill=<name>`.
  - **Skill Circles** (`communities`, top 3): Matches `name` or `skills` -> navigates to `/community/:id`.
  - **Student Services** (`services`, top 3): Matches `title` or `category` -> navigates to `/services/:id`.

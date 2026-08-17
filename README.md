# SkillSwap — AI-Powered Peer-to-Peer Skill Economy

> **"Your skill is someone's next opportunity."**  
> *Turn knowledge into mutual value through peer exchange, AI matching, and verified digital skill credentials.*

---

## ⚡ Overview

**SkillSwap** is a full-featured, editorial-styled web application built for students and campus communities to trade skills reciprocally without monetary barriers.

Designed with an aesthetic inspired by high-contrast magazine layouts (warm cream `#FAF7F2`, deep charcoal `#121826`, coral orange accents `#FF5733`, thin black grid borders, vector starbursts, comic badges, and modern typography), SkillSwap delivers a genuine startup product ready for investor pitches and campus deployments.

---

## 🌟 Key Features

### 1. 🤖 6-Factor AI Semantic Matching Engine
- Multi-factor compatibility scoring:
  - **Skill Compatibility (40%)**: Identifies reciprocal 2-way swaps and cross-discipline synergy.
  - **Learning Goal Compatibility (20%)**: Maps goals to semantic clusters (e.g. *Game Development* connects to *Godot*, *Unity*, *Blender 3D*, *Shaders*, and *Sound Design*).
  - **Schedule & Availability (15%)**: Matches free evening/weekend time slots.
  - **Experience Delta (10%)**: Ensures teachers meet or exceed target proficiency.
  - **Campus & Proximity (10%)**: Prioritizes peer campus networks.
  - **Reputation Score (5%)**: Weighted by peer reviews.
- Visual circular score badges with 6-factor score breakdowns and natural language rationale.

### 2. 🔄 Flexible 3-Way Exchange Models
- **Skill ↔ Skill**: Pure reciprocal learning (1 hour Python for 1 hour Blender 3D).
- **Skill → Credits**: Time-banking economy where 1 hour of teaching = 10 Skill Credits.
- **Skill → Money**: Student services marketplace with built-in student escrow guarantee.

### 3. 📜 Digital Skill Passport
- Official verifiable credential portfolio.
- Skill matrix with progress meters, verified badges, and peer endorsements.
- QR-code verification block with **One-Click Print / PDF Export**.

### 4. 🪙 Skill Credit Wallet
- Real-time balance ledger (+10 earned for teaching, -10 spent for learning).
- Velocity trend chart with Recharts.
- Credit redemption modals for workshops and 1-on-1 sessions.

### 5. 👥 Campus Guilds & Skill Circles
- Topic-focused communities (Web & Creative Dev, AI & ML, UI/UX Design, 3D & Game Dev, Public Speaking).
- Discussion composer for Questions, Projects, Resources, and Events.
- Live Study Jams & Workshop calendar with RSVP.

### 6. 💬 Simulated Live Messaging & Session Rooms
- Direct messaging with in-chat exchange proposal cards.
- Dedicated interactive session rooms (`/exchange/:id`) with collaborative notes and simulated WebRTC encrypted video calls.
- Mutual rating and review completion flow with celebratory confetti.

### 7. 🏫 B2B College SaaS Analytics & Platform Admin
- Dean / Faculty dashboard showcasing campus skill supply vs demand gap analysis.
- Departmental exchange distribution and accreditation reports.
- Root platform moderation and verification queue.

### 8. 🧠 Floating "SkillSwap AI Advisor"
- Interactive conversational assistant helping students choose learning roadmaps, optimize skill passports, and discover compatible campus partners.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, React Router, TailwindCSS, Framer Motion, Lucide React, Recharts, Canvas-Confetti
- **State Architecture**: Global Context Store with `localStorage` persistence & reactive AI updates
- **Design Tokens**: Warm cream theme (`#FAF7F2`), Charcoal (`#121826`), Coral (`#FF5733`), Sun Yellow (`#F59E0B`), Sand Beige (`#EFE9DF`)
- **Backend Architecture**: Node.js, Express.js, MongoDB Mongoose schema models, JWT auth middleware

---

## 🚀 Quickstart & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Production Build
```bash
npm run build
```

---

## 👤 Demo Persona Accounts

For live demonstrations and evaluations, SkillSwap includes pre-seeded profiles:

- **Aryan Gour (Primary Demo User)**
  - *College*: IIT Delhi (Computer Science & Design, 3rd Year)
  - *Teaches*: React (88%), Python (82%), UI/UX (85%), Godot (74%)
  - *Wants*: Blender 3D, Three.js Shaders, Video Editing
  - *Credits*: 248 CR | *Reputation*: 4.8 / 5.0

- **Aarav Sharma (94% Perfect 2-Way Match)**
  - *College*: DTU (Software Engineering)
  - *Teaches*: Blender 3D (92%), Three.js (89%), WebGL (76%)
  - *Wants*: Python FastAPI, Machine Learning

- **Riya Sen (Design Guild Lead)**
  - *College*: NID Ahmedabad (Interaction Design)
  - *Teaches*: UI/UX (95%), Figma Design Systems (94%)

---

## 📄 License
MIT License. Built for student innovators and campus skill economies.

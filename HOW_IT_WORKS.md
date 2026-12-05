# SkillSwap — Comprehensive Technical & Functional Documentation

> **"Your skill is someone's next opportunity."**  
> *A complete architectural, algorithmic, and product breakdown of the AI-powered peer-to-peer campus skill economy.*

---

## 📑 Table of Contents
1. [Executive Summary & Core Philosophy](#1-executive-summary--core-philosophy)
2. [Visual Design Language & Aesthetics](#2-visual-design-language--aesthetics)
3. [System Architecture & Tech Stack](#3-system-architecture--tech-stack)
4. [The 6-Factor AI Semantic Matching Engine](#4-the-6-factor-ai-semantic-matching-engine)
5. [The Skill Credit Economy & Time Bank](#5-the-skill-credit-economy--time-bank)
6. [Exchange Lifecycle & Interactive Session Rooms](#6-exchange-lifecycle--interactive-session-rooms)
7. [Digital Skill Passport & 5-Tier Verification Model](#7-digital-skill-passport--5-tier-verification-model)
8. [Campus Guilds & Skill Circles](#8-campus-guilds--skill-circles)
9. [Student Services Marketplace & Escrow](#9-student-services-marketplace--escrow)
10. [B2B University SaaS Analytics Portal](#10-b2b-university-saas-analytics-portal)
11. [Direct Messaging, AI Advisor & Global Search](#11-direct-messaging-ai-advisor--global-search)
12. [End-to-End Core User Journey](#12-end-to-end-core-user-journey)
13. [Directory Structure & Module Breakdown](#13-directory-structure--module-breakdown)
14. [Running the Application & Production Deployment](#14-running-the-application--production-deployment)

---

## 1. Executive Summary & Core Philosophy

### What is SkillSwap?
**SkillSwap** is a decentralized, AI-driven peer skill exchange platform built specifically for college students and campus communities. Traditional educational and freelance models have high friction:
- **Udemy / Coursera**: Provide passive, pre-recorded videos without interactive feedback or campus context.
- **Fiverr / Upwork**: Impose heavy monetary costs and cater primarily to enterprise clients rather than student-to-student barters.
- **LinkedIn / Resumes**: Rely on unverified bullet points without cryptographic or peer-backed proof of actual competency.
- **Discord / WhatsApp Groups**: Quickly devolve into unstructured, noisy chat threads where finding complementary skills is disorganized.

### The SkillSwap Innovation
SkillSwap merges four distinct pillars into one coherent web ecosystem:
1. **Direct Peer Barter**: Reciprocal 1-on-1 swaps (e.g. *1 hour of Python for 1 hour of Blender 3D*).
2. **Time-Banking Skill Credit Economy**: Teach anyone to bank credits at a fixed standard (*1 hour of teaching = 10 Skill Credits*), then spend those credits with any other campus mentor.
3. **Verifiable Digital Skill Passport**: An immutable digital portfolio documenting verified teaching hours, peer consensus ratings, and GitHub project proof.
4. **B2B University SaaS Intelligence**: A dedicated analytics suite for College Deans and placement directors to identify curriculum skill gaps in real-time.

---

## 2. Visual Design Language & Aesthetics

SkillSwap's interface is inspired by high-contrast, modern editorial magazine layouts:

```
+------------------------------------------------------------------------------------+
| [⚡ SkillSwap]      Discover   AI Matches   Exchanges   Community   Passport  [248 CR] |
+------------------------------------------------------------------------------------+
|                                                                                    |
|   PEER-TO-PEER SKILL ECONOMY [NEW]                   * 14-Point Starburst Accent   |
|   ┌──────────────────────────────────────────────┐   ┌─────────────────────────┐   |
|   │ YOU KNOW SOMETHING I NEED.                   │   │ 94% MATCH (Aarav S.)    │   |
|   │ I KNOW SOMETHING YOU NEED.                   │   │ [DTU - Software Eng]    │   |
|   └──────────────────────────────────────────────┘   │ ↔ Teaches Blender 3D    │   |
|   Turn knowledge into mutual value.                  │ ↔ Wants Python FastAPI  │   |
|   [Find My Match ⚡]   [Explore Marketplace]         │ [Accept Mutual Swap →]  │   |
|                                                      └─────────────────────────┘   |
+------------------------------------------------------------------------------------+
```

### Key Design Tokens:
- **Background**: Warm Cream (`#FAF7F2` / `#F4EFEA`) providing an organic, editorial surface.
- **Typography & Dark Contrast**: Deep Charcoal (`#121826`) text with zero generic blue SaaS gradients.
- **Accent Palette**: Energetic Coral Orange (`#FF5733`), Sun Yellow (`#F59E0B`), and Emerald Olive (`#10B981` / `#4E6E5D`).
- **Tactile Grid Borders**: 1.5px and 2px solid dark borders with offset box shadows (`box-shadow: 4px 4px 0px #121826`).
- **Graphic Accents**: Custom multi-point vector starbursts, curved doodle squiggles, and comic-style badges (`NEW`, `94% MATCH`, `VERIFIED`).
- **Typography Pairing**: High-impact headlines using *Space Grotesk* and *Plus Jakarta Sans*, paired with *JetBrains Mono* for technical metadata and *Newsreader* for editorial quotes.

---

## 3. System Architecture & Tech Stack

```mermaid
graph TD
    subgraph "Client Layer (React 19 + Vite)"
        UI[React View Components] --> Store[AppContext State Store]
        Store --> Engine[AI Semantic Matching Engine]
        Store --> Persistence[LocalStorage Reactive Sync]
        Store --> Confetti[Canvas Confetti Effects]
        Store --> Analytics[Recharts Data Visualizations]
    end

    subgraph "Service Layer"
        Engine --> Graph[Semantic Skill Clustering Graph]
        Engine --> Scorer[6-Factor Match Calculator]
    end

    subgraph "Backend Ready Architecture"
        Store -.-> REST[REST API /api/v1]
        REST --> AuthMW[JWT & Institutional SSO Middleware]
        REST --> Models[Mongoose User, Exchange, Transaction Models]
        REST --> Socket[WebRTC & Socket.IO Signaling]
    end
```

### Technology Highlights:
- **Frontend Core**: React 19, React Router v7, Vite 6.
- **Styling**: Tailwind CSS with custom editorial configuration & PostCSS.
- **State Management**: Centralized `AppContext` with live `localStorage` persistence, reactive AI match recalculations, and multi-persona switching.
- **Charts & Data**: Recharts for time-series credit velocity and university supply-demand gap analysis.
- **Simulated Real-Time Communication**: Simulated WebRTC encrypted rooms and reactive socket messaging.

---

## 4. The 6-Factor AI Semantic Matching Engine

The core matching algorithm resides in [`src/services/matchingService.js`](./src/services/matchingService.js). Rather than performing rigid keyword matching, the engine calculates a composite compatibility score across 6 weighted dimensions.

```
Total AI Match Score = S_compat (40%) + G_synergy (20%) + A_schedule (15%) + E_delta (10%) + L_proximity (10%) + R_trust (5%)
```

### Breakdown of Factors:

| Factor | Weight | How It Is Computed |
| :--- | :---: | :--- |
| **1. Skill Compatibility ($S_{compat}$)** | **40%** | Checks if User A teaches what User B wants **AND** User B teaches what User A wants. Reciprocal 2-way swaps receive maximum points ($38-40\%$). 1-way swaps receive $24-30\%$. |
| **2. Learning Goal Synergy ($G_{synergy}$)** | **20%** | Leverages the **Semantic Knowledge Graph**. If a student wants *Game Development*, the engine checks for semantic neighbors: *Godot*, *Unity*, *Blender 3D*, *GLSL Shaders*, *C#*, and *Sound Design*. |
| **3. Schedule Overlap ($A_{schedule}$)** | **15%** | Compares availability arrays (e.g. *Weekday Evenings*, *Saturday Afternoons*, *Sunday Flexible*) to detect friction-free scheduling windows. |
| **4. Experience Delta ($E_{delta}$)** | **10%** | Verifies that the mentor's proficiency percentage exceeds the learner's target level to ensure high-quality pedagogical outcomes. |
| **5. Campus Proximity ($L_{proximity}$)** | **10%** | Awards bonus points for students within the same campus or local university cluster (e.g. IIT Delhi ↔ DTU). |
| **6. Reputation & Verification ($R_{trust}$)** | **5%** | Scaled based on consensus review ratings ($4.8+$ stars) and verified GitHub project credentials. |

### Circular UI Match Indicator
The score is rendered using the [`MatchScoreBadge.jsx`](./src/components/common/MatchScoreBadge.jsx) component with SVG stroke offsets and an expandable 6-bar breakdown drawer explaining the exact match rationale.

---

## 5. The Skill Credit Economy & Time Bank

SkillSwap implements a closed-loop campus time bank:

$$\text{1 Hour of Teaching} = \text{10 Skill Credits (CR)}$$

```
                   [ Student A (Teacher) ]
                             │
                             ▼ (Teaches 1 hr Python)
             [ SkillSwap Escrow Smart Contract ]
                             │
                             ▼ (Releases +10 CR)
                   [ Student A Balance: 258 CR ]
                             │
                             ▼ (Spends 10 CR)
                   [ Learns Blender 3D from Student B ]
```

### Key Economy Rules:
1. **Earning Credits**:
   - +10 CR per 1-on-1 teaching hour.
   - +30 CR for hosting a Skill Circle Study Jam / Workshop.
   - +20 CR for passing a GitHub project skill verification benchmark.
2. **Spending Credits**:
   - -10 CR to book a 60-minute 1-on-1 mentoring session with any campus expert.
   - -15 CR to attend an advanced masterclass.
   - -25 CR for a comprehensive design or code portfolio teardown.
3. **Ledger Transparency**: Every credit debit and credit is recorded in an immutable, cryptographically verifiable transaction ledger viewable at `/credits`.

---

## 6. Exchange Lifecycle & Interactive Session Rooms

Skill exchanges progress through a structured 6-stage finite state machine:

```mermaid
stateDiagram-v2
    [*] --> Requested: Student proposes swap
    Requested --> Accepted: Peer approves proposal
    Accepted --> Scheduled: Time slot locked
    Scheduled --> InProgress: Session room launched
    InProgress --> Completed: Host marks session finished
    Completed --> Reviewed: Mutual ratings & reviews submitted (+10 CR released)
    Reviewed --> [*]
```

### Interactive Session Room Features (`/exchange/:id`):
- **WebRTC Encrypted Video Mock**: Simulated live audio/video streaming with screen sharing capabilities for Blender, VS Code, and Figma.
- **Collaborative Scratchpad**: A shared markdown notepad that persists notes, code snippets, and action items with one-click export.
- **Completion & Celebration**: Triggering completion awards +10 credits to the teacher, prompts a 5-star rating modal, triggers festive canvas confetti, and increments the student's teaching hours on their Skill Passport.

---

## 7. Digital Skill Passport & 5-Tier Verification Model

The **Skill Passport** (`/passport`) serves as an official academic and professional portfolio replacing unverified resumes.

### 5-Tier Skill Progression:
1. **Level 1 — Novice**: Self-declared interest.
2. **Level 2 — Learner**: Actively engaged in circle study jams and coursework.
3. **Level 3 — Contributor**: 3+ completed peer exchanges with positive reviews.
4. **Level 4 — Expert**: 10+ completed exchanges with an average rating $\ge 4.8$.
5. **Level 5 — Mentor**: 50+ verified teaching hours and campus consensus badge.

### Features:
- **QR Code Verification**: Allows external recruiters or faculty to scan and verify credential authenticity.
- **Print / PDF Styling**: Dedicated `@media print` CSS clean layout stripping navigation elements for paper portfolios.

---

## 8. Campus Guilds & Skill Circles

Located at `/community` and `/community/:id`, Skill Circles are topic-specific campus hubs:

- **Web & Creative Dev Circle**: Three.js shaders, WebGL, animations, React 19.
- **AI & Machine Learning Guild**: PyTorch, LLMs, RAG agents, Kaggle sprints.
- **UI/UX Design Collective**: Design systems, Figma variables, usability teardowns.
- **3D Art & Game Development**: Godot 4, Blender geometry nodes, game jams.
- **Public Speaking & Case Prep**: Consulting case competitions, TEDx coaching.

### Circle Features:
- **Post Types**: Filterable by *Question*, *Project*, *Resource*, *Collaboration*, and *Event*.
- **Live Study Jams**: Scheduled group workshops with real-time attendee RSVP counters.

---

## 9. Student Services Marketplace & Escrow

Located at `/services`, `/services/:id`, and `/services/create`:
- Enables student freelancers to offer paid services (e.g. *Portfolio Design in Figma ₹499*, *3-Session Full Stack React Tutoring ₹799*, *Cinematic Hackathon Reel ₹999*).
- **SkillSwap Escrow Guarantee**: Buyer funds are held in escrow and released only upon client approval of completed deliverables.

---

## 10. B2B University SaaS Analytics Portal

Located at `/college`:
- Provides College Deans and Academic Placement Directors with an institutional overview of student skill health.
- **Skill Supply vs. Demand Gap Analysis**: Interactive bar charts (Recharts) identifying critical curriculum deficits (e.g. *High Demand for Python & Blender 3D vs. Low Teacher Supply*).
- **Accreditation Export**: Generates exportable student peer mentoring reports for university compliance (NAAC, ABET).

---

## 11. Direct Messaging, AI Advisor & Global Search

1. **Direct Messaging (`/messages`)**: Real-time simulated chat threads with embedded exchange proposal cards and automated peer response simulation.
2. **Floating "SkillSwap AI Advisor"**: Global conversational bot providing tailored learning roadmaps and peer matching advice.
3. **Global Search (`⌘K`)**: Full-screen modal searching across Students, Skills, Circles, and Paid Services.

---

## 12. End-to-End Core User Journey

```mermaid
sequenceDiagram
    autonumber
    actor Aryan as Aryan Gour (Student)
    participant Auth as Auth & Onboarding
    participant AI as AI Matching Engine
    participant Exch as Exchange Hub
    participant Room as Session Room
    participant Passport as Skill Passport

    Aryan->>Auth: Registers & selects (Teaches Python, Wants Blender)
    Auth->>Passport: Initializes Skill Passport & 248 CR Wallet
    Aryan->>AI: Opens /matches
    AI-->>Aryan: Recommends Aarav Sharma (94% Perfect 2-Way Match)
    Aryan->>Exch: Proposes "Python FastAPI ↔ Blender 3D" swap
    Exch-->>Aryan: Aarav accepts & schedules session
    Aryan->>Room: Joins live WebRTC Room at /exchange/exch-101
    Aryan->>Room: Completes 60-min session & submits 5-star review
    Room->>Passport: Releases +10 CR (Balance: 258 CR) & logs +1 Teaching Hour
    Passport-->>Aryan: Passport upgrades with verified badge & notification!
```

---

## 13. Directory Structure & Module Breakdown

```
SkillSwap/
├── index.html                   # Entry HTML with Google Fonts & SEO meta
├── package.json                 # React 19, Tailwind, Recharts, Framer Motion
├── vite.config.js               # Path alias and dev server config
├── tailwind.config.js           # Editorial theme tokens & shadows
├── postcss.config.js            # PostCSS configuration
├── HOW_IT_WORKS.md              # Detailed system architecture document
├── CONTRIBUTING.md              # Developer setup & contribution guide
├── README.md                    # Project overview and quickstart
├── .env.example                 # Backend & database environment variables
│
├── docs/                        # Modular technical & design documentation
│   ├── ARCHITECTURE.md
│   ├── AI_MATCHING_ENGINE.md
│   ├── ECONOMY_AND_PASSPORT.md
│   ├── DESIGN_SYSTEM.md
│   ├── PAGES_AND_DEMO_GUIDE.md
│   ├── BACKEND_AND_API.md
│   └── COLLEGE_SAAS_AND_ADMIN.md
│
├── server/                      # Node.js & Express backend architecture
│   ├── models/                  # Mongoose schemas (User, Exchange)
│   └── server.js                # Express API entrypoint
│
└── src/
    ├── App.jsx                  # Central Router and Global Layout Shell
    ├── main.jsx                 # React root mount
    ├── index.css                # Custom editorial classes, scrollbar, print styles
    │
    ├── context/
    │   └── AppContext.jsx       # State store, localStorage sync, exchange actions
    │
    ├── data/
    │   └── seedData.js          # 10 Users, 28 Skills, 4 Exchanges, 4 Services, 5 Circles
    │
    ├── services/
    │   └── matchingService.js   # 6-Factor AI semantic matching algorithm
    │
    ├── components/
    │   ├── common/              # Button, Badge, Modal, MatchScoreBadge, Toasts, GraphicAccents
    │   ├── navigation/          # Navbar, MobileNav, Footer
    │   ├── cards/               # MatchCard, UserCard, ExchangeCard, ServiceCard, CommunityCard
    │   ├── exchange/            # NewExchangeModal, CompleteExchangeModal
    │   └── ai/                  # AIAssistantModal
    │
    └── pages/
        ├── Landing/             # Editorial Landing Page
        ├── Auth/                # Login, Register, ForgotPassword, Onboarding
        ├── Dashboard/           # Student Dashboard & stats
        ├── Discover/            # Searchable Skill Marketplace
        ├── Matches/             # AI Semantic Match Engine
        ├── Exchanges/           # Exchange List & WebRTC Session Room
        ├── Credits/             # Time Bank Credit Wallet
        ├── Messages/            # Live Chat & Direct Messaging
        ├── Profile/             # Student Public & Private Profiles
        ├── SkillPassport/       # Verifiable Digital Passport
        ├── Community/           # Circles List & Circle Discussions
        ├── Services/            # Paid Services Marketplace & Gig Creator
        ├── College/             # B2B University SaaS Dean Dashboard
        ├── Admin/               # Platform Moderation Queue
        └── Settings/            # Account & Notification Preferences
```

---

## 14. Running the Application & Production Deployment

### Prerequisites
- Node.js `v18+` or `v20+`
- npm `v9+` or `v10+`

### Development Mode
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```
The application will launch on **`http://localhost:3000/`**.

### Production Build
```bash
# Compile optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

---

*For modular deep-dives, see the [`docs/`](./docs/) directory and [`README.md`](./README.md).*

# Student Services Marketplace & Escrow Guide

The paid services marketplace (`SKILL → MONEY`) allows verified students to monetize specialized skills through fixed-price gigs under [`src/pages/Services/`](../src/pages/Services/) and [`ServiceCard.jsx`](../src/components/cards/ServiceCard.jsx).

---

## 1. Seeded Services (`INITIAL_SERVICES`)

Four student offerings are seeded in `src/data/seedData.js`:

| ID | Creator | College | Service Title | Category | Price | Delivery | Rating |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :---: |
| `srv-1` | Riya Sen | NID Ahmedabad | *I'll design a high-converting student portfolio in Figma* | Design | `₹499` | 2 Days | 5.0 |
| `srv-2` | Aryan Gour | IIT Delhi | *1-on-1 Full Stack React & Tailwind mentoring (3 interactive sessions)* | Technology | `₹799` | 3 Sessions (1 hr each) | 4.9 |
| `srv-3` | Dev Patel | St. Xavier's | *Cinematic College Event / Hackathon Reel & Teaser Video Edit* | Creative | `₹999` | 3 Days | 4.8 |
| `srv-4` | Meera Nair | SRCC | *Startup Pitch Deck Financial Projections & 3-Statement Model* | Business | `₹849` | 2 Days | 4.9 |

---

## 2. Marketplace Discovery (`/services`)

Implemented in [`ServicesListPage.jsx`](../src/pages/Services/ServicesListPage.jsx):
- **Search Bar**: Filters services by keyword match on `title` or `description`.
- **Category Pills**: `All`, `Design`, `Technology`, `Creative`, `Business`.
- **Seller CTA**: `Offer a Paid Service ⚡` links to `/services/create`.

---

## 3. Gig Detail & Escrow Booking (`/services/:id`, `ServiceCard`)

Implemented in [`ServiceDetailPage.jsx`](../src/pages/Services/ServiceDetailPage.jsx) and [`ServiceCard.jsx`](../src/components/cards/ServiceCard.jsx):
- Displays creator avatar, college, price in `₹`, delivery window, rating/review count, and deliverables checklist:
  - High-resolution assets & source design/code files
  - 1-on-1 walkthrough session via Google Meet / SkillSwap room
  - 2 rounds of revision within 48 hours
- **Booking & Student Escrow Modal**:
  - Explains the **SkillSwap Escrow Guarantee** (funds held until the buyer approves deliverables).
  - Allows entering project instructions/brief before confirming payment (`Authorize Payment (₹<price>)`).
  - Fires `triggerConfetti()` and displays a confirmation toast.

---

## 4. Seller Service Creation (`/services/create`)

Implemented in [`CreateServicePage.jsx`](../src/pages/Services/CreateServicePage.jsx):
- **Fields**: `title`, `category` (`Design`, `Technology`, `Creative`, `Business`, `Career`), `price` (`₹199`–`₹9999`, default `499`), `deliveryTime` (default `2 Days`), and `description`.
- Submitting calls `addService()` in `AppContext` (persisted via `skillswap_services`), triggers celebratory confetti, displays a confirmation toast, and navigates back to `/services`.

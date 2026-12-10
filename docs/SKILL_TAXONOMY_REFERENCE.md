# Skill Taxonomy & Demand Index Reference

Complete catalog of the **28 seeded skills** in `SKILL_TAXONOMY` ([`src/data/seedData.js`](../src/data/seedData.js)) used by [`GlobalSearchModal`](../src/components/common/GlobalSearchModal.jsx) and mapped to semantic domains in [`matchingService.js`](../src/services/matchingService.js).

---

## 1. Taxonomy Entries by Category

| ID | Skill Name | Category | Learners | Teachers | Demand Index | Trending |
| :--- | :--- | :--- | :---: | :---: | :--- | :---: |
| `sk-1` | React | Technology | 342 | 128 | Very High | Yes |
| `sk-2` | Python | Technology | 480 | 210 | Very High | Yes |
| `sk-6` | Three.js | Technology | 180 | 42 | High | Yes |
| `sk-8` | WebGL / GLSL | Technology | 95 | 22 | High | Yes |
| `sk-9` | Machine Learning | Technology | 410 | 160 | Very High | Yes |
| `sk-12` | Framer Motion | Technology | 165 | 48 | High | Yes |
| `sk-15` | Prompt Engineering & LLMs | Technology | 380 | 90 | Extreme | Yes |
| `sk-3` | UI/UX | Design | 390 | 145 | Very High | Yes |
| `sk-10` | Figma Design Systems | Design | 275 | 110 | High | No |
| `sk-11` | User Research | Design | 140 | 50 | Medium | No |
| `sk-4` | Godot Engine | Creative | 120 | 35 | High | Yes |
| `sk-5` | Blender | Creative | 290 | 88 | Very High | Yes |
| `sk-7` | Video Editing | Creative | 310 | 130 | High | No |
| `sk-13` | DaVinci Resolve | Creative | 195 | 65 | High | No |
| `sk-14` | Cinematography | Creative | 115 | 40 | Medium | No |
| `sk-30` | Photography & Lighting | Creative | 210 | 95 | Medium | No |
| `sk-31` | Adobe Lightroom | Creative | 180 | 85 | Medium | No |
| `sk-17` | CAD & SolidWorks | Engineering | 220 | 82 | High | No |
| `sk-18` | 3D Printing & Prototyping | Engineering | 170 | 54 | Medium | Yes |
| `sk-19` | Ansys FEA Simulation | Engineering | 130 | 38 | Medium | No |
| `sk-20` | Financial Modeling | Business | 240 | 92 | High | No |
| `sk-21` | Advanced Excel | Business | 310 | 180 | High | No |
| `sk-22` | Startup Valuation | Business | 160 | 55 | Medium | No |
| `sk-16` | Public Speaking | Career | 260 | 75 | High | No |
| `sk-28` | Case Interview Prep | Career | 280 | 85 | High | No |
| `sk-24` | Acoustic & Electric Guitar | Music | 190 | 70 | Medium | No |
| `sk-25` | Music Production (Ableton) | Music | 140 | 45 | High | No |
| `sk-27` | Content Marketing | Marketing | 215 | 90 | Medium | No |

---

## 2. Category List (`ALL_SKILL_CATEGORIES`)

`DiscoverPage` renders 12 category filter pills from `ALL_SKILL_CATEGORIES`:
`All Categories`, `Technology`, `Design`, `Creative`, `Engineering`, `Business`, `Career`, `Music`, `Marketing`, `Languages`, `Academic`, `Other`.

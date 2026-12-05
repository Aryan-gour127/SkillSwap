# 6-Factor AI Semantic Matching Engine

The matching engine in [`src/services/matchingService.js`](../src/services/matchingService.js) pairs students using semantic domain clustering and a weighted 6-factor scoring algorithm rather than exact keyword equality.

---

## 1. Semantic Skill Clustering (`SKILL_SEMANTIC_CLUSTERS`)

Exact string matching misses natural peer synergies (for example, someone wanting *Game Development* benefits from peers teaching *Godot Engine*, *Blender*, or *Animation*). The engine defines **9 domain clusters**:

| Domain Cluster | Related Skills |
| :--- | :--- |
| **Game Development** | Godot Engine, Unity, Unreal Engine, Blender, C#, Animation, Game Design, 3D Modelling, 3D Printing & Prototyping |
| **Web Development** | React, Three.js, WebGL / GLSL, Framer Motion, TailwindCSS, Node.js, JavaScript, HTML/CSS |
| **UI/UX Design** | UI/UX, Figma Design Systems, User Research, Wireframing, Photoshop Retouching, Design Systems |
| **AI & Data Science** | Python, Machine Learning, Prompt Engineering & LLMs, SQL, Pandas, PyTorch, NLP |
| **Media & Filmmaking** | Video Editing, DaVinci Resolve, Cinematography, Adobe Lightroom, Photography & Lighting, Audio Mastering |
| **Music & Audio** | Acoustic & Electric Guitar, Music Production (Ableton), Audio Mastering, Sound Design |
| **Business & Finance** | Financial Modeling, Advanced Excel, Startup Valuation, Case Interview Prep |
| **Leadership & Career** | Public Speaking, Case Interview Prep, Storytelling & Pitching, Content Marketing |
| **Engineering & CAD** | CAD & SolidWorks, 3D Printing & Prototyping, Ansys FEA Simulation |

### `areSkillsSemanticallyRelated(skillA, skillB)`
1. Normalizes both strings to lowercase.
2. Returns `true` immediately on exact match or substring containment (`a.includes(b)` or `b.includes(a)`).
3. Iterates through `Object.values(SKILL_SEMANTIC_CLUSTERS)` and returns `true` if both skills belong to the same domain cluster.

---

## 2. 6-Factor Compatibility Scoring (`calculateMatchScore`)

`calculateMatchScore(currentUser, targetUser)` evaluates six weighted dimensions totaling **100 maximum points**, then clamps the output between **45** and **99** (`Math.min(99, Math.max(45, totalScore))`).

| Factor | Max Weight | Scoring Logic |
| :--- | :---: | :--- |
| **Skill Compatibility** | `40` | Computes `directSkillsWeCanLearn` (their `skillsOffered` vs our `skillsWanted`) and `directSkillsWeCanTeach` (our `skillsOffered` vs their `skillsWanted`). If both are non-empty (`twoWaySwap`), awards `38 + min(count, 2)` (up to `40`). One-way match awards `24 + min(count, 6)` (up to `40`). Cross-category baseline: `12`. |
| **Learning Goal Compatibility** | `20` | Baseline `14`; `+5` if `twoWaySwap` is true; `+1` if `directSkillsWeCanLearn.length > 0`. |
| **Availability Overlap** | `15` | Baseline `12`; `+3` if both users share weekend/Saturday/Sunday slots in `availability`. |
| **Experience Delta** | `10` | Baseline `8`; `+2` if any skill in `targetUser.skillsOffered` has `percentage >= 85`. |
| **Campus / Location Proximity** | `10` | Same `college` (case-insensitive): `10`; both `location` values include `"Delhi"`: `9`; online-friendly fallback: `8`. |
| **Reputation & Verification** | `5` | Baseline `3`; `+1` if `targetUser.rating >= 4.8`; `+1` if `targetUser.verificationStatus === "verified"`. |

---

## 3. Output Payload Structure

`calculateMatchScore` returns:

```js
{
  totalScore,               // Integer [45..99] (0 if invalid or same user)
  breakdown: {
    skillCompatibility,     // 0..40
    goalCompatibility,      // 0..20
    availability,           // 0..15
    experience,             // 0..10
    location,               // 0..10
    reputation              // 0..5
  },
  reciprocalMatch,          // Boolean (true when two-way swap detected)
  directSkillsWeCanLearn,   // [{ wantedSkill, offeredSkill, teacherProficiency }]
  directSkillsWeCanTeach,   // [{ wantedSkill, offeredSkill, ourProficiency }]
  reasonSummary             // Human-readable AI explanation string
}
```

### Ranking Peers (`getRankedMatches`)
`getRankedMatches(currentUser, allUsers)` filters out `currentUser`, maps every peer through `calculateMatchScore`, and sorts descending by `totalScore`. Because `AppContext` calls `getRankedMatches(currentUser, users)` dynamically on render, adding or removing a skill immediately updates rankings on `/dashboard` and `/matches`.

---

## 4. UI Visualization

- [`MatchScoreBadge`](../src/components/common/MatchScoreBadge.jsx): Renders an animated SVG radial progress ring (`sm`, `md`, `lg`) with color coding (`>= 90` coral, `>= 75` sun yellow, `< 75` charcoal).
- [`MatchBreakdownBar`](../src/components/common/MatchScoreBadge.jsx): Renders each of the 6 factor scores inside the expandable drawer of [`MatchCard`](../src/components/cards/MatchCard.jsx).
- [`MatchesPage`](../src/pages/Matches/MatchesPage.jsx): Provides filter pills for **All Matches**, **Perfect 2-Way Swaps** (`reciprocalMatch === true`), and **85%+ High Compatibility** (`totalScore >= 85`).

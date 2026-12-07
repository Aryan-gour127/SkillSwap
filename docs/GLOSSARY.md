# Product Glossary & Domain Terminology

Definitions of key concepts, models, and metrics used across the SkillSwap codebase and documentation.

---

- **Skill ↔ Skill (`Skill-for-Skill`)**: A direct reciprocal barter where two peers teach each other complementary skills with zero cash or credit transfer.
- **Skill Credits (`CR`)**: SkillSwap's internal time-banking unit (`1 hour of teaching = 10 CR`), tracked in the `/credits` wallet and `INITIAL_TRANSACTIONS` ledger.
- **Two-Way Reciprocal Match (`reciprocalMatch`)**: A match computed by `calculateMatchScore()` where both `directSkillsWeCanLearn` and `directSkillsWeCanTeach` are non-empty.
- **Semantic Skill Cluster (`SKILL_SEMANTIC_CLUSTERS`)**: A domain grouping in `src/services/matchingService.js` (e.g., *Game Development*, *Web Development*, *UI/UX Design*) allowing related skills to match without exact string equality.
- **Digital Skill Passport (`/passport`)**: A printable, peer-verified credential sheet summarizing `skillsOffered`, proficiency percentages, endorsements, teaching/learning hours, and reputation.
- **Verification Tiers**: The 5-level progression path displayed on `/passport` and `server/models/User.js`: `Novice` -> `Learner` -> `Contributor` -> `Expert` -> `Mentor`.
- **Skill Circle (`/community`, `/community/:id`)**: A topic-focused campus guild supporting `Question`, `Project`, `Resource`, and `Event` posts alongside Study Jams.
- **Study Jam**: A scheduled live group workshop hosted inside a Skill Circle with attendee counts and RSVP toggles.
- **Session Room (`/exchange/:id`)**: A dedicated exchange workspace featuring a simulated encrypted WebRTC call view, collaborative scratchpad, and completion/review modal.
- **Student Escrow**: Payment protection model on `/services` holding funds until deliverables are approved by the student buyer.
- **Skill Supply vs. Demand Gap**: Institutional analytics metric on `/college` comparing learner demand against peer teacher supply across key campus skills.

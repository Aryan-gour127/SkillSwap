# B2B College SaaS Portal & Platform Admin Guide

Beyond peer-to-peer student exchanges, SkillSwap includes dedicated institutional analytics (`/college`) and platform moderation (`/admin`) interfaces.

---

## 1. B2B University SaaS Portal (`/college`)

Implemented in [`src/pages/College/CollegeAdminPage.jsx`](../src/pages/College/CollegeAdminPage.jsx), this portal demonstrates SkillSwap's B2B offering for Deans of Academic Affairs and Placement Offices.

### Institutional KPI Overview
Displays four campus-level metrics scoped to `currentUser.college` and selectable by semester (`Fall 2026 Semester`, `Spring 2026 Semester`, `Annual 2025-2026`):
- **Total Students**: `1,480` (`84% Active Participation`)
- **Exchanges Logged**: `3,420` (Reciprocal & Credit Swaps)
- **Peer Teaching Hours**: `4,890 hrs` (Verified via Consensus)
- **Skill Credits Circulation**: `48,900 CR` (Internal Campus Currency)

### Campus Skill Supply vs. Demand Gap Analysis
Rendered using Recharts `<BarChart>` (`demandSupplyData`):

| Skill | Learner Demand | Teacher Supply | Status |
| :--- | :---: | :---: | :--- |
| **Python** | `480` | `210` | High Deficit |
| **Blender 3D** | `390` | `88` | Severe Deficit |
| **React / Next** | `342` | `128` | Deficit |
| **Public Speaking** | `260` | `75` | Severe Deficit |
| **Graphic Design** | `180` | `310` | Surplus |
| **CAD SolidWorks** | `220` | `82` | Deficit |

### Departmental Activity Breakdown
Tracks cross-departmental exchange velocity (`Computer Science: 540`, `Mechanical / CAD: 320`, `Design / Media: 290`, `Commerce / Econ: 230`) alongside an AI Institutional Recommendation banner and an `Export Report` button that generates and downloads `skillswap-campus-report-<semester>.csv` via [`buildCampusReportCSV`](../src/utils/exporters.js) and [`downloadTextFile`](../src/utils/exporters.js).

---

## 2. Platform Operations & Admin Dashboard (`/admin`)

Implemented in [`src/pages/Admin/AdminDashboardPage.jsx`](../src/pages/Admin/AdminDashboardPage.jsx) using `readStorageJson` / `writeStorageJson`:

- **Pending Skill Passport Verifications**: Displays student skill verification submissions with proof links (e.g., Kabir Verma — *SolidWorks & CAD*, Ananya Iyer — *LangChain & RAG Agents*) persisted under `skillswap_admin_requests`.
- **Actions**:
  - **Approve Badge**: Removes the request from the persisted pending queue and triggers a toast confirming badge issuance.
  - **Reject**: Dismisses the verification request from the persisted queue.
  - **Restore Sample Queue**: Shown in the empty state once all pending submissions are reviewed so demo reviewers can repopulate sample verification requests.
- **Reset Demo DB**: Calls `resetDemoState()` from `AppContext` to wipe `localStorage` and restore all seed records.

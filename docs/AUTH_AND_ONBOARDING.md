# Authentication, Onboarding Wizard & Settings Guide

This document covers user entry flows under [`src/pages/Auth/`](../src/pages/Auth/) and account preferences in [`src/pages/Settings/SettingsPage.jsx`](../src/pages/Settings/SettingsPage.jsx).

---

## 1. Authentication Pages

### Login (`/login`, `LoginPage.jsx`)
- **Email & Password Form**: Pre-filled with `aryan.gour@iitd.ac.in`. Matches against `users` by email, calls `switchUser(found.id)`, shows a welcome toast, and redirects to `/dashboard`.
- **1-Click Demo Access**: Provides instant persona buttons for **Aryan Gour** (`user-aryan-1`, IIT Delhi · 248 CR) and **Aarav Sharma** (`user-2`, DTU · 310 CR).
- **Institute SSO / Google Placeholder**: Logs in as the primary demo user (`user-aryan-1`) and routes directly to `/dashboard`.

### Register (`/register`, `RegisterPage.jsx`)
- **Fields**: `name`, `college`, `department`, `year` (`1st Year` through `Postgraduate / PhD`), `email`, `location`, and `password`.
- Submitting derives a normalized lowercase alphanumeric `username` slug (up to 20 characters) from `name`, updates `currentUser` in `AppContext`, displays a confirmation toast, and navigates to `/onboarding`.

### Forgot Password (`/forgot-password`, `ForgotPasswordPage.jsx`)
- Accepts a registered college email and transitions to a confirmation screen (`Check your inbox`) with a return link to `/login`.

---

## 2. 6-Step Onboarding Wizard (`/onboarding`, `OnboardingPage.jsx`)

Guides newly registered users through Skill Passport initialization with a top step progress bar (`STEP <step> OF 6`):

1. **Step 1 — Role Selection**: Choose from `student`, `freelancer`, `mentor`, or `professional`.
2. **Step 2 — Skills You Can Teach**: Toggle chips from 17 popular options (`React`, `Python`, `UI/UX`, `Godot Engine`, `Figma`, `Photoshop`, `Video Editing`, `CAD & SolidWorks`, `3D Modelling`, `Public Speaking`, `Photography`, `Music Production`, `Content Marketing`, `Advanced Excel`, `Machine Learning`, `Prompt Engineering`, `Three.js`).
3. **Step 3 — Skills You Want to Learn**: Multi-select target skills to seed `skillsWanted`.
4. **Step 4 — Availability**: Select preferred weekly slots (`Weekday Evenings`, `Saturday Afternoons`, `Sunday Flexible Sessions`, `Early Mornings`, `Late Night Hack Sprints`).
5. **Step 5 — Exchange Preferences**: Toggle `Skill-for-Skill`, `Skill Credits`, and `Paid`.
6. **Step 6 — Initial Skill Passport Summary**: Displays summary metrics and calls `handleFinish()`, mapping each selected skill's `category` via `resolveSkillCategory()` against `SKILL_TAXONOMY`, writing `skillsOffered`, `skillsWanted`, `availability`, `exchangePreferences`, and `verificationStatus: 'verified'` to `currentUser`, triggering `triggerConfetti()`, and redirecting to `/dashboard`.

---

## 3. Account Settings (`/settings`, `SettingsPage.jsx`)

- **Editable Fields**: `name`, `location`, and `bio` synchronized with `currentUser` via `useEffect` whenever the active persona switches and saved back to `AppContext`.
- **Notification Preferences**: Toggles for AI 90%+ match alerts (`matchAlerts`) and weekly skill digest (`emailNotifs`), persisted under `skillswap_prefs` via `readStorageJson` / `writeStorageJson`.
- **Demo Reset**: Includes a `Reset Demo State` action invoking `resetDemoState()` to restore default seed data.

# PupuPy Project Working Log & Architecture Guide

## Project Overview
PupuPy is an interactive coding school teaching HTML, CSS3, JavaScript, and Python progressively, from absolute beginner to advanced, inside a structured "School of Pupu".
- UX / Architectural Reference: BabyPips "School of Pipsology" (UX/flow patterns only; 100% original branding, copy, names, and curriculum).
- Free Tier: The first 2 levels of the whole path (`FREE_LEVEL_LIMIT = 2`, Track 1 Levels 1 & 2).
- Monetization: PupuPy Plus (1 month, 1 year, lifetime fixed passes) via Telebirr ONLY in ETB (optional USD for information).

---

## Milestone Status
- [x] **Milestone 1 (Current): Scaffold, tokens, Prisma & Firestore schema (with Track), Auth, Telebirr payment model**
- [ ] **Milestone 2 (Next): Layout & school/level/lesson pages, MDX pipeline, progress tracking**
- [ ] **Milestone 3: Interactive editors (iframe preview & Pyodide), exercises & quizzes**
- [ ] **Milestone 4: Paywall, Telebirr payments (mock first, real once credentials and docs are provided), pricing page, access enforcement**
- [ ] **Milestone 5: Gamification, dashboard, certificates, search**
- [ ] **Milestone 6: Admin panel, comments, SEO, i18n**
- [ ] **Milestone 7: Curriculum seeding, tests, polish, deploy**

---

## Decisions Made in Milestone 1

### 1. Data Model & Architecture
- **Prisma Schema (`prisma/schema.prisma`) & TypeScript Interfaces (`src/types/schema.ts`)**:
  - Full 17 models defined: `User`, `Account`, `Session`, `Track`, `Level`, `Chapter`, `Lesson`, `LessonProgress`, `Quiz`, `Question`, `QuizAttempt`, `Exercise`, `ExerciseSubmission`, `Badge`, `UserBadge`, `Comment`, `Subscription`, `Transaction`.
  - `Track` introduced with sequential ordering (1: HTML, 2: CSS3, 3: JavaScript, 4: Python).
  - `Level` belongs to Track and contains both `orderInTrack` (1..4: Kindergarten, Elementary, Middle School, High School) and `globalOrder` (1..16).
  - `FREE_LEVEL_LIMIT = 2` constant governs global path progression. Levels with `globalOrder <= 2` are unlocked for all learners. Higher levels require an active PupuPy Plus pass.
- **Firebase Firestore Provisioning**:
  - Provisioned Cloud Firestore database `ai-studio-96e2575c-096e-42ab-8428-e7f77c7a7a85` on project `geometric-star-gdrm3`.
  - Created `firebase-blueprint.json` and deployed hardened zero-trust rules `firestore.rules` adhering to the Eight Pillars of Hardened Rules.
  - Resolved user profile creation permission rule: updated `firestore.rules` to support initial admin email initialization on profile create, safe `null` checks on non-existent document reads, and clean fallback handling.
  - Startup connection check (`testConnection()`) and structured error handler (`handleFirestoreError()`) in `src/lib/firebase.ts`.

### 2. Design Tokens & Styling
- **Color Palette**:
  - Brand Primary: `#1565C0` (Dark: `#42A5F5`)
  - Accent (Amber): `#FFD60A` (Dark: `#FFE066`)
  - Navy Text / Ink: `#0B2A5B` (Dark: `#E2E8F0`)
  - Success: `#177A42` (Dark: `#4ADE80`)
  - Warning: `#A35C00` (Dark: `#FBBF24`)
  - Danger: `#B91C1C` (Dark: `#F87171`)
- **Typography**:
  - Headings: `Nunito` (600, 700, 800)
  - Body: `Inter` (400, 500, 600)
  - Code: `JetBrains Mono`
- **Dual-Theme**:
  - Configured `@custom-variant dark (&:where(.dark, .dark *));` in `src/index.css`.
  - `ThemeToggle` component with persistence in `localStorage` and system theme detection.
- **Logo**:
  - Blue and yellow Python snake mark with a graduation cap and wordmark "Pupu" (Navy) + "Py" (Amber).
  - Tagline: "Learn · Code · Innovate".

### 3. Authentication & Gating
- `AuthContext` provides Google Sign-In and Email/Password registration.
- Profile auto-syncs with Firestore `/users/{uid}`.
- Default Admin: `abdulazizalemu0@gmail.com`.
- `RoleTesterDrawer` in bottom-right corner for fast deterministic switching during dev and testing between Guest, Free Learner, PupuPy Plus Subscriber, and Admin.

---

## How to Run & Test
1. **Compile & Lint**:
   ```bash
   npm run lint
   npm run build
   ```
2. **Run Unit Tests**:
   ```bash
   npx --yes tsx --test src/utils/rules.test.ts
   ```
3. **Interactive Verification**:
   - Open the application at port 3000.
   - Switch between tracks (HTML, CSS3, JavaScript, Python).
   - Test level cards: Levels 1 & 2 are open in free tier. Click Level 3 or 4 to see the PupuPy Plus paywall modal.
   - Use the Role Tester Drawer (bottom-right) to toggle between Free Learner and Plus Subscriber to observe dynamic unlocking.
   - Test theme toggle (Light / Dark mode).
   - Click "Log In" or "Start Learning Free" to open the Google / Email authentication modal.

---

## Proposal for Milestone 2 (Next Step)
In Milestone 2, we will build:
1. **Full School & Level Detail Pages**:
   - Dedicated level view with curriculum chapter breakdowns.
2. **MDX Lesson Pipeline**:
   - Lesson page layout: sticky left sidebar (level > chapter > lesson tree with completion checkmarks), clean reading column (measure 65–75ch), right-hand table of contents (TOC), and prev/next navigation.
   - MDX callouts: `Tip`, `Warning`, `Note`, and `Key Takeaways` box at the end of each lesson.
   - Consistent lesson structure: *Hook*, *Concept*, *Example*, *Try it*, *Recap*, *Quiz*.
3. **Progress Tracking**:
   - "Mark as complete" action, resume-where-you-left-off, XP rewards, and streak updates persisted to Firestore.
4. **Seed Content**:
   - Seed Track 1 Level 1 (Kindergarten) and Level 2 (Elementary) with original, high-quality lessons.

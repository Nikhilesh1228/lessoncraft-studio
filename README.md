# LessonCraft Studio — AI-Assisted Curriculum & UI/UX Workspace

**Author:** Nikhilesh Sriram Ruthala ([Nikhilesh1228](https://github.com/Nikhilesh1228))  
**Live Demo:** [https://lessoncraft-studio.vercel.app](https://lessoncraft-studio.vercel.app)

LessonCraft Studio is a calm, educator-first **K–12 curriculum and lesson design workspace** built with **React 18, TypeScript, Redux Toolkit, Apollo Client (GraphQL), and Vite**. It demonstrates how thoughtful UI/UX craft, Human-in-the-Loop AI, and modular frontend architecture can reduce teacher planning friction and cognitive overload.

---

## Core Capabilities

- **Single-Canvas Lesson Studio:** Edit unit title, Essential Question, Learning Objective, Standards Alignment checklist, and structured lesson sequence blocks (`Hook`, `Inquiry`, `Guided Practice`, `Differentiation`, `Assessment`) without modal fatigue.
- **Redux Toolkit + 30-Step Undo/Redo:** Full immutable history stack (`Ctrl+Z` / `Ctrl+Shift+Z`) persisted to `localStorage` so educators can experiment fearlessly.
- **Apollo Client + GraphQL Layer:** Custom `ApolloLink` + `InMemoryCache` executing `GetWorkspaceTelemetry`, `SyncUnitPlan`, and `GenerateAiDraft` queries/mutations cleanly offline.
- **AI Co-Teacher Drawer (Human-in-the-Loop):** Drafts contextual Inquiry activities, 3-Tier Differentiation blocks, 4-level Rubric criteria, and Family Progress comments with explicit preview-before-insert control.
- **Interactive Rubric Matrix:** Live 4-level proficiency grid (`Emerging` → `Exemplary`) with real-time weight balance indicator (`100%`).
- **Time & Balance Insights:** Zero-dependency accessible SVG visualizations tracking instructional time distribution and Bloom's cognitive rigor spread.
- **Keyboard-First & Accessible:** `Ctrl+K` Command Palette, WCAG AA+ light/dark CSS tokens, `prefers-reduced-motion` support, and clean `@media print` lesson handouts + `.md` export.
- **Built-in UI/UX Case Study Tab:** Interactive product design and architecture breakdown directly inside the app.

---

## Architecture Overview

```mermaid
flowchart LR
    UI["React 18 UI Components<br/>(Memoized BlockCard, RubricMatrix, SVG Insights)"]
    Redux["Redux Toolkit Store<br/>(curriculumSlice + 30-step Undo/Redo + uiSlice)"]
    Apollo["Apollo Client 3<br/>(InMemoryCache + Local ApolloLink)"]
    Persist["localStorage + Markdown/Print Export"]

    UI -->|Dispatch Actions| Redux
    Redux -->|Derived Selectors| UI
    UI -->|useQuery / useMutation| Apollo
    Apollo -->|Draft & Sync Payloads| UI
    Redux --> Persist
```

---

## Tech Stack

- **Frontend:** React 18, TypeScript (strict mode), HTML5, CSS3 Custom Properties
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`), React-Redux typed hooks
- **Data / API Layer:** Apollo Client 3 (`@apollo/client`), GraphQL (`graphql`)
- **Icons & Build:** Lucide React, Vite 5 (with vendor/state/graphql chunk splitting)

---

## Local Setup

```bash
git clone https://github.com/Nikhilesh1228/lessoncraft-studio.git
cd lessoncraft-studio
npm install
npm run dev
```

Build for production:

```bash
npm run typecheck
npm run build
```

---

## Project Structure

- `src/styles/tokens.css` — Light/dark semantic color tokens, typography scale, spacing
- `src/store/curriculumSlice.ts` — Normalized unit state, undo/redo history, `localStorage` sync
- `src/graphql/client.ts` — Apollo `InMemoryCache` + deterministic local `ApolloLink`
- `src/components/LessonCanvas.tsx` & `BlockCard.tsx` — Memoized lesson block editor
- `src/components/AIPartnerDrawer.tsx` — Human-in-the-loop AI drafting via GraphQL mutation
- `src/components/RubricBuilder.tsx` — 4-tier assessment rubric matrix
- `src/components/InsightsView.tsx` — Pure SVG instructional balance charts
- `docs/UX_CASE_STUDY.md` — Full UI/UX case study & performance optimization notes

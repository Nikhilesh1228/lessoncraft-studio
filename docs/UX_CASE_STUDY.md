# UI/UX Design Case Study: LessonCraft Studio

**Designer & Frontend Engineer:** Nikhilesh Sriram Ruthala (`Nikhilesh1228`)  
**Live App:** [https://lessoncraft-studio.vercel.app](https://lessoncraft-studio.vercel.app)

## 1. Problem Statement
K–12 educators spend over 50 hours per week juggling fragmented lesson documents, curriculum standards spreadsheets, rubric grids, and disconnected AI chat tools. Existing tools force frequent tab switching and provide little safety when reorganizing multi-step lessons.

## 2. Design Goals
1. **Reduce Cognitive Load:** Keep unit metadata, standards coverage, and lesson flow visible together without deep nesting.
2. **Make Experimentation Safe:** Provide instant undo/redo (`Ctrl+Z` / `Ctrl+Shift+Z`) across edits, reorders, and AI insertions.
3. **Human-in-the-Loop AI:** AI suggestions appear in a structured preview card with duration, Bloom's level, and explicit *Insert* confirmation rather than overwriting teacher content.
4. **Classroom-Ready Output:** One-click Markdown export and clean `@media print` stylesheets strip UI chrome automatically.

## 3. Information Architecture
- **Top Bar:** Global context (Apollo sync status, view switcher, undo/redo, `Ctrl+K` command palette, export, print, theme toggle, AI Partner toggle).
- **Left Rail:** Unit switcher, Standards Alignment progress meter, and cumulative Teacher Prep Time Saved metric.
- **Main Stage:** Tabbed focal area (`Lesson Studio`, `Rubric Matrix`, `Time & Balance`, `UX Case Study`).
- **Right Drawer:** Contextual AI Co-Teacher grounded in the active unit.

## 4. Frontend Performance & Accessibility Decisions
- **Render Isolation:** `BlockCard` is wrapped in `React.memo`, paired with `useCallback` action handlers in `LessonCanvas` and `useMemo` rollups in `InsightsView` and `RubricBuilder`.
- **Zero-Bloat Visuals:** Instructional Time Distribution uses a lightweight, accessible `<svg role="img">` chart instead of pulling a large charting runtime.
- **WCAG AA+ & Keyboard Craft:** Semantic landmarks (`header`, `aside`, `main`, `nav`), ARIA tablists/dialogs/progressbars, `:focus-visible` outlines, and `prefers-reduced-motion` support.

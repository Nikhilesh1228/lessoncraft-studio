import React from "react";
import { Cpu, Eye, Layers, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { Badge } from "./ui/Badge";

export const UxCaseStudyView: React.FC = () => {
  return (
    <section aria-label="UI/UX Case Study and Frontend Architecture" style={{ display: "grid", gap: 18 }}>
      <div className="card" style={{ padding: "22px 24px", display: "grid", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <Badge tone="indigo">Product & UI/UX Case Study</Badge>
          <Badge tone="teal">Built by Nikhilesh Sriram Ruthala (Nikhilesh1228)</Badge>
        </div>
        <h2 style={{ fontSize: "1.45rem" }}>
          Designing a Zero-Friction Curriculum Studio for Time-Strapped Educators
        </h2>
        <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)" }}>
          Teachers routinely lose 10+ hours every week switching between lesson docs,
          curriculum standards spreadsheets, rubric tables, and AI chat tabs.{" "}
          <strong>LessonCraft Studio</strong> unifies the entire planning lifecycle
          into one calm, keyboard-accessible workspace with Human-in-the-Loop AI drafting.
        </p>
      </div>

      <div className="case-grid">
        <div className="card" style={{ padding: 18, display: "grid", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--accent-primary)" }}>
            <UserCheck size={18} />
            <h3 style={{ fontSize: "1rem" }}>1. Educator Empathy & Flow</h3>
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
            Instead of burying teachers in nested modals, Lesson Studio keeps{" "}
            <strong>Essential Question, Learning Objective, Standards Alignment, and Lesson Blocks</strong>{" "}
            scannable on one grid—cutting context switching across tabs.
          </p>
        </div>

        <div className="card" style={{ padding: 18, display: "grid", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--accent-secondary)" }}>
            <Sparkles size={18} />
            <h3 style={{ fontSize: "1rem" }}>2. Human-in-the-Loop AI</h3>
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
            The AI Co-Teacher never overwrites teacher work silently. Every draft
            appears in a structured preview card (with duration, category, and Bloom's
            level) that educators explicitly insert with one click—or undo instantly.
          </p>
        </div>

        <div className="card" style={{ padding: 18, display: "grid", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--accent-amber)" }}>
            <ShieldCheck size={18} />
            <h3 style={{ fontSize: "1rem" }}>3. Undo/Redo Safety Net</h3>
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
            Educators experiment more confidently when mistakes are cheap. A 30-step{" "}
            <strong>Redux Toolkit</strong> snapshot history powers instant{" "}
            <code>Ctrl+Z</code> / <code>Ctrl+Shift+Z</code> across blocks, rubrics, and
            standards.
          </p>
        </div>

        <div className="card" style={{ padding: 18, display: "grid", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--accent-emerald)" }}>
            <Eye size={18} />
            <h3 style={{ fontSize: "1rem" }}>4. WCAG AA & Print Craft</h3>
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
            Semantic landmarks, ARIA roles, <code>:focus-visible</code> rings,{" "}
            <code>prefers-reduced-motion</code> respect, high-contrast light/dark CSS
            tokens, and clean <code>@media print</code> stylesheets for classroom handouts.
          </p>
        </div>
      </div>

      <div className="card" style={{ padding: 20, display: "grid", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Cpu size={18} style={{ color: "var(--accent-primary)" }} />
          <h3 style={{ fontSize: "1.05rem" }}>Frontend Architecture & Performance</h3>
        </div>
        <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6, fontSize: "0.86rem", color: "var(--text-secondary)" }}>
          <li>
            <strong>State Management (Redux Toolkit):</strong> Normalized curriculum state
            persisted to <code>localStorage</code> with immutable undo/redo history and typed hooks.
          </li>
          <li>
            <strong>GraphQL Layer (Apollo Client 3):</strong> Custom{" "}
            <code>ApolloLink</code> + <code>InMemoryCache</code> executing{" "}
            <code>GetWorkspaceTelemetry</code>, <code>SyncUnitPlan</code>, and{" "}
            <code>GenerateAiDraft</code> mutations cleanly offline.
          </li>
          <li>
            <strong>Render Optimization:</strong> <code>React.memo</code> on{" "}
            <code>BlockCard</code> paired with <code>useCallback</code> handlers and{" "}
            <code>useMemo</code> rollups prevents list-wide re-renders when editing unit headers.
          </li>
          <li>
            <strong>Bundle Discipline:</strong> Pure inline SVG visualizations in Time &
            Balance Insights avoid heavy charting libraries, while Vite{" "}
            <code>manualChunks</code> splits React, Redux, and Apollo cleanly.
          </li>
        </ul>
        <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 4, fontSize: "0.82rem", color: "var(--text-muted)" }}>
          <Layers size={14} />
          <span>Full design rationale & wireflow documentation available in <code>docs/UX_CASE_STUDY.md</code>.</span>
        </div>
      </div>
    </section>
  );
};

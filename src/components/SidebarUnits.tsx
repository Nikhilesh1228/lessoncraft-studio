import React, { useState } from "react";
import { CheckSquare, Clock, Plus, RotateCcw, Square } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store";
import {
  createUnit,
  resetDemoData,
  selectUnit,
  toggleStandardCovered,
} from "../store/curriculumSlice";
import { showToast } from "../store/uiSlice";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

export const SidebarUnits: React.FC = () => {
  const dispatch = useAppDispatch();
  const { units, activeUnitId } = useAppSelector((s) => s.curriculum);
  const activeUnit = units.find((u) => u.id === activeUnitId) ?? units[0];

  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Science");
  const [gradeLevel, setGradeLevel] = useState("Grade 7");

  const coveredCount = activeUnit.standards.filter((s) => s.covered).length;
  const coveragePct = activeUnit.standards.length
    ? Math.round((coveredCount / activeUnit.standards.length) * 100)
    : 0;

  const totalWeeklySaved = units.reduce(
    (sum, u) => sum + u.estimatedPrepSavedMinutes,
    0
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(createUnit({ title, subject, gradeLevel }));
    dispatch(showToast(`Created "${title.trim()}"`));
    setTitle("");
    setCreating(false);
  };

  return (
    <aside className="sidebar no-print" aria-label="Curriculum Units and Standards">
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <h2 style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            CURRICULUM UNITS ({units.length})
          </h2>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setCreating((prev) => !prev)}
            aria-expanded={creating}
          >
            <Plus size={14} />
            <span>New</span>
          </Button>
        </div>

        {creating && (
          <form
            onSubmit={handleCreate}
            className="card"
            style={{ padding: 10, marginBottom: 10, display: "grid", gap: 8 }}
          >
            <input
              className="input"
              placeholder="Unit title (e.g. Solar Microgrids)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              aria-label="New unit title"
              autoFocus
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              <input
                className="input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                aria-label="Subject"
              />
              <input
                className="input"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value)}
                aria-label="Grade level"
              />
            </div>
            <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
              <Button size="sm" variant="ghost" onClick={() => setCreating(false)}>
                Cancel
              </Button>
              <Button size="sm" variant="primary" type="submit">
                Create
              </Button>
            </div>
          </form>
        )}

        <div style={{ display: "grid", gap: 6 }}>
          {units.map((unit) => {
            const isActive = unit.id === activeUnit.id;
            const totalMin = unit.blocks.reduce(
              (acc, b) => acc + b.durationMinutes,
              0
            );
            return (
              <button
                key={unit.id}
                type="button"
                className={`unit-item ${isActive ? "active" : ""}`}
                onClick={() => dispatch(selectUnit(unit.id))}
                aria-current={isActive ? "true" : undefined}
              >
                <span style={{ fontWeight: 600, fontSize: "0.88rem" }}>
                  {unit.title}
                </span>
                <span style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
                  {unit.subject} · {unit.gradeLevel} · {totalMin} min
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card" style={{ padding: 12, display: "grid", gap: 8 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>
            Standards Alignment
          </span>
          <Badge tone="teal">{coveragePct}%</Badge>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={coveragePct} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${coveragePct}%` }} />
        </div>
        <div style={{ display: "grid", gap: 6, marginTop: 4 }}>
          {activeUnit.standards.map((std) => (
            <button
              key={std.code}
              type="button"
              onClick={() =>
                dispatch(
                  toggleStandardCovered({ unitId: activeUnit.id, code: std.code })
                )
              }
              style={{
                border: "none",
                background: "transparent",
                padding: "4px 2px",
                textAlign: "left",
                display: "flex",
                alignItems: "flex-start",
                gap: 7,
                cursor: "pointer",
                fontSize: "0.78rem",
                color: std.covered ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              {std.covered ? (
                <CheckSquare size={15} style={{ color: "var(--accent-secondary)", flexShrink: 0, marginTop: 2 }} />
              ) : (
                <Square size={15} style={{ flexShrink: 0, marginTop: 2 }} />
              )}
              <span>
                <strong>{std.code}</strong> — {std.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="card"
        style={{
          padding: 12,
          background: "var(--accent-primary-soft)",
          borderColor: "transparent",
          display: "grid",
          gap: 6,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.8rem", fontWeight: 600, color: "var(--accent-primary)" }}>
          <Clock size={14} />
          <span>Educator Prep Time Saved</span>
        </div>
        <div style={{ fontSize: "1.35rem", fontWeight: 700, fontFamily: "var(--font-display)" }}>
          {(totalWeeklySaved / 60).toFixed(1)} hrs / week
        </div>
        <p style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
          Reclaimed across planning, rubric matrix, and AI scaffolding workflows.
        </p>
      </div>

      <div style={{ marginTop: "auto", paddingTop: 8 }}>
        <Button
          size="sm"
          variant="ghost"
          style={{ width: "100%" }}
          onClick={() => {
            dispatch(resetDemoData());
            dispatch(showToast("Reset sample curriculum data"));
          }}
        >
          <RotateCcw size={13} />
          <span>Reset Demo Data</span>
        </Button>
      </div>
    </aside>
  );
};

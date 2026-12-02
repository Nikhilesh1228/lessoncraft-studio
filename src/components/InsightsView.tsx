import React, { useMemo } from "react";
import { useQuery } from "@apollo/client";
import { GET_WORKSPACE_TELEMETRY } from "../graphql/operations";
import { useAppSelector } from "../store";
import { BlockCategory, BloomsLevel } from "../types/curriculum";
import { Badge } from "./ui/Badge";

const CATEGORY_ORDER: BlockCategory[] = [
  "Hook",
  "Inquiry",
  "Guided Practice",
  "Differentiation",
  "Assessment",
];

const BLOOMS_ORDER: BloomsLevel[] = [
  "Remember",
  "Understand",
  "Apply",
  "Analyze",
  "Evaluate",
  "Create",
];

export const InsightsView: React.FC = () => {
  const { units, activeUnitId } = useAppSelector((s) => s.curriculum);
  const unit = units.find((u) => u.id === activeUnitId) ?? units[0];
  const { data: telemetryData } = useQuery(GET_WORKSPACE_TELEMETRY);

  const metrics = useMemo(() => {
    const totalMinutes = unit.blocks.reduce((s, b) => s + b.durationMinutes, 0);
    const aiBlocks = unit.blocks.filter((b) => b.aiGenerated).length;
    const categoryMinutes = CATEGORY_ORDER.map((cat) => ({
      label: cat,
      minutes: unit.blocks
        .filter((b) => b.category === cat)
        .reduce((s, b) => s + b.durationMinutes, 0),
    }));
    const bloomsCounts = BLOOMS_ORDER.map((lvl) => ({
      level: lvl,
      count: unit.blocks.filter((b) => b.bloomsLevel === lvl).length,
    }));
    const maxCatMin = Math.max(10, ...categoryMinutes.map((c) => c.minutes));
    return { totalMinutes, aiBlocks, categoryMinutes, bloomsCounts, maxCatMin };
  }, [unit]);

  return (
    <section aria-label="Curriculum Time and Pedagogical Balance" style={{ display: "grid", gap: 18 }}>
      <div className="kpi-grid">
        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
            ACTIVE LESSON DURATION
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: 4 }}>
            {metrics.totalMinutes} min
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            Across {unit.blocks.length} structured learning blocks
          </div>
        </div>

        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
            TEACHER PREP SAVED
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: 4, color: "var(--accent-secondary)" }}>
            {unit.estimatedPrepSavedMinutes} min
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            {metrics.aiBlocks} AI-assisted blocks active in unit
          </div>
        </div>

        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
            RUBRIC CRITERIA
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: 4 }}>
            {unit.rubric.length}
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            4-tier proficiency progression
          </div>
        </div>

        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
            APOLLO GRAPHQL LAYER
          </div>
          <div style={{ fontSize: "1.05rem", fontWeight: 700, marginTop: 8 }}>
            {telemetryData?.workspaceTelemetry?.latencyMs ?? 15} ms
          </div>
          <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
            {telemetryData?.workspaceTelemetry?.engine ?? "Apollo InMemoryCache"}
          </div>
        </div>
      </div>

      {/* Pure Accessible SVG Instructional Time Distribution */}
      <div className="card" style={{ padding: 20, display: "grid", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <div>
            <h3 style={{ fontSize: "1.05rem" }}>Instructional Time Distribution</h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
              Balances passive setup vs. active student inquiry and formative checks.
            </p>
          </div>
          <Badge tone="indigo">Zero-dependency SVG Chart</Badge>
        </div>

        <svg
          viewBox="0 0 600 190"
          role="img"
          aria-label="Bar chart showing minutes spent per lesson category"
          style={{ width: "100%", height: "auto", overflow: "visible" }}
        >
          {metrics.categoryMinutes.map((item, idx) => {
            const y = idx * 36 + 8;
            const barWidth = Math.round((item.minutes / metrics.maxCatMin) * 340);
            return (
              <g key={item.label} transform={`translate(0, ${y})`}>
                <text
                  x="0"
                  y="17"
                  fill="var(--text-secondary)"
                  fontSize="12"
                  fontWeight="500"
                >
                  {item.label}
                </text>
                <rect
                  x="150"
                  y="4"
                  width="340"
                  height="18"
                  rx="6"
                  fill="var(--bg-subtle)"
                />
                <rect
                  x="150"
                  y="4"
                  width={barWidth}
                  height="18"
                  rx="6"
                  fill="var(--accent-primary)"
                />
                <text
                  x="505"
                  y="17"
                  fill="var(--text-primary)"
                  fontSize="12"
                  fontWeight="600"
                >
                  {item.minutes} min
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bloom's Taxonomy Coverage */}
      <div className="card" style={{ padding: 20, display: "grid", gap: 12 }}>
        <h3 style={{ fontSize: "1.05rem" }}>Bloom's Cognitive Rigor Spread</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {metrics.bloomsCounts.map((item) => (
            <div
              key={item.level}
              style={{
                flex: "1 1 120px",
                padding: "10px 12px",
                borderRadius: "var(--radius-md)",
                background: item.count > 0 ? "var(--accent-secondary-soft)" : "var(--bg-subtle)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                {item.level}
              </div>
              <div style={{ fontSize: "1.2rem", fontWeight: 700, marginTop: 2 }}>
                {item.count} {item.count === 1 ? "block" : "blocks"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

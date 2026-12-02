import React, { useMemo } from "react";
import { Plus } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store";
import { addRubricCriterion, updateRubricCell } from "../store/curriculumSlice";
import { showToast } from "../store/uiSlice";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

export const RubricBuilder: React.FC = () => {
  const dispatch = useAppDispatch();
  const { units, activeUnitId } = useAppSelector((s) => s.curriculum);
  const unit = units.find((u) => u.id === activeUnitId) ?? units[0];

  const totalWeight = useMemo(
    () => unit.rubric.reduce((sum, r) => sum + r.weightPercent, 0),
    [unit.rubric]
  );

  const handleAddRow = () => {
    dispatch(
      addRubricCriterion({
        unitId: unit.id,
        criterion: {
          criterion: "Collaboration & Reflection",
          weightPercent: Math.max(0, 100 - totalWeight),
          emerging: "Participates passively with frequent prompts.",
          developing: "Shares ideas when asked within small group.",
          proficient: "Listens actively and builds on peers' evidence.",
          exemplary: "Synthesizes group perspectives and reflects on bias.",
        },
      })
    );
    dispatch(showToast("Added rubric criterion row"));
  };

  return (
    <section aria-label="Assessment Rubric Matrix" style={{ display: "grid", gap: 16 }}>
      <div
        className="card"
        style={{
          padding: "18px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <h2 style={{ fontSize: "1.2rem" }}>Assessment Rubric Matrix — {unit.title}</h2>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: 4 }}>
            Click any cell to refine proficiency descriptors. Weights automatically sum for grading clarity.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Badge tone={totalWeight === 100 ? "emerald" : "amber"}>
            Total Weight: {totalWeight}% {totalWeight === 100 ? "· Balanced" : "· Aim for 100%"}
          </Badge>
          <Button size="sm" variant="primary" onClick={handleAddRow}>
            <Plus size={14} />
            <span>Add Criterion</span>
          </Button>
        </div>
      </div>

      <div className="card rubric-table-wrap">
        <table className="rubric-table">
          <thead>
            <tr>
              <th style={{ minWidth: 180 }}>Criterion & Weight</th>
              <th style={{ minWidth: 170 }}>1 · Emerging</th>
              <th style={{ minWidth: 170 }}>2 · Developing</th>
              <th style={{ minWidth: 170 }}>3 · Proficient</th>
              <th style={{ minWidth: 170 }}>4 · Exemplary</th>
            </tr>
          </thead>
          <tbody>
            {unit.rubric.map((row) => (
              <tr key={row.id}>
                <td>
                  <input
                    className="input"
                    value={row.criterion}
                    aria-label="Criterion name"
                    onChange={(e) =>
                      dispatch(
                        updateRubricCell({
                          unitId: unit.id,
                          criterionId: row.id,
                          field: "criterion",
                          value: e.target.value,
                        })
                      )
                    }
                    style={{ fontWeight: 600, marginBottom: 6 }}
                  />
                  <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    <span>Weight:</span>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className="input"
                      style={{ width: 64, padding: "4px 6px" }}
                      value={row.weightPercent}
                      aria-label={`Weight percentage for ${row.criterion}`}
                      onChange={(e) =>
                        dispatch(
                          updateRubricCell({
                            unitId: unit.id,
                            criterionId: row.id,
                            field: "weightPercent",
                            value: Number(e.target.value),
                          })
                        )
                      }
                    />
                    <span>%</span>
                  </label>
                </td>
                {(["emerging", "developing", "proficient", "exemplary"] as const).map(
                  (level) => (
                    <td key={level}>
                      <textarea
                        className="textarea"
                        style={{ minHeight: 84, fontSize: "0.82rem" }}
                        value={row[level]}
                        aria-label={`${row.criterion} ${level} descriptor`}
                        onChange={(e) =>
                          dispatch(
                            updateRubricCell({
                              unitId: unit.id,
                              criterionId: row.id,
                              field: level,
                              value: e.target.value,
                            })
                          )
                        }
                      />
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

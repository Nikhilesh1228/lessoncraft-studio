import React, { useCallback, useMemo } from "react";
import { Clock, Layers, Plus, Sparkles } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store";
import {
  addLessonBlock,
  deleteLessonBlock,
  moveLessonBlock,
  updateLessonBlock,
  updateUnitMeta,
} from "../store/curriculumSlice";
import { showToast, toggleAiDrawer } from "../store/uiSlice";
import { LessonBlock } from "../types/curriculum";
import { BlockCard } from "./BlockCard";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

export const LessonCanvas: React.FC = () => {
  const dispatch = useAppDispatch();
  const { units, activeUnitId } = useAppSelector((s) => s.curriculum);
  const unit = units.find((u) => u.id === activeUnitId) ?? units[0];

  const totalMinutes = useMemo(
    () => unit.blocks.reduce((sum, b) => sum + b.durationMinutes, 0),
    [unit.blocks]
  );

  const handleUpdateBlock = useCallback(
    (blockId: string, patch: Partial<Omit<LessonBlock, "id">>) => {
      dispatch(updateLessonBlock({ unitId: unit.id, blockId, patch }));
    },
    [dispatch, unit.id]
  );

  const handleMoveBlock = useCallback(
    (blockId: string, direction: "up" | "down") => {
      dispatch(moveLessonBlock({ unitId: unit.id, blockId, direction }));
    },
    [dispatch, unit.id]
  );

  const handleDeleteBlock = useCallback(
    (blockId: string) => {
      dispatch(deleteLessonBlock({ unitId: unit.id, blockId }));
      dispatch(showToast("Removed lesson block (Ctrl+Z to undo)"));
    },
    [dispatch, unit.id]
  );

  const handleAddBlank = () => {
    dispatch(
      addLessonBlock({
        unitId: unit.id,
        block: {
          title: "Guided Student Activity",
          category: "Guided Practice",
          bloomsLevel: "Apply",
          durationMinutes: 15,
          instructions:
            "Describe the hands-on task, collaborative grouping, and success criteria.",
          teacherTip: "Circulate and ask one probing 'why' question per group.",
        },
      })
    );
    dispatch(showToast("Added new lesson block"));
  };

  return (
    <section aria-label="Lesson Design Studio" style={{ display: "grid", gap: 18 }}>
      {/* Unit Header Card */}
      <div className="card" style={{ padding: "20px 22px", display: "grid", gap: 12 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <Badge tone="indigo">{unit.subject}</Badge>
            <Badge tone="teal">{unit.gradeLevel}</Badge>
            <Badge tone="neutral">
              <Clock size={12} />
              {totalMinutes} min total
            </Badge>
            <Badge tone="neutral">
              <Layers size={12} />
              {unit.blocks.length} blocks
            </Badge>
          </div>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            Updated {new Date(unit.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        <input
          value={unit.title}
          aria-label="Unit title"
          onChange={(e) =>
            dispatch(
              updateUnitMeta({ unitId: unit.id, patch: { title: e.target.value } })
            )
          }
          style={{
            border: "none",
            background: "transparent",
            fontFamily: "var(--font-display)",
            fontSize: "1.55rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            padding: "2px 0",
            outline: "none",
          }}
        />

        <div style={{ display: "grid", gap: 10 }}>
          <div>
            <label
              htmlFor="essential-question"
              style={{
                display: "block",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--text-secondary)",
                marginBottom: 4,
              }}
            >
              ESSENTIAL QUESTION
            </label>
            <input
              id="essential-question"
              className="input"
              value={unit.essentialQuestion}
              onChange={(e) =>
                dispatch(
                  updateUnitMeta({
                    unitId: unit.id,
                    patch: { essentialQuestion: e.target.value },
                  })
                )
              }
            />
          </div>
          <div>
            <label
              htmlFor="learning-objective"
              style={{
                display: "block",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--text-secondary)",
                marginBottom: 4,
              }}
            >
              LEARNING OBJECTIVE
            </label>
            <textarea
              id="learning-objective"
              className="textarea"
              style={{ minHeight: 56 }}
              value={unit.learningObjective}
              onChange={(e) =>
                dispatch(
                  updateUnitMeta({
                    unitId: unit.id,
                    patch: { learningObjective: e.target.value },
                  })
                )
              }
            />
          </div>
        </div>
      </div>

      {/* Sequence Toolbar */}
      <div
        className="no-print"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <h3 style={{ fontSize: "1.02rem" }}>Lesson Flow Sequence</h3>
        <div style={{ display: "flex", gap: 8 }}>
          <Button size="sm" variant="secondary" onClick={handleAddBlank}>
            <Plus size={14} />
            <span>Add Block</span>
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => dispatch(toggleAiDrawer(true))}
          >
            <Sparkles size={14} />
            <span>Generate with AI Partner</span>
          </Button>
        </div>
      </div>

      {/* Lesson Blocks */}
      {unit.blocks.length === 0 ? (
        <div
          className="card"
          style={{
            padding: 36,
            textAlign: "center",
            display: "grid",
            gap: 10,
            justifyItems: "center",
          }}
        >
          <p style={{ fontWeight: 600 }}>Your lesson sequence is empty</p>
          <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", maxWidth: 420 }}>
            Start with a blank block or ask the AI Partner to draft an inquiry hook,
            differentiated station, or exit assessment.
          </p>
          <Button size="sm" variant="primary" onClick={handleAddBlank}>
            <Plus size={14} />
            <span>Add First Lesson Block</span>
          </Button>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {unit.blocks.map((block, index) => (
            <BlockCard
              key={block.id}
              block={block}
              index={index}
              total={unit.blocks.length}
              onUpdate={handleUpdateBlock}
              onMove={handleMoveBlock}
              onDelete={handleDeleteBlock}
            />
          ))}
        </div>
      )}
    </section>
  );
};

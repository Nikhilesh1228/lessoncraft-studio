import React from "react";
import { ArrowDown, ArrowUp, Clock, Sparkles, Trash2 } from "lucide-react";
import { BlockCategory, BloomsLevel, LessonBlock } from "../types/curriculum";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

interface BlockCardProps {
  block: LessonBlock;
  index: number;
  total: number;
  onUpdate: (blockId: string, patch: Partial<Omit<LessonBlock, "id">>) => void;
  onMove: (blockId: string, direction: "up" | "down") => void;
  onDelete: (blockId: string) => void;
}

const CATEGORY_TONE: Record<
  BlockCategory,
  "indigo" | "teal" | "amber" | "emerald" | "rose"
> = {
  Hook: "amber",
  Inquiry: "indigo",
  "Guided Practice": "teal",
  Differentiation: "emerald",
  Assessment: "rose",
};

const CATEGORIES: BlockCategory[] = [
  "Hook",
  "Inquiry",
  "Guided Practice",
  "Differentiation",
  "Assessment",
];

const BLOOMS: BloomsLevel[] = [
  "Remember",
  "Understand",
  "Apply",
  "Analyze",
  "Evaluate",
  "Create",
];

export const BlockCard: React.FC<BlockCardProps> = React.memo(
  ({ block, index, total, onUpdate, onMove, onDelete }) => {
    return (
      <article className="card block-card" aria-label={`Lesson step ${index + 1}: ${block.title}`}>
        <div className="block-header">
          <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 220 }}>
            <Badge tone={CATEGORY_TONE[block.category]}>{block.category}</Badge>
            {block.aiGenerated && (
              <Badge tone="indigo">
                <Sparkles size={11} />
                AI Draft
              </Badge>
            )}
            <input
              className="block-title-input"
              value={block.title}
              aria-label="Block title"
              onChange={(e) => onUpdate(block.id, { title: e.target.value })}
            />
          </div>

          <div className="no-print" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: "0.78rem", color: "var(--text-secondary)" }}>
              <Clock size={13} />
              <input
                type="number"
                min={1}
                max={120}
                value={block.durationMinutes}
                aria-label="Duration in minutes"
                onChange={(e) =>
                  onUpdate(block.id, {
                    durationMinutes: Math.max(1, Number(e.target.value) || 5),
                  })
                }
                style={{
                  width: 50,
                  padding: "3px 6px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-strong)",
                  background: "var(--bg-surface)",
                }}
              />
              <span>m</span>
            </label>

            <select
              aria-label="Block category"
              value={block.category}
              onChange={(e) =>
                onUpdate(block.id, { category: e.target.value as BlockCategory })
              }
              style={{
                padding: "4px 7px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-strong)",
                background: "var(--bg-surface)",
                fontSize: "0.78rem",
              }}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              aria-label="Bloom's taxonomy level"
              value={block.bloomsLevel}
              onChange={(e) =>
                onUpdate(block.id, { bloomsLevel: e.target.value as BloomsLevel })
              }
              style={{
                padding: "4px 7px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-strong)",
                background: "var(--bg-surface)",
                fontSize: "0.78rem",
              }}
            >
              {BLOOMS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  Bloom's: {lvl}
                </option>
              ))}
            </select>

            <Button
              size="icon"
              variant="ghost"
              disabled={index === 0}
              onClick={() => onMove(block.id, "up")}
              aria-label="Move block up"
            >
              <ArrowUp size={14} />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              disabled={index === total - 1}
              onClick={() => onMove(block.id, "down")}
              aria-label="Move block down"
            >
              <ArrowDown size={14} />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onDelete(block.id)}
              aria-label="Delete block"
              style={{ color: "var(--accent-rose)" }}
            >
              <Trash2 size={14} />
            </Button>
          </div>
        </div>

        <textarea
          className="textarea"
          value={block.instructions}
          aria-label="Student activity instructions"
          onChange={(e) => onUpdate(block.id, { instructions: e.target.value })}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "var(--bg-subtle)",
            padding: "7px 10px",
            borderRadius: "var(--radius-sm)",
            fontSize: "0.8rem",
          }}
        >
          <strong style={{ color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
            Facilitation Tip:
          </strong>
          <input
            value={block.teacherTip}
            aria-label="Teacher facilitation tip"
            onChange={(e) => onUpdate(block.id, { teacherTip: e.target.value })}
            style={{
              border: "none",
              background: "transparent",
              width: "100%",
              color: "var(--text-secondary)",
              outline: "none",
            }}
          />
        </div>
      </article>
    );
  }
);

BlockCard.displayName = "BlockCard";

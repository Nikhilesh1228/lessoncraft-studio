import React, { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store";
import { redo, selectUnit, undo } from "../store/curriculumSlice";
import {
  setActiveTab,
  setCommandPaletteOpen,
  showToast,
  toggleAiDrawer,
  toggleTheme,
} from "../store/uiSlice";
import { downloadUnitMarkdown } from "../utils/exportMarkdown";

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const dispatch = useAppDispatch();
  const { units, activeUnitId, past, future } = useAppSelector(
    (s) => s.curriculum
  );
  const { commandPaletteOpen } = useAppSelector((s) => s.ui);
  const [query, setQuery] = useState("");
  const activeUnit = units.find((u) => u.id === activeUnitId) ?? units[0];

  useEffect(() => {
    if (commandPaletteOpen) setQuery("");
  }, [commandPaletteOpen]);

  const actions = useMemo<CommandAction[]>(() => {
    const base: CommandAction[] = [
      {
        id: "tab-studio",
        label: "Go to Lesson Studio",
        hint: "View",
        run: () => dispatch(setActiveTab("studio")),
      },
      {
        id: "tab-rubric",
        label: "Go to Rubric Matrix",
        hint: "View",
        run: () => dispatch(setActiveTab("rubric")),
      },
      {
        id: "tab-insights",
        label: "Go to Time & Balance Insights",
        hint: "View",
        run: () => dispatch(setActiveTab("insights")),
      },
      {
        id: "tab-ux",
        label: "Open UI/UX Case Study & Architecture",
        hint: "Docs",
        run: () => dispatch(setActiveTab("case-study")),
      },
      {
        id: "toggle-ai",
        label: "Toggle AI Co-Teacher Drawer",
        hint: "AI",
        run: () => dispatch(toggleAiDrawer(undefined)),
      },
      {
        id: "toggle-theme",
        label: "Switch Light / Dark Theme",
        hint: "Appearance",
        run: () => dispatch(toggleTheme()),
      },
      {
        id: "export-md",
        label: `Export "${activeUnit.title}" as Markdown`,
        hint: "Export",
        run: () => {
          downloadUnitMarkdown(activeUnit);
          dispatch(showToast("Exported lesson unit as Markdown (.md)"));
        },
      },
    ];

    if (past.length > 0) {
      base.push({
        id: "undo",
        label: "Undo Last Edit",
        hint: "Ctrl+Z",
        run: () => dispatch(undo()),
      });
    }
    if (future.length > 0) {
      base.push({
        id: "redo",
        label: "Redo Last Edit",
        hint: "Ctrl+Shift+Z",
        run: () => dispatch(redo()),
      });
    }

    units.forEach((u) => {
      base.push({
        id: `unit-${u.id}`,
        label: `Switch Unit: ${u.title}`,
        hint: u.gradeLevel,
        run: () => {
          dispatch(selectUnit(u.id));
          dispatch(setActiveTab("studio"));
        },
      });
    });

    return base;
  }, [activeUnit, dispatch, future.length, past.length, units]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!commandPaletteOpen) return null;

  return (
    <div
      className="modal-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => dispatch(setCommandPaletteOpen(false))}
    >
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 14px",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <Search size={16} style={{ color: "var(--text-muted)" }} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                dispatch(setCommandPaletteOpen(false));
              } else if (e.key === "Enter" && filtered[0]) {
                filtered[0].run();
                dispatch(setCommandPaletteOpen(false));
              }
            }}
            placeholder="Jump to view, unit, export, or action…"
            aria-label="Search commands"
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              width: "100%",
              fontSize: "0.95rem",
            }}
          />
        </div>

        <div style={{ maxHeight: 320, overflowY: "auto", padding: 8 }}>
          {filtered.length === 0 ? (
            <p style={{ padding: 14, fontSize: "0.85rem", color: "var(--text-muted)" }}>
              No matching commands.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className="palette-item"
                onClick={() => {
                  item.run();
                  dispatch(setCommandPaletteOpen(false));
                }}
              >
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>
                  {item.label}
                </span>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  {item.hint}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

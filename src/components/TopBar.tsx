import React from "react";
import { BookOpenCheck, CheckCircle2, Command, Download, Moon, Printer, Redo2, Sparkles, Sun, Undo2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store";
import { redo, undo } from "../store/curriculumSlice";
import { setActiveTab, setCommandPaletteOpen, showToast, toggleAiDrawer, toggleTheme } from "../store/uiSlice";
import { WorkspaceTab } from "../types/curriculum";
import { downloadUnitMarkdown } from "../utils/exportMarkdown";
import { Button } from "./ui/Button";

interface TopBarProps {
  onManualSync: () => void;
}

const TABS: { id: WorkspaceTab; label: string }[] = [
  { id: "studio", label: "Lesson Studio" },
  { id: "rubric", label: "Rubric Matrix" },
  { id: "insights", label: "Time & Balance" },
  { id: "case-study", label: "UX Case Study" },
];

export const TopBar: React.FC<TopBarProps> = ({ onManualSync }) => {
  const dispatch = useAppDispatch();
  const { units, activeUnitId, past, future, syncStatus } = useAppSelector(
    (s) => s.curriculum
  );
  const { activeTab, theme, aiDrawerOpen } = useAppSelector((s) => s.ui);
  const activeUnit = units.find((u) => u.id === activeUnitId) ?? units[0];

  const handleExport = () => {
    downloadUnitMarkdown(activeUnit);
    dispatch(showToast("Exported lesson unit as Markdown (.md)"));
  };

  return (
    <header className="topbar no-print">
      <div className="topbar-left">
        <div className="brand-mark">
          <span className="brand-icon" aria-hidden="true">
            <BookOpenCheck size={18} />
          </span>
          <span>LessonCraft Studio</span>
        </div>

        <Button
          size="sm"
          variant="ghost"
          onClick={onManualSync}
          title="Sync active unit via Apollo GraphQL mutation"
        >
          <CheckCircle2
            size={14}
            style={{
              color:
                syncStatus === "syncing"
                  ? "var(--accent-amber)"
                  : "var(--accent-emerald)",
            }}
          />
          <span>{syncStatus === "syncing" ? "Syncing…" : "Apollo Synced"}</span>
        </Button>
      </div>

      <nav className="topbar-center" aria-label="Workspace views">
        <div className="tabs-list" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className="tab-trigger"
              onClick={() => dispatch(setActiveTab(tab.id))}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="topbar-right">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => dispatch(undo())}
          disabled={past.length === 0}
          aria-label="Undo change"
          title="Undo (Ctrl+Z)"
        >
          <Undo2 size={16} />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => dispatch(redo())}
          disabled={future.length === 0}
          aria-label="Redo change"
          title="Redo (Ctrl+Shift+Z)"
        >
          <Redo2 size={16} />
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => dispatch(setCommandPaletteOpen(true))}
          title="Open Command Palette (Ctrl+K)"
        >
          <Command size={14} />
          <span>Ctrl+K</span>
        </Button>
        <Button size="sm" variant="secondary" onClick={handleExport}>
          <Download size={14} />
          <span>Export .md</span>
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => window.print()}
          aria-label="Print lesson plan"
          title="Print / Save PDF"
        >
          <Printer size={16} />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => dispatch(toggleTheme())}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          title="Toggle color theme"
        >
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
        </Button>
        <Button
          size="sm"
          variant={aiDrawerOpen ? "primary" : "secondary"}
          onClick={() => dispatch(toggleAiDrawer(undefined))}
        >
          <Sparkles size={14} />
          <span>AI Partner</span>
        </Button>
      </div>
    </header>
  );
};

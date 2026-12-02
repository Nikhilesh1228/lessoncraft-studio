import React, { useCallback, useEffect } from "react";
import { useMutation } from "@apollo/client";
import { AIPartnerDrawer } from "./components/AIPartnerDrawer";
import { CommandPalette } from "./components/CommandPalette";
import { InsightsView } from "./components/InsightsView";
import { LessonCanvas } from "./components/LessonCanvas";
import { RubricBuilder } from "./components/RubricBuilder";
import { SidebarUnits } from "./components/SidebarUnits";
import { TopBar } from "./components/TopBar";
import { UxCaseStudyView } from "./components/UxCaseStudyView";
import { SYNC_UNIT_PLAN } from "./graphql/operations";
import { useAppDispatch, useAppSelector } from "./store";
import { redo, setSyncStatus, undo } from "./store/curriculumSlice";
import { clearToast, setActiveTab, setCommandPaletteOpen, showToast } from "./store/uiSlice";
import { WorkspaceTab } from "./types/curriculum";

const MOBILE_TABS: { id: WorkspaceTab; label: string }[] = [
  { id: "studio", label: "Studio" },
  { id: "rubric", label: "Rubric" },
  { id: "insights", label: "Insights" },
  { id: "case-study", label: "UX Study" },
];

export const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const { units, activeUnitId } = useAppSelector((s) => s.curriculum);
  const { activeTab, theme, aiDrawerOpen, toastMessage } = useAppSelector(
    (s) => s.ui
  );
  const activeUnit = units.find((u) => u.id === activeUnitId) ?? units[0];

  const [syncUnitPlan] = useMutation(SYNC_UNIT_PLAN);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => dispatch(clearToast()), 2600);
    return () => window.clearTimeout(id);
  }, [dispatch, toastMessage]);

  const handleManualSync = useCallback(async () => {
    dispatch(setSyncStatus({ status: "syncing" }));
    try {
      const res = await syncUnitPlan({
        variables: {
          unitId: activeUnit.id,
          blockCount: activeUnit.blocks.length,
        },
      });
      dispatch(
        setSyncStatus({
          status: "synced",
          timestamp: res.data?.syncUnitPlan?.syncedAt,
        })
      );
      dispatch(showToast("Unit synced via Apollo GraphQL"));
    } catch {
      dispatch(setSyncStatus({ status: "idle" }));
    }
  }, [activeUnit.blocks.length, activeUnit.id, dispatch, syncUnitPlan]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;

      if (e.key.toLowerCase() === "k") {
        e.preventDefault();
        dispatch(setCommandPaletteOpen(true));
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTextField =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (isTextField) return;

      if (e.key.toLowerCase() === "z" && e.shiftKey) {
        e.preventDefault();
        dispatch(redo());
      } else if (e.key.toLowerCase() === "z") {
        e.preventDefault();
        dispatch(undo());
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dispatch]);

  return (
    <div className="app-shell">
      <TopBar onManualSync={handleManualSync} />

      <div className={`workspace-grid ${aiDrawerOpen ? "with-drawer" : ""}`}>
        <SidebarUnits />

        <main className="main-stage">
          {/* Mobile Tab Bar */}
          <div
            className="tabs-list no-print mobile-tabs"
            role="tablist"
            aria-label="Mobile workspace navigation"
          >
            {MOBILE_TABS.map((tab) => (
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

          {activeTab === "studio" && <LessonCanvas />}
          {activeTab === "rubric" && <RubricBuilder />}
          {activeTab === "insights" && <InsightsView />}
          {activeTab === "case-study" && <UxCaseStudyView />}
        </main>

        <AIPartnerDrawer />
      </div>

      <CommandPalette />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default App;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SEED_UNITS } from "../data/seedUnits";
import { LessonBlock, RubricCriterion, UnitPlan } from "../types/curriculum";

const STORAGE_KEY = "lessoncraft_studio_state_v1";
const MAX_HISTORY = 30;

interface CurriculumSnapshot {
  units: UnitPlan[];
  activeUnitId: string;
}

export interface CurriculumState {
  units: UnitPlan[];
  activeUnitId: string;
  past: CurriculumSnapshot[];
  future: CurriculumSnapshot[];
  syncStatus: "idle" | "syncing" | "synced";
  lastSyncedAt: string | null;
}

function loadInitialUnits(): UnitPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as UnitPlan[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default seed data if storage is unavailable or malformed
  }
  return SEED_UNITS;
}

function persistUnits(units: UnitPlan[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(units));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function pushHistory(state: CurriculumState): void {
  const snapshot: CurriculumSnapshot = {
    units: structuredClone(state.units),
    activeUnitId: state.activeUnitId,
  };
  state.past.push(snapshot);
  if (state.past.length > MAX_HISTORY) {
    state.past.shift();
  }
  state.future = [];
}

function touchUnit(unit: UnitPlan): void {
  unit.updatedAt = new Date().toISOString();
}

const initialUnits = loadInitialUnits();

const initialState: CurriculumState = {
  units: initialUnits,
  activeUnitId: initialUnits[0].id,
  past: [],
  future: [],
  syncStatus: "synced",
  lastSyncedAt: initialUnits[0].updatedAt,
};

const curriculumSlice = createSlice({
  name: "curriculum",
  initialState,
  reducers: {
    selectUnit(state, action: PayloadAction<string>) {
      if (state.units.some((u) => u.id === action.payload)) {
        state.activeUnitId = action.payload;
      }
    },
    createUnit(
      state,
      action: PayloadAction<{ title: string; subject: string; gradeLevel: string }>
    ) {
      pushHistory(state);
      const id = `unit-${Date.now()}`;
      const now = new Date().toISOString();
      const newUnit: UnitPlan = {
        id,
        title: action.payload.title.trim() || "Untitled Curriculum Unit",
        subject: action.payload.subject.trim() || "General Studies",
        gradeLevel: action.payload.gradeLevel.trim() || "Grade 6",
        essentialQuestion: "What core concept will students investigate in this unit?",
        learningObjective: "Students will synthesize evidence and communicate insights clearly.",
        estimatedPrepSavedMinutes: 45,
        updatedAt: now,
        standards: [
          {
            code: "CUSTOM-1.1",
            framework: "School Core",
            label: "Conceptual inquiry & real-world transfer",
            covered: false,
          },
        ],
        blocks: [
          {
            id: `blk-${Date.now()}`,
            title: "Opening Inquiry Spark",
            category: "Hook",
            bloomsLevel: "Understand",
            durationMinutes: 10,
            instructions: "Introduce an authentic scenario and gather student predictions.",
            teacherTip: "Capture misconceptions quickly before direct modeling.",
          },
        ],
        rubric: [
          {
            id: `rub-${Date.now()}`,
            criterion: "Conceptual Understanding",
            weightPercent: 100,
            emerging: "Recalls isolated facts with guidance.",
            developing: "Explains basic relationships using provided cues.",
            proficient: "Applies concepts accurately in familiar tasks.",
            exemplary: "Transfers concepts to novel real-world problems.",
          },
        ],
      };
      state.units.unshift(newUnit);
      state.activeUnitId = id;
      persistUnits(state.units);
    },
    updateUnitMeta(
      state,
      action: PayloadAction<{
        unitId: string;
        patch: Partial<
          Pick<
            UnitPlan,
            "title" | "subject" | "gradeLevel" | "essentialQuestion" | "learningObjective"
          >
        >;
      }>
    ) {
      const unit = state.units.find((u) => u.id === action.payload.unitId);
      if (!unit) return;
      pushHistory(state);
      Object.assign(unit, action.payload.patch);
      touchUnit(unit);
      persistUnits(state.units);
    },
    toggleStandardCovered(
      state,
      action: PayloadAction<{ unitId: string; code: string }>
    ) {
      const unit = state.units.find((u) => u.id === action.payload.unitId);
      const std = unit?.standards.find((s) => s.code === action.payload.code);
      if (!unit || !std) return;
      pushHistory(state);
      std.covered = !std.covered;
      touchUnit(unit);
      persistUnits(state.units);
    },
    addLessonBlock(
      state,
      action: PayloadAction<{ unitId: string; block: Omit<LessonBlock, "id"> }>
    ) {
      const unit = state.units.find((u) => u.id === action.payload.unitId);
      if (!unit) return;
      pushHistory(state);
      unit.blocks.push({
        ...action.payload.block,
        id: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      });
      if (action.payload.block.aiGenerated) {
        unit.estimatedPrepSavedMinutes += 20;
      }
      touchUnit(unit);
      persistUnits(state.units);
    },
    updateLessonBlock(
      state,
      action: PayloadAction<{
        unitId: string;
        blockId: string;
        patch: Partial<Omit<LessonBlock, "id">>;
      }>
    ) {
      const unit = state.units.find((u) => u.id === action.payload.unitId);
      const block = unit?.blocks.find((b) => b.id === action.payload.blockId);
      if (!unit || !block) return;
      pushHistory(state);
      Object.assign(block, action.payload.patch);
      touchUnit(unit);
      persistUnits(state.units);
    },
    moveLessonBlock(
      state,
      action: PayloadAction<{ unitId: string; blockId: string; direction: "up" | "down" }>
    ) {
      const unit = state.units.find((u) => u.id === action.payload.unitId);
      if (!unit) return;
      const idx = unit.blocks.findIndex((b) => b.id === action.payload.blockId);
      const targetIdx = action.payload.direction === "up" ? idx - 1 : idx + 1;
      if (idx < 0 || targetIdx < 0 || targetIdx >= unit.blocks.length) return;
      pushHistory(state);
      const [item] = unit.blocks.splice(idx, 1);
      unit.blocks.splice(targetIdx, 0, item);
      touchUnit(unit);
      persistUnits(state.units);
    },
    deleteLessonBlock(
      state,
      action: PayloadAction<{ unitId: string; blockId: string }>
    ) {
      const unit = state.units.find((u) => u.id === action.payload.unitId);
      if (!unit) return;
      pushHistory(state);
      unit.blocks = unit.blocks.filter((b) => b.id !== action.payload.blockId);
      touchUnit(unit);
      persistUnits(state.units);
    },
    addRubricCriterion(
      state,
      action: PayloadAction<{ unitId: string; criterion: Omit<RubricCriterion, "id"> }>
    ) {
      const unit = state.units.find((u) => u.id === action.payload.unitId);
      if (!unit) return;
      pushHistory(state);
      unit.rubric.push({
        ...action.payload.criterion,
        id: `rub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      });
      unit.estimatedPrepSavedMinutes += 15;
      touchUnit(unit);
      persistUnits(state.units);
    },
    updateRubricCell(
      state,
      action: PayloadAction<{
        unitId: string;
        criterionId: string;
        field: keyof Omit<RubricCriterion, "id">;
        value: string | number;
      }>
    ) {
      const unit = state.units.find((u) => u.id === action.payload.unitId);
      const item = unit?.rubric.find((r) => r.id === action.payload.criterionId);
      if (!unit || !item) return;
      pushHistory(state);
      if (action.payload.field === "weightPercent") {
        item.weightPercent = Number(action.payload.value) || 0;
      } else {
        item[action.payload.field] = String(action.payload.value);
      }
      touchUnit(unit);
      persistUnits(state.units);
    },
    undo(state) {
      const prev = state.past.pop();
      if (!prev) return;
      state.future.push({
        units: structuredClone(state.units),
        activeUnitId: state.activeUnitId,
      });
      state.units = prev.units;
      state.activeUnitId = prev.activeUnitId;
      persistUnits(state.units);
    },
    redo(state) {
      const next = state.future.pop();
      if (!next) return;
      state.past.push({
        units: structuredClone(state.units),
        activeUnitId: state.activeUnitId,
      });
      state.units = next.units;
      state.activeUnitId = next.activeUnitId;
      persistUnits(state.units);
    },
    setSyncStatus(
      state,
      action: PayloadAction<{ status: "idle" | "syncing" | "synced"; timestamp?: string }>
    ) {
      state.syncStatus = action.payload.status;
      if (action.payload.timestamp) {
        state.lastSyncedAt = action.payload.timestamp;
      }
    },
    resetDemoData(state) {
      pushHistory(state);
      state.units = structuredClone(SEED_UNITS);
      state.activeUnitId = SEED_UNITS[0].id;
      persistUnits(state.units);
    },
  },
});

export const {
  selectUnit,
  createUnit,
  updateUnitMeta,
  toggleStandardCovered,
  addLessonBlock,
  updateLessonBlock,
  moveLessonBlock,
  deleteLessonBlock,
  addRubricCriterion,
  updateRubricCell,
  undo,
  redo,
  setSyncStatus,
  resetDemoData,
} = curriculumSlice.actions;

export default curriculumSlice.reducer;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WorkspaceTab } from "../types/curriculum";

export interface UiState {
  activeTab: WorkspaceTab;
  theme: "light" | "dark";
  aiDrawerOpen: boolean;
  commandPaletteOpen: boolean;
  toastMessage: string | null;
}

function getInitialTheme(): "light" | "dark" {
  try {
    const saved = localStorage.getItem("lessoncraft_theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "light";
}

const initialState: UiState = {
  activeTab: "studio",
  theme: getInitialTheme(),
  aiDrawerOpen: true,
  commandPaletteOpen: false,
  toastMessage: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<WorkspaceTab>) {
      state.activeTab = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
      try {
        localStorage.setItem("lessoncraft_theme", state.theme);
      } catch {
        // Ignore storage errors
      }
    },
    toggleAiDrawer(state, action: PayloadAction<boolean | undefined>) {
      state.aiDrawerOpen =
        action.payload !== undefined ? action.payload : !state.aiDrawerOpen;
    },
    setCommandPaletteOpen(state, action: PayloadAction<boolean>) {
      state.commandPaletteOpen = action.payload;
    },
    showToast(state, action: PayloadAction<string>) {
      state.toastMessage = action.payload;
    },
    clearToast(state) {
      state.toastMessage = null;
    },
  },
});

export const {
  setActiveTab,
  toggleTheme,
  toggleAiDrawer,
  setCommandPaletteOpen,
  showToast,
  clearToast,
} = uiSlice.actions;

export default uiSlice.reducer;

export type BlockCategory =
  | "Hook"
  | "Inquiry"
  | "Guided Practice"
  | "Differentiation"
  | "Assessment";

export type BloomsLevel =
  | "Remember"
  | "Understand"
  | "Apply"
  | "Analyze"
  | "Evaluate"
  | "Create";

export interface LessonBlock {
  id: string;
  title: string;
  category: BlockCategory;
  bloomsLevel: BloomsLevel;
  durationMinutes: number;
  instructions: string;
  teacherTip: string;
  aiGenerated?: boolean;
}

export interface RubricCriterion {
  id: string;
  criterion: string;
  weightPercent: number;
  emerging: string;
  developing: string;
  proficient: string;
  exemplary: string;
}

export interface StandardTag {
  code: string;
  framework: string;
  label: string;
  covered: boolean;
}

export interface UnitPlan {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  essentialQuestion: string;
  learningObjective: string;
  estimatedPrepSavedMinutes: number;
  updatedAt: string;
  standards: StandardTag[];
  blocks: LessonBlock[];
  rubric: RubricCriterion[];
}

export type WorkspaceTab = "studio" | "rubric" | "insights" | "case-study";

export type AiPromptMode =
  | "lesson-block"
  | "differentiate"
  | "rubric-criterion"
  | "report-comment";

export interface AiProposal {
  id: string;
  mode: AiPromptMode;
  title: string;
  summary: string;
  blockDraft?: Omit<LessonBlock, "id">;
  rubricDraft?: Omit<RubricCriterion, "id">;
  commentDraft?: string;
}

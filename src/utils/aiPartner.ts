import { AiPromptMode, AiProposal, UnitPlan } from "../types/curriculum";

/**
 * Generates contextual curriculum drafts tailored to the active unit's
 * subject, grade level, and essential question. Runs deterministically
 * offline so reviewers and educators can test the full AI-partner UX
 * without external API keys.
 */
export function buildAiProposal(
  unit: UnitPlan,
  mode: AiPromptMode,
  focusPrompt: string
): AiProposal {
  const focus = focusPrompt.trim();
  const topic = focus || unit.title;
  const uid = `ai-${Date.now()}`;

  if (mode === "lesson-block") {
    return {
      id: uid,
      mode,
      title: `Interactive Synthesis: ${topic}`,
      summary: `Generated a 15-minute student-centered ${unit.subject} activity aligned to ${unit.gradeLevel} with EAL/accessibility scaffolding.`,
      blockDraft: {
        title: focus
          ? `Inquiry Lab: ${focus}`
          : `${unit.subject} Peer Concept Mapping`,
        category: "Inquiry",
        bloomsLevel: "Analyze",
        durationMinutes: 15,
        instructions: `In pairs, students connect evidence from "${unit.title}" to answer "${unit.essentialQuestion}". Prompt students to cite 2 concrete observations and annotate 1 open question.`,
        teacherTip:
          "Use a 2-minute gallery walk so quieter learners share thinking visually before whole-class debrief.",
        aiGenerated: true,
      },
    };
  }

  if (mode === "differentiate") {
    return {
      id: uid,
      mode,
      title: `Tiered Scaffolding Block (${unit.gradeLevel})`,
      summary: `Adds 3-tier differentiation (Visual Anchor, Guided Frame, Extension Challenge) for "${topic}".`,
      blockDraft: {
        title: `Differentiated Practice: ${focus || "Tiered Choice Board"}`,
        category: "Differentiation",
        bloomsLevel: "Apply",
        durationMinutes: 18,
        instructions: `Tier 1 (Support): Sentence frames + labeled visual anchor. Tier 2 (Core): Independent structured task aligned to "${unit.learningObjective}". Tier 3 (Stretch): Transfer challenge applying ${unit.subject} reasoning to a new constraint.`,
        teacherTip:
          "Let students self-select Tier 2 or Tier 3 after a 60-second readiness check to build learner agency.",
        aiGenerated: true,
      },
    };
  }

  if (mode === "rubric-criterion") {
    return {
      id: uid,
      mode,
      title: `Rubric Criterion: ${focus || "Evidence & Transfer"}`,
      summary: `Balanced 4-level rubric row (Emerging → Exemplary) mapped to "${unit.title}".`,
      rubricDraft: {
        criterion: focus || "Evidence-Based Communication",
        weightPercent: 25,
        emerging: `Describes "${topic}" ideas in isolation with minimal vocabulary.`,
        developing: `Connects basic ${unit.subject} observations with occasional prompting.`,
        proficient: `Communicates clear reasoning using accurate ${unit.gradeLevel} evidence.`,
        exemplary: `Synthesizes multi-source evidence and anticipates alternative interpretations.`,
      },
    };
  }

  return {
    id: uid,
    mode,
    title: "Progress Report Comment Draft",
    summary: `Warm, specific family-facing progress comment grounded in "${unit.title}".`,
    commentDraft: `During our "${unit.title}" unit (${unit.gradeLevel}), [Student Name] demonstrated growing curiosity around "${unit.essentialQuestion}". They contributed thoughtful observations during ${unit.subject} inquiry tasks${focus ? `—especially around ${focus}` : ""}. Next term, we will focus on strengthening explicit evidence citations when explaining solutions.`,
  };
}

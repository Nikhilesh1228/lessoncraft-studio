import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { Check, Copy, PlusCircle, Sparkles, X } from "lucide-react";
import { GENERATE_AI_DRAFT } from "../graphql/operations";
import { useAppDispatch, useAppSelector } from "../store";
import { addLessonBlock, addRubricCriterion } from "../store/curriculumSlice";
import { setActiveTab, showToast, toggleAiDrawer } from "../store/uiSlice";
import { AiPromptMode, AiProposal } from "../types/curriculum";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

const MODES: { id: AiPromptMode; label: string; placeholder: string }[] = [
  {
    id: "lesson-block",
    label: "Inquiry Activity",
    placeholder: "e.g., Hands-on data modeling with peer debate",
  },
  {
    id: "differentiate",
    label: "3-Tier Differentiation",
    placeholder: "e.g., Support EAL learners & stretch fast finishers",
  },
  {
    id: "rubric-criterion",
    label: "Rubric Row",
    placeholder: "e.g., Evidence-based scientific argumentation",
  },
  {
    id: "report-comment",
    label: "Family Progress Note",
    placeholder: "e.g., Strong lab curiosity, needs clearer citations",
  },
];

export const AIPartnerDrawer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { units, activeUnitId } = useAppSelector((s) => s.curriculum);
  const { aiDrawerOpen } = useAppSelector((s) => s.ui);
  const unit = units.find((u) => u.id === activeUnitId) ?? units[0];

  const [mode, setMode] = useState<AiPromptMode>("lesson-block");
  const [prompt, setPrompt] = useState("");
  const [proposal, setProposal] = useState<AiProposal | null>(null);
  const [copied, setCopied] = useState(false);

  const [generateDraft, { loading }] = useMutation(GENERATE_AI_DRAFT);

  if (!aiDrawerOpen) return null;

  const activeModeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await generateDraft({
      variables: { unitId: unit.id, mode, prompt },
    });
    const raw = res.data?.generateAiDraft?.payloadJson;
    if (raw) {
      setProposal(JSON.parse(raw) as AiProposal);
    }
  };

  const handleApply = () => {
    if (!proposal) return;
    if (proposal.blockDraft) {
      dispatch(addLessonBlock({ unitId: unit.id, block: proposal.blockDraft }));
      dispatch(setActiveTab("studio"));
      dispatch(showToast("Inserted AI block into Lesson Studio"));
    } else if (proposal.rubricDraft) {
      dispatch(
        addRubricCriterion({ unitId: unit.id, criterion: proposal.rubricDraft })
      );
      dispatch(setActiveTab("rubric"));
      dispatch(showToast("Added AI criterion to Rubric Matrix"));
    }
  };

  const handleCopyComment = async () => {
    if (!proposal?.commentDraft) return;
    try {
      await navigator.clipboard.writeText(proposal.commentDraft);
      setCopied(true);
      dispatch(showToast("Copied family progress comment"));
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      dispatch(showToast("Copy from the text preview below"));
    }
  };

  return (
    <aside className="ai-drawer no-print" aria-label="AI Curriculum Partner">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Sparkles size={17} style={{ color: "var(--accent-primary)" }} />
          <h2 style={{ fontSize: "1rem" }}>AI Co-Teacher</h2>
          <Badge tone="indigo">GraphQL</Badge>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => dispatch(toggleAiDrawer(false))}
          aria-label="Close AI Partner drawer"
        >
          <X size={16} />
        </Button>
      </div>

      <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
        Grounded in <strong>{unit.title}</strong> ({unit.gradeLevel}). Review every
        draft before inserting into your plan.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            style={{
              padding: "7px 9px",
              borderRadius: "var(--radius-sm)",
              border:
                mode === m.id
                  ? "1px solid var(--accent-primary)"
                  : "1px solid var(--border-subtle)",
              background:
                mode === m.id ? "var(--accent-primary-soft)" : "var(--bg-surface)",
              color:
                mode === m.id ? "var(--accent-primary)" : "var(--text-secondary)",
              fontSize: "0.78rem",
              fontWeight: 600,
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleGenerate} style={{ display: "grid", gap: 8 }}>
        <label
          htmlFor="ai-focus-input"
          style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)" }}
        >
          Classroom Focus (optional)
        </label>
        <textarea
          id="ai-focus-input"
          className="textarea"
          style={{ minHeight: 68 }}
          placeholder={activeModeMeta.placeholder}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <Button type="submit" variant="primary" disabled={loading}>
          <Sparkles size={14} />
          <span>{loading ? "Drafting via Apollo…" : "Draft Suggestion"}</span>
        </Button>
      </form>

      {proposal && (
        <div
          className="card"
          style={{
            padding: 14,
            background: "var(--bg-subtle)",
            display: "grid",
            gap: 10,
          }}
        >
          <div>
            <Badge tone="teal">Human-in-the-Loop Preview</Badge>
            <h3 style={{ fontSize: "0.95rem", marginTop: 6 }}>{proposal.title}</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: 4 }}>
              {proposal.summary}
            </p>
          </div>

          {proposal.blockDraft && (
            <div style={{ fontSize: "0.8rem", display: "grid", gap: 6 }}>
              <div>
                <strong>{proposal.blockDraft.durationMinutes} min</strong> ·{" "}
                {proposal.blockDraft.category} · Bloom's:{" "}
                {proposal.blockDraft.bloomsLevel}
              </div>
              <p>{proposal.blockDraft.instructions}</p>
              <Button size="sm" variant="primary" onClick={handleApply}>
                <PlusCircle size={14} />
                <span>Insert into Lesson Studio</span>
              </Button>
            </div>
          )}

          {proposal.rubricDraft && (
            <div style={{ fontSize: "0.8rem", display: "grid", gap: 6 }}>
              <div>
                <strong>Criterion:</strong> {proposal.rubricDraft.criterion} (
                {proposal.rubricDraft.weightPercent}%)
              </div>
              <p>
                <strong>Proficient:</strong> {proposal.rubricDraft.proficient}
              </p>
              <Button size="sm" variant="primary" onClick={handleApply}>
                <PlusCircle size={14} />
                <span>Add to Rubric Matrix</span>
              </Button>
            </div>
          )}

          {proposal.commentDraft && (
            <div style={{ display: "grid", gap: 8 }}>
              <textarea
                readOnly
                className="textarea"
                style={{ minHeight: 110, fontSize: "0.81rem" }}
                value={proposal.commentDraft}
                aria-label="Generated family progress comment"
              />
              <Button size="sm" variant="secondary" onClick={handleCopyComment}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied!" : "Copy Comment"}</span>
              </Button>
            </div>
          )}
        </div>
      )}
    </aside>
  );
};

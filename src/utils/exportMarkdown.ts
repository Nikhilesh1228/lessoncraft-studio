import { UnitPlan } from "../types/curriculum";

export function unitToMarkdown(unit: UnitPlan): string {
  const totalMinutes = unit.blocks.reduce((sum, b) => sum + b.durationMinutes, 0);
  const coveredCount = unit.standards.filter((s) => s.covered).length;

  const lines: string[] = [
    `# ${unit.title}`,
    `**Subject:** ${unit.subject} | **Grade:** ${unit.gradeLevel} | **Total Duration:** ${totalMinutes} min | **Standards Covered:** ${coveredCount}/${unit.standards.length}`,
    "",
    `## Essential Question`,
    `> ${unit.essentialQuestion}`,
    "",
    `## Learning Objective`,
    unit.learningObjective,
    "",
    `## Lesson Sequence`,
    ...unit.blocks.flatMap((block, idx) => [
      `### ${idx + 1}. ${block.title} (${block.durationMinutes} min · ${block.category} · Bloom's: ${block.bloomsLevel})`,
      block.instructions,
      block.teacherTip ? `- **Teacher Tip:** ${block.teacherTip}` : "",
      "",
    ]),
    `## Assessment Rubric`,
    `| Criterion | Weight | Emerging | Developing | Proficient | Exemplary |`,
    `| --- | --- | --- | --- | --- | --- |`,
    ...unit.rubric.map(
      (r) =>
        `| ${r.criterion} | ${r.weightPercent}% | ${r.emerging} | ${r.developing} | ${r.proficient} | ${r.exemplary} |`
    ),
  ];

  return lines.join("\n");
}

export function downloadUnitMarkdown(unit: UnitPlan): void {
  const content = unitToMarkdown(unit);
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const slug = unit.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  anchor.href = url;
  anchor.download = `${slug || "lesson-plan"}.md`;
  anchor.click();
  URL.revokeObjectURL(url);
}

import { UnitPlan } from "../types/curriculum";

export const SEED_UNITS: UnitPlan[] = [
  {
    id: "unit-ecosystems-g7",
    title: "Urban Ecosystems & Biodiversity Lab",
    subject: "Integrated Science",
    gradeLevel: "Grade 7",
    essentialQuestion:
      "How do human infrastructure choices reshape local food webs and biodiversity resilience?",
    learningObjective:
      "Students analyze schoolyard micro-habitats, model energy flow, and propose one evidence-backed biodiversity intervention.",
    estimatedPrepSavedMinutes: 75,
    updatedAt: "2026-12-02T09:15:00Z",
    standards: [
      {
        code: "NGSS MS-LS2-1",
        framework: "NGSS",
        label: "Resource availability & organism populations",
        covered: true,
      },
      {
        code: "NGSS MS-LS2-4",
        framework: "NGSS",
        label: "Ecosystem changes affect populations",
        covered: true,
      },
      {
        code: "IB MYP Criterion D",
        framework: "IB MYP",
        label: "Reflecting on the impacts of science",
        covered: false,
      },
    ],
    blocks: [
      {
        id: "blk-eco-1",
        title: "Notice & Wonder: Concrete vs. Canopy",
        category: "Hook",
        bloomsLevel: "Understand",
        durationMinutes: 8,
        instructions:
          "Project two thermal photos of a paved courtyard and a shaded school garden. Students record 2 observations and 1 causal hypothesis on sticky notes.",
        teacherTip:
          "Pair EAL learners with visual word banks (albedo, transpiration, microclimate).",
      },
      {
        id: "blk-eco-2",
        title: "Quadrant Transect Field Sampling",
        category: "Inquiry",
        bloomsLevel: "Analyze",
        durationMinutes: 22,
        instructions:
          "In triads, students sample two 1m x 1m zones (lawn edge vs. walkway border), tallying insect/plant morphospecies and soil moisture.",
        teacherTip:
          "Assign clear rotating roles: Observer, Data Recorder, Conservation Steward.",
      },
      {
        id: "blk-eco-3",
        title: "Two-Minute Exit Claim-Evidence-Reasoning",
        category: "Assessment",
        bloomsLevel: "Evaluate",
        durationMinutes: 10,
        instructions:
          "Each student submits a 3-sentence CER explaining which campus zone sustains higher trophic diversity and why.",
        teacherTip:
          "Use quick rubric tags to group tomorrow's 10-minute reteach station.",
      },
    ],
    rubric: [
      {
        id: "rub-eco-1",
        criterion: "Field Data Accuracy & Sampling",
        weightPercent: 35,
        emerging: "Records incomplete counts with missing zone labels.",
        developing: "Collects counts for both zones with minor unit omissions.",
        proficient: "Accurately logs species counts, conditions, and clear zone comparisons.",
        exemplary: "Triangulates measurements with anomalies noted and visual sketches.",
      },
      {
        id: "rub-eco-2",
        criterion: "Scientific Reasoning (CER)",
        weightPercent: 40,
        emerging: "States a claim without referencing collected evidence.",
        developing: "Links a claim to one data point without ecological reasoning.",
        proficient: "Connects quantitative evidence to energy flow or habitat concepts.",
        exemplary: "Synthesizes evidence, ecological principles, and counter-variables.",
      },
      {
        id: "rub-eco-3",
        criterion: "Actionable Design Proposal",
        weightPercent: 25,
        emerging: "Suggests a broad idea without site constraints.",
        developing: "Proposes a feasible change but omits success metrics.",
        proficient: "Designs a realistic schoolyard intervention with measurable outcomes.",
        exemplary: "Balances ecological gain, maintenance cost, and student stewardship.",
      },
    ],
  },
  {
    id: "unit-fractions-g5",
    title: "Visual Fractions & Fair-Share Bakery",
    subject: "Mathematics",
    gradeLevel: "Grade 5",
    essentialQuestion:
      "Why can different-looking fractions represent the exact same quantity in real-world sharing?",
    learningObjective:
      "Students model equivalent fractions using area bars and solve multi-step recipe scaling problems.",
    estimatedPrepSavedMinutes: 60,
    updatedAt: "2026-12-01T16:40:00Z",
    standards: [
      {
        code: "CCSS 5.NF.A.1",
        framework: "Common Core",
        label: "Add and subtract fractions with unlike denominators",
        covered: true,
      },
      {
        code: "CCSS 5.NF.B.4",
        framework: "Common Core",
        label: "Apply fraction multiplication to area models",
        covered: false,
      },
    ],
    blocks: [
      {
        id: "blk-math-1",
        title: "Bakery Tray Estimation Warm-Up",
        category: "Hook",
        bloomsLevel: "Remember",
        durationMinutes: 7,
        instructions:
          "Show a half-cut focaccia tray next to a 3/6 tray. Ask students to vote with thumbs whether both customers received fair shares.",
        teacherTip:
          "Delay revealing the numeric label until students justify visually.",
      },
      {
        id: "blk-math-2",
        title: "Fraction Strip Equivalence Stations",
        category: "Guided Practice",
        bloomsLevel: "Apply",
        durationMinutes: 20,
        instructions:
          "Students fold paper strips into halves, fourths, and eighths to discover three equivalent pairs and record pattern rules.",
        teacherTip:
          "Provide pre-scored color-coded strips for learners needing fine-motor support.",
      },
    ],
    rubric: [
      {
        id: "rub-math-1",
        criterion: "Visual Modeling & Equivalence",
        weightPercent: 50,
        emerging: "Partitions shapes into unequal sections.",
        developing: "Draws equal parts but struggles to align equivalent models.",
        proficient: "Accurately models equivalent fractions with aligned area bars.",
        exemplary: "Explains multiplicative scaling across multiple representations.",
      },
      {
        id: "rub-math-2",
        criterion: "Problem Solving & Justification",
        weightPercent: 50,
        emerging: "Guesses final quantities without steps shown.",
        developing: "Shows partial calculation with an arithmetic slip.",
        proficient: "Solves recipe scaling accurately with clear step annotations.",
        exemplary: "Verifies reasonableness via estimation and alternate strategy.",
      },
    ],
  },
];

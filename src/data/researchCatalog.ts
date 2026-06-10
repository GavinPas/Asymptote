import type { MinorResearchDefinition } from "../types";

const icon = (name: string) => `./assets/icons/${name}.png`;

export const RESEARCH_CATALOG: MinorResearchDefinition[] = [
  { id: "clean-chalk", name: "Clean Chalk", description: "Sharper notation makes every derivation slightly stronger.", cost: 75, effect: "click", multiplier: 1.08, requirement: { type: "lifetimeInsight", target: 50 }, icon: icon("research") },
  { id: "margin-notes", name: "Margin Notes", description: "Useful observations accumulate between the lines.", cost: 120, effect: "passive", multiplier: 1.07, requirement: { type: "lifetimeInsight", target: 100 }, icon: icon("citations") },
  { id: "symbol-index", name: "Symbol Index", description: "Never waste time wondering what a symbol meant.", cost: 260, effect: "click", multiplier: 1.09, requirement: { type: "node", id: "algebra" }, icon: icon("algebra") },
  { id: "office-blackboard", name: "Office Blackboard", description: "Leave promising ideas running overnight.", cost: 440, effect: "passive", multiplier: 1.09, requirement: { type: "node", id: "precalculus" }, icon: icon("research") },
  { id: "graph-paper", name: "Precision Graph Paper", description: "Every structure yields a little more Complexity.", cost: 700, effect: "complexity", multiplier: 1.12, requirement: { type: "node", id: "trigonometry" }, icon: icon("stats") },
  { id: "mental-arithmetic", name: "Mental Arithmetic", description: "Faster scratch work boosts manual Insight.", cost: 950, effect: "click", multiplier: 1.1, requirement: { type: "upgradeLevel", id: "algebra", target: 3 }, icon: icon("insight") },
  { id: "lecture-recordings", name: "Lecture Recordings", description: "Replay the best arguments indefinitely.", cost: 1500, effect: "passive", multiplier: 1.1, requirement: { type: "lifetimeInsight", target: 1000 }, icon: icon("professor") },
  { id: "proof-template", name: "Proof Template", description: "A familiar structure makes all work more efficient.", cost: 2400, effect: "global", multiplier: 1.06, requirement: { type: "node", id: "calculus1" }, icon: icon("prestige") },
  { id: "mechanical-pencil", name: "Mechanical Pencil", description: "Never stop to sharpen again.", cost: 3800, effect: "click", multiplier: 1.12, requirement: { type: "upgradeLevel", id: "algebra", target: 6 }, icon: icon("algebra") },
  { id: "coffee-machine", name: "Department Coffee", description: "The passive research engine now runs later.", cost: 5200, effect: "passive", multiplier: 1.12, requirement: { type: "node", id: "calculus2" }, icon: icon("research") },
  { id: "matrix-stencils", name: "Matrix Stencils", description: "Reusable matrices accelerate structured research.", cost: 8000, effect: "passive", multiplier: 1.13, requirement: { type: "node", id: "linearAlgebra" }, icon: icon("tech-tree") },
  { id: "weighted-coin", name: "Weighted Coin", description: "A little bias improves every expected outcome.", cost: 12000, effect: "global", multiplier: 1.07, requirement: { type: "node", id: "probability" }, icon: icon("probability") },
  { id: "seminar-series", name: "Weekly Seminar", description: "Fresh questions improve the entire department.", cost: 18000, effect: "global", multiplier: 1.08, requirement: { type: "personnel", id: "researchAssistants", target: 5 }, icon: icon("professor") },
  { id: "phase-portrait", name: "Phase Portraits", description: "Visible dynamics produce denser structures.", cost: 30000, effect: "complexity", multiplier: 1.2, requirement: { type: "node", id: "differentialEquations" }, icon: icon("calculus") },
  { id: "epsilon-ledger", name: "Epsilon Ledger", description: "Track every tiny advantage with absolute rigor.", cost: 50000, effect: "global", multiplier: 1.09, requirement: { type: "node", id: "realAnalysis" }, icon: icon("library") },
  { id: "symmetry-table", name: "Symmetry Table", description: "Known actions make repeated work effortless.", cost: 75000, effect: "click", multiplier: 1.18, requirement: { type: "node", id: "abstractAlgebra" }, icon: icon("algebra") },
  { id: "peer-workshop", name: "Peer Workshop", description: "Every draft returns stronger than before.", cost: 110000, effect: "passive", multiplier: 1.18, requirement: { type: "personnel", id: "graduateStudents", target: 5 }, icon: icon("citations") },
  { id: "statistical-software", name: "Statistical Software", description: "Automated inference improves all output.", cost: 160000, effect: "global", multiplier: 1.1, requirement: { type: "node", id: "statistics" }, icon: icon("stats") },
  { id: "rubber-sheet", name: "Rubber Sheet Model", description: "Structures deform without losing their value.", cost: 240000, effect: "complexity", multiplier: 1.28, requirement: { type: "node", id: "topology" }, icon: icon("topology") },
  { id: "contour-atlas", name: "Contour Atlas", description: "Every singularity becomes easier to harvest.", cost: 350000, effect: "global", multiplier: 1.11, requirement: { type: "node", id: "complexAnalysis" }, icon: icon("complexity") },
  { id: "compute-cluster", name: "Compute Cluster", description: "Approximate a million answers before lunch.", cost: 550000, effect: "passive", multiplier: 1.24, requirement: { type: "node", id: "numericalMethods" }, icon: icon("institute") },
  { id: "gradient-compass", name: "Gradient Compass", description: "Always point toward the next useful result.", cost: 800000, effect: "click", multiplier: 1.25, requirement: { type: "node", id: "optimization" }, icon: icon("calculus") },
  { id: "postdoc-network", name: "Postdoc Network", description: "Specialists share methods across every program.", cost: 1200000, effect: "global", multiplier: 1.13, requirement: { type: "personnel", id: "postdocs", target: 5 }, icon: icon("professor") },
  { id: "journal-subscription", name: "Journal Subscription", description: "Yesterday's breakthroughs become today's baseline.", cost: 1800000, effect: "passive", multiplier: 1.28, requirement: { type: "papers", target: 1 }, icon: icon("library") },
  { id: "banach-workbench", name: "Banach Workbench", description: "Infinite-dimensional tools create immense leverage.", cost: 3000000, effect: "global", multiplier: 1.15, requirement: { type: "node", id: "functionalAnalysis" }, icon: icon("tech-tree") },
  { id: "scheme-projector", name: "Scheme Projector", description: "Arithmetic shapes reveal hidden Complexity.", cost: 5000000, effect: "complexity", multiplier: 1.4, requirement: { type: "node", id: "algebraicGeometry" }, icon: icon("topology") },
  { id: "monte-carlo-lab", name: "Monte Carlo Lab", description: "Enough random trials begin to look like certainty.", cost: 8000000, effect: "passive", multiplier: 1.35, requirement: { type: "node", id: "stochasticProcesses" }, icon: icon("probability") },
  { id: "strange-attractor", name: "Strange Attractor", description: "Chaotic motion pulls all output upward.", cost: 12000000, effect: "global", multiplier: 1.18, requirement: { type: "node", id: "chaosTheory" }, icon: icon("complexity") },
  { id: "faculty-retreat", name: "Faculty Retreat", description: "A rare moment of coordination transforms production.", cost: 20000000, effect: "global", multiplier: 1.2, requirement: { type: "personnel", id: "professors", target: 5 }, icon: icon("institute") },
  { id: "open-problem-board", name: "Open Problem Board", description: "Every unanswered question becomes an invitation.", cost: 35000000, effect: "click", multiplier: 1.35, requirement: { type: "lifetimeInsight", target: 1e8 }, icon: icon("millennium") },
  { id: "automated-lemma", name: "Automated Lemma Search", description: "The institute proves small results on its own.", cost: 60000000, effect: "passive", multiplier: 1.45, requirement: { type: "personnel", id: "researchInstitutes", target: 1 }, icon: icon("institute") },
  { id: "grand-colloquium", name: "Grand Colloquium", description: "The entire mathematical world pays attention.", cost: 100000000, effect: "global", multiplier: 1.25, requirement: { type: "papers", target: 3 }, icon: icon("legacy") },
];

export const RESEARCH_BY_ID = Object.fromEntries(
  RESEARCH_CATALOG.map((research) => [research.id, research]),
) as Record<string, MinorResearchDefinition>;

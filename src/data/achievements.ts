import type { AchievementDefinition, AchievementCondition } from "../types";

const makeSeries = (
  prefix: string,
  names: string[],
  category: AchievementDefinition["category"],
  type: AchievementCondition["type"],
  targets: number[],
  bonus: number,
): AchievementDefinition[] =>
  targets.map((target, index) => ({
    id: `${prefix}-${index + 1}`,
    name: names[index % names.length],
    description: `Reach ${target.toLocaleString()} ${type.replace(/([A-Z])/g, " $1").toLowerCase()}.`,
    category,
    bonus: bonus + Math.floor(index / 5) * 0.001,
    condition: { type, target } as AchievementCondition,
  }));

const powers = (base: number, count: number, exponentStep = 1) =>
  Array.from({ length: count }, (_, index) => base ** ((index + 1) * exponentStep));

export const ACHIEVEMENTS: AchievementDefinition[] = [
  ...makeSeries("insight", ["First Thought", "Working Lemma", "Deep Result", "Research Momentum", "Boundless Insight"], "resources", "lifetimeInsight", powers(10, 25), 0.002),
  ...makeSeries("complexity", ["New Structure", "Dense Notation", "Higher Order", "Elegant Machinery", "Infinite Structure"], "resources", "complexity", powers(10, 20), 0.002),
  ...makeSeries("clicks", ["Chalk Mark", "Full Blackboard", "Writer's Cramp", "Manual Proof", "By Hand"], "resources", "clicks", [10, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000], 0.002),
  ...makeSeries("nodes", ["Curriculum Begins", "Interdisciplinary", "Comprehensive Exam", "Polymath", "Complete Curriculum"], "technology", "nodes", Array.from({ length: 19 }, (_, index) => index + 1), 0.003),
  ...makeSeries("papers", ["Preprint", "Peer Reviewed", "Well Cited", "Tenured Output", "Publish or Flourish"], "prestige", "papers", Array.from({ length: 15 }, (_, index) => index + 1), 0.004),
  ...makeSeries("legacy", ["New Department", "Endowed Program", "Academic Dynasty", "World Authority", "Permanent School"], "prestige", "legacy", Array.from({ length: 10 }, (_, index) => index + 1), 0.006),
  ...makeSeries("personnel", ["Office Hours", "Research Group", "Department", "Faculty Senate", "Global Collaboration"], "technology", "personnel", [1, 5, 10, 25, 50, 100, 200, 350, 500, 750], 0.003),
  ...makeSeries("equations", ["Collected Function", "Equation Shelf", "Living Library", "Archivist", "Universal Language"], "technology", "equations", Array.from({ length: 10 }, (_, index) => index + 1), 0.004),
  ...makeSeries("challenges", ["Constrained Proof", "Adverse Conditions", "Pure Resolve"], "challenge", "challenges", [1, 2, 3], 0.015),
  ...makeSeries("millennium", ["Prize Problem", "Historic Proof", "Front Page", "Century Defining", "Solved Forever"], "challenge", "millennium", Array.from({ length: 7 }, (_, index) => index + 1), 0.02),
  ...([
    { id: "hidden-1", name: "Touch Grassmannian", description: "Reach 100 total personnel.", condition: { type: "personnel", target: 100 } },
    { id: "hidden-2", name: "No Margin Too Small", description: "Publish five papers.", condition: { type: "papers", target: 5 } },
    { id: "hidden-3", name: "The Answer Is Not 42", description: "Unlock ten tech nodes.", condition: { type: "nodes", target: 10 } },
    { id: "hidden-4", name: "Citation Needed", description: "Earn one Academic Legacy.", condition: { type: "legacy", target: 1 } },
    { id: "hidden-5", name: "All Models Are Wrong", description: "Discover eight equations.", condition: { type: "equations", target: 8 } },
    { id: "hidden-6", name: "Q.E.D.", description: "Solve every Millennium Problem.", condition: { type: "millennium", target: 7 } },
  ] satisfies Array<{
    id: string;
    name: string;
    description: string;
    condition: AchievementCondition;
  }>).map((achievement) => ({
    ...achievement,
    category: "hidden" as const,
    hidden: true,
    bonus: 0.025,
  })),
];

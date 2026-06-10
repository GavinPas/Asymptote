import type { TechNodeDefinition, TechNodeId } from "../types";

export const TECH_TREE: TechNodeDefinition[] = [
  { id: "algebra", name: "Algebra", tier: 1, cost: 20, description: "The language of symbolic production.", unlock: "Unlocks Simplify Terms", prerequisites: [], complexityPerSecond: 0.2 },
  { id: "trigonometry", name: "Trigonometry", tier: 1, cost: 35, description: "Measure the rhythm of recurring ideas.", unlock: "+10% click power", prerequisites: [], complexityPerSecond: 0.3 },
  { id: "precalculus", name: "Precalculus", tier: 1, cost: 60, description: "Prepare functions for serious growth.", unlock: "+10% passive income", prerequisites: ["algebra"], complexityPerSecond: 0.5 },
  { id: "calculus1", name: "Calculus I", tier: 2, cost: 300, description: "Rates of change become rates of gain.", unlock: "Unlocks Derivative Engine and curved graphs", prerequisites: ["precalculus"], complexityPerSecond: 2 },
  { id: "calculus2", name: "Calculus II", tier: 2, cost: 700, description: "Accumulate small advantages indefinitely.", unlock: "+15% passive income", prerequisites: ["calculus1"], complexityPerSecond: 3 },
  { id: "linearAlgebra", name: "Linear Algebra", tier: 2, cost: 900, description: "Find the basis of efficient research.", unlock: "Unlocks Eigenvalue Factory", prerequisites: ["algebra"], complexityPerSecond: 4 },
  { id: "probability", name: "Probability", tier: 2, cost: 1100, description: "Make uncertainty work in your favor.", unlock: "Unlocks Expected Value Amplifier", prerequisites: ["trigonometry"], complexityPerSecond: 5 },
  { id: "differentialEquations", name: "Differential Equations", tier: 3, cost: 6000, description: "Model dynamic systems and their rewards.", unlock: "Unlocks Stability Solver and oscillating graphs", prerequisites: ["calculus2", "linearAlgebra"], complexityPerSecond: 20 },
  { id: "realAnalysis", name: "Real Analysis", tier: 3, cost: 9000, description: "Prove that your gains truly converge.", unlock: "Unlocks Epsilon-Delta Refinement", prerequisites: ["calculus2"], complexityPerSecond: 28 },
  { id: "abstractAlgebra", name: "Abstract Algebra", tier: 3, cost: 12000, description: "Generalize structure into universal leverage.", unlock: "Unlocks Group Action Engine", prerequisites: ["linearAlgebra"], complexityPerSecond: 36 },
  { id: "statistics", name: "Statistics", tier: 3, cost: 10000, description: "Infer more Insight from every observation.", unlock: "+20% probability bonuses", prerequisites: ["probability"], complexityPerSecond: 32 },
  { id: "topology", name: "Topology", tier: 4, cost: 80000, description: "Preserve value through radical transformation.", unlock: "Unlocks Continuous Mapping", prerequisites: ["realAnalysis", "abstractAlgebra"], complexityPerSecond: 160 },
  { id: "complexAnalysis", name: "Complex Analysis", tier: 4, cost: 130000, description: "Extend production into another dimension.", unlock: "Unlocks Residue Multiplier and complex graphs", prerequisites: ["differentialEquations", "realAnalysis"], complexityPerSecond: 240 },
  { id: "numericalMethods", name: "Numerical Methods", tier: 4, cost: 95000, description: "Approximate answers at industrial scale.", unlock: "+25% passive income", prerequisites: ["differentialEquations"], complexityPerSecond: 190 },
  { id: "optimization", name: "Optimization", tier: 4, cost: 115000, description: "Always choose the steepest ascent.", unlock: "+25% click power", prerequisites: ["statistics", "linearAlgebra"], complexityPerSecond: 220 },
  { id: "functionalAnalysis", name: "Functional Analysis", tier: 5, cost: 950000, description: "Research across infinite-dimensional spaces.", unlock: "+35% all income", prerequisites: ["topology", "complexAnalysis"], complexityPerSecond: 1200 },
  { id: "algebraicGeometry", name: "Algebraic Geometry", tier: 5, cost: 1200000, description: "Reveal arithmetic hidden inside shape.", unlock: "Unlocks Prime Generator", prerequisites: ["topology", "abstractAlgebra"], complexityPerSecond: 1600 },
  { id: "stochasticProcesses", name: "Stochastic Processes", tier: 5, cost: 1000000, description: "Let randomness compound over time.", unlock: "Double probability bonus value", prerequisites: ["statistics", "differentialEquations"], complexityPerSecond: 1400 },
  { id: "chaosTheory", name: "Chaos Theory", tier: 5, cost: 1500000, description: "Turn sensitive dependence into explosive growth.", unlock: "+50% all income and graph complexity", prerequisites: ["complexAnalysis", "optimization"], complexityPerSecond: 2000 },
];

export const TECH_BY_ID = Object.fromEntries(
  TECH_TREE.map((node) => [node.id, node]),
) as Record<TechNodeId, TechNodeDefinition>;

export const TECH_TIERS = [1, 2, 3, 4, 5];

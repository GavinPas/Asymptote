export type TabId =
  | "upgrades"
  | "tech"
  | "rebirth"
  | "library"
  | "endgame"
  | "stats";

export type UpgradeId =
  | "algebra"
  | "calculus"
  | "linearAlgebra"
  | "differentialEquations"
  | "probability"
  | "realAnalysis"
  | "abstractAlgebra"
  | "topology"
  | "complexAnalysis"
  | "numberTheory";

export type TechNodeId =
  | "algebra"
  | "trigonometry"
  | "precalculus"
  | "calculus1"
  | "calculus2"
  | "linearAlgebra"
  | "probability"
  | "differentialEquations"
  | "realAnalysis"
  | "abstractAlgebra"
  | "statistics"
  | "topology"
  | "complexAnalysis"
  | "numericalMethods"
  | "optimization"
  | "functionalAnalysis"
  | "algebraicGeometry"
  | "stochasticProcesses"
  | "chaosTheory";

export type GraphStage = "linear" | "polynomial" | "sine" | "complex";

export type MinorResearchEffect = "click" | "passive" | "global" | "complexity";

export type MinorResearchRequirement =
  | { type: "lifetimeInsight"; target: number }
  | { type: "node"; id: TechNodeId }
  | { type: "upgradeLevel"; id: UpgradeId; target: number }
  | { type: "personnel"; id: PersonnelId; target: number }
  | { type: "papers"; target: number };

export type PersonnelId =
  | "researchAssistants"
  | "graduateStudents"
  | "postdocs"
  | "professors"
  | "researchInstitutes";

export type LegacyUpgradeId =
  | "endowedChair"
  | "openAccess"
  | "grandLibrary"
  | "peerReview"
  | "infiniteCampus";

export type AchievementCategory =
  | "resources"
  | "technology"
  | "prestige"
  | "hidden"
  | "challenge";

export type AchievementCondition =
  | { type: "lifetimeInsight"; target: number }
  | { type: "complexity"; target: number }
  | { type: "nodes"; target: number }
  | { type: "papers"; target: number }
  | { type: "legacy"; target: number }
  | { type: "clicks"; target: number }
  | { type: "personnel"; target: number }
  | { type: "equations"; target: number }
  | { type: "challenges"; target: number }
  | { type: "millennium"; target: number };

export interface UpgradeDefinition {
  id: UpgradeId;
  field: string;
  name: string;
  description: string;
  effectLabel: string;
  baseCost: number;
  costScale: number;
  unlockNode: TechNodeId;
  accent: string;
  icon: string;
}

export interface TechNodeDefinition {
  id: TechNodeId;
  name: string;
  tier: number;
  cost: number;
  description: string;
  unlock: string;
  prerequisites: TechNodeId[];
  complexityPerSecond: number;
}

export interface GameState {
  insight: number;
  complexity: number;
  lifetimeInsight: number;
  lifetimeComplexity: number;
  citations: number;
  academicLegacy: number;
  upgradeLevels: Record<UpgradeId, number>;
  purchasedMinorResearch: string[];
  personnelLevels: Record<PersonnelId, number>;
  legacyUpgradeLevels: Record<LegacyUpgradeId, number>;
  unlockedNodes: TechNodeId[];
  discoveredEquations: string[];
  unlockedAchievements: string[];
  millenniumProgress: Record<string, number>;
  completedMillenniumProblems: string[];
  activeChallenge: string | null;
  completedChallenges: string[];
  automationEnabled: boolean;
  totalClicks: number;
  timePlayed: number;
  paperCount: number;
  fieldCount: number;
  highestIps: number;
  primeTimer: number;
  automationTimer: number;
  lastSavedAt: number;
}

export interface DerivedStats {
  clickPower: number;
  insightPerSecond: number;
  globalMultiplier: number;
  complexityPerSecond: number;
  complexityMultiplier: number;
  upgradeCostMultiplier: number;
  probabilityChance: number;
  probabilityBonus: number;
  primePeriod: number;
  primeBonus: number;
  rebirthGainMultiplier: number;
  graphStage: GraphStage;
  graphComplexity: number;
}

export interface PersonnelDefinition {
  id: PersonnelId;
  name: string;
  singular: string;
  description: string;
  baseCost: number;
  costScale: number;
  baseProduction: number;
  unlockNode?: TechNodeId;
}

export interface LegacyUpgradeDefinition {
  id: LegacyUpgradeId;
  name: string;
  description: string;
  baseCost: number;
  maxLevel: number;
}

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  bonus: number;
  hidden?: boolean;
  condition: AchievementCondition;
}

export interface EquationDefinition {
  id: string;
  name: string;
  formula: string;
  description: string;
  rarity: "Common" | "Uncommon" | "Rare" | "Legendary";
  insightRequired: number;
  nodeRequired?: TechNodeId;
  papersRequired?: number;
  fieldsRequired?: number;
}

export interface MillenniumProblemDefinition {
  id: string;
  name: string;
  description: string;
  insightRequired: number;
  complexityRequired: number;
  reward: string;
}

export interface ChallengeDefinition {
  id: string;
  name: string;
  description: string;
  restriction: string;
  targetInsight: number;
  incomeMultiplier: number;
  rewardEquationId: string;
}

export interface MinorResearchDefinition {
  id: string;
  name: string;
  description: string;
  cost: number;
  effect: MinorResearchEffect;
  multiplier: number;
  requirement: MinorResearchRequirement;
  icon: string;
}

import { ACHIEVEMENTS } from "../data/achievements";
import { CHALLENGE_BY_ID } from "../data/challenges";
import { LEGACY_BY_ID } from "../data/legacy";
import { PERSONNEL, PERSONNEL_BY_ID } from "../data/personnel";
import { RESEARCH_BY_ID } from "../data/researchCatalog";
import { TECH_BY_ID } from "../data/techTree";
import { UPGRADE_BY_ID } from "../data/upgrades";
import type {
  AchievementCondition,
  DerivedStats,
  GameState,
  GraphStage,
  LegacyUpgradeId,
  PersonnelId,
  TechNodeId,
  UpgradeId,
} from "../types";

const hasNode = (state: GameState, id: TechNodeId) =>
  state.unlockedNodes.includes(id);

export function createInitialUpgradeLevels(): Record<UpgradeId, number> {
  return {
    algebra: 0,
    calculus: 0,
    linearAlgebra: 0,
    differentialEquations: 0,
    probability: 0,
    realAnalysis: 0,
    abstractAlgebra: 0,
    topology: 0,
    complexAnalysis: 0,
    numberTheory: 0,
  };
}

export function createInitialPersonnelLevels(): Record<PersonnelId, number> {
  return {
    researchAssistants: 0,
    graduateStudents: 0,
    postdocs: 0,
    professors: 0,
    researchInstitutes: 0,
  };
}

export function createInitialLegacyLevels(): Record<LegacyUpgradeId, number> {
  return {
    endowedChair: 0,
    openAccess: 0,
    grandLibrary: 0,
    peerReview: 0,
    infiniteCampus: 0,
  };
}

export function createInitialState(): GameState {
  return {
    insight: 0,
    complexity: 0,
    lifetimeInsight: 0,
    lifetimeComplexity: 0,
    citations: 0,
    academicLegacy: 0,
    upgradeLevels: createInitialUpgradeLevels(),
    purchasedMinorResearch: [],
    personnelLevels: createInitialPersonnelLevels(),
    legacyUpgradeLevels: createInitialLegacyLevels(),
    unlockedNodes: [],
    discoveredEquations: [],
    unlockedAchievements: [],
    millenniumProgress: {},
    completedMillenniumProblems: [],
    activeChallenge: null,
    completedChallenges: [],
    automationEnabled: false,
    totalClicks: 0,
    timePlayed: 0,
    paperCount: 0,
    fieldCount: 0,
    highestIps: 1,
    primeTimer: 0,
    automationTimer: 0,
    lastSavedAt: Date.now(),
  };
}

export function getGraphStage(state: GameState): GraphStage {
  if (hasNode(state, "complexAnalysis")) return "complex";
  if (hasNode(state, "differentialEquations")) return "sine";
  if (hasNode(state, "calculus1")) return "polynomial";
  return "linear";
}

export function getTotalPersonnel(state: GameState): number {
  return Object.values(state.personnelLevels).reduce(
    (total, level) => total + level,
    0,
  );
}

export function getAchievementBonus(state: GameState): number {
  return ACHIEVEMENTS.filter((achievement) =>
    state.unlockedAchievements.includes(achievement.id),
  ).reduce((total, achievement) => total + achievement.bonus, 0);
}

export function getMinorResearchBonuses(state: GameState) {
  return state.purchasedMinorResearch.reduce(
    (bonuses, id) => {
      const research = RESEARCH_BY_ID[id];
      if (research) bonuses[research.effect] *= research.multiplier;
      return bonuses;
    },
    { click: 1, passive: 1, global: 1, complexity: 1 },
  );
}

export function isMinorResearchAvailable(
  state: GameState,
  id: string,
): boolean {
  const research = RESEARCH_BY_ID[id];
  if (!research || state.purchasedMinorResearch.includes(id)) return false;
  const requirement = research.requirement;
  switch (requirement.type) {
    case "lifetimeInsight":
      return state.lifetimeInsight >= requirement.target;
    case "node":
      return state.unlockedNodes.includes(requirement.id);
    case "upgradeLevel":
      return state.upgradeLevels[requirement.id] >= requirement.target;
    case "personnel":
      return state.personnelLevels[requirement.id] >= requirement.target;
    case "papers":
      return state.paperCount >= requirement.target;
  }
}

export function getDerivedStats(state: GameState): DerivedStats {
  const level = state.upgradeLevels;
  const legacy = state.legacyUpgradeLevels;
  const minor = getMinorResearchBonuses(state);
  const techClick =
    (hasNode(state, "trigonometry") ? 1.1 : 1) *
    (hasNode(state, "optimization") ? 1.25 : 1);
  const techPassive =
    (hasNode(state, "precalculus") ? 1.1 : 1) *
    (hasNode(state, "calculus2") ? 1.15 : 1) *
    (hasNode(state, "numericalMethods") ? 1.25 : 1);
  const techGlobal =
    (hasNode(state, "functionalAnalysis") ? 1.35 : 1) *
    (hasNode(state, "chaosTheory") ? 1.5 : 1);

  const complexityMultiplier =
    1 + Math.log10(1 + state.complexity) ** 2 * 0.12;
  const citationMultiplier =
    1 + state.citations * 0.1 * (1 + legacy.openAccess * 0.5);
  const academicLegacyMultiplier = 1 + state.academicLegacy * 0.5;
  const equationMultiplier =
    1 +
    state.discoveredEquations.length *
      0.03 *
      (1 + legacy.grandLibrary * 1);
  const achievementMultiplier = 1 + getAchievementBonus(state);
  const millenniumMultiplier = 2 ** state.completedMillenniumProblems.length;
  const challengeMultiplier = state.activeChallenge
    ? CHALLENGE_BY_ID[state.activeChallenge].incomeMultiplier
    : 1;
  const stabilityMultiplier = 1 + level.differentialEquations * 0.06;
  const groupMultiplier = 1 + level.abstractAlgebra * 0.04;
  const residueMultiplier = 1 + level.complexAnalysis * 0.15;
  const globalMultiplier =
    citationMultiplier *
    academicLegacyMultiplier *
    equationMultiplier *
    achievementMultiplier *
    millenniumMultiplier *
    challengeMultiplier *
    minor.global *
    complexityMultiplier *
    stabilityMultiplier *
    groupMultiplier *
    residueMultiplier *
    techGlobal;

  const workforceProduction = PERSONNEL.reduce(
    (total, person) =>
      total + state.personnelLevels[person.id] * person.baseProduction,
    0,
  );
  const professorMultiplier = 1 + state.personnelLevels.professors * 0.05;
  const baseClick =
    (1 + level.algebra * 1.5) * 2 ** legacy.endowedChair * minor.click;
  const basePassive = 1 + level.calculus * 1.2 + workforceProduction;
  const passiveMultiplier =
    (1 + level.linearAlgebra * 0.08) * professorMultiplier;
  const probabilityChance = Math.min(0.35, level.probability * 0.008);
  const baseComplexityPerSecond = state.unlockedNodes.reduce(
    (total, id) => total + TECH_BY_ID[id].complexityPerSecond,
    0,
  );

  return {
    clickPower: baseClick * techClick * globalMultiplier,
    insightPerSecond:
      basePassive *
      passiveMultiplier *
      techPassive *
      minor.passive *
      globalMultiplier,
    globalMultiplier,
    // Complexity is generated by unlocked structures. Late-tier structures are
    // exponentially more productive and Academic Legacy further amplifies them.
    complexityPerSecond:
      baseComplexityPerSecond *
      3 ** legacy.infiniteCampus *
      (1 + state.personnelLevels.researchInstitutes * 0.1) *
      minor.complexity,
    complexityMultiplier,
    // Real Analysis approaches a 45% maximum cost reduction.
    upgradeCostMultiplier: Math.max(0.55, 0.993 ** level.realAnalysis),
    probabilityChance,
    probabilityBonus:
      (2 + level.probability * 0.35) *
      (hasNode(state, "statistics") ? 1.2 : 1) *
      (hasNode(state, "stochasticProcesses") ? 2 : 1),
    primePeriod: Math.max(5, 16 - level.numberTheory * 0.35),
    primeBonus: level.numberTheory * 8,
    rebirthGainMultiplier: 1 + level.topology * 0.08,
    graphStage: getGraphStage(state),
    graphComplexity:
      1 +
      state.unlockedNodes.length * 0.08 +
      Math.log10(1 + state.complexity) * 0.1 +
      (hasNode(state, "chaosTheory") ? 2 : 0),
  };
}

export function getUpgradeCost(
  state: GameState,
  upgradeId: UpgradeId,
): number {
  const upgrade = UPGRADE_BY_ID[upgradeId];
  return Math.floor(
    upgrade.baseCost *
      upgrade.costScale ** state.upgradeLevels[upgradeId] *
      getDerivedStats(state).upgradeCostMultiplier,
  );
}

export function getPersonnelCost(
  state: GameState,
  personnelId: PersonnelId,
): number {
  const personnel = PERSONNEL_BY_ID[personnelId];
  return Math.floor(
    personnel.baseCost *
      personnel.costScale ** state.personnelLevels[personnelId],
  );
}

export function getPaperGain(state: GameState): number {
  if (state.insight < 1e6) return 0;
  // Citations scale with lifetime research, then Topology improves the result.
  return Math.floor(
    Math.sqrt(state.lifetimeInsight / 1e6) *
      getDerivedStats(state).rebirthGainMultiplier,
  );
}

export function getFieldGain(state: GameState): number {
  if (state.citations < 1000 || state.lifetimeInsight < 1e15) return 0;
  // Establishing a Field is deliberately much later than publishing.
  return Math.max(1, Math.floor(Math.sqrt(state.citations / 1000)));
}

export function canUnlockNode(state: GameState, id: TechNodeId): boolean {
  return TECH_BY_ID[id].prerequisites.every((prerequisite) =>
    state.unlockedNodes.includes(prerequisite),
  );
}

export function getLegacyUpgradeCost(
  state: GameState,
  id: LegacyUpgradeId,
): number {
  return LEGACY_BY_ID[id].baseCost * 2 ** state.legacyUpgradeLevels[id];
}

export function conditionValue(
  state: GameState,
  condition: AchievementCondition,
): number {
  switch (condition.type) {
    case "lifetimeInsight":
      return state.lifetimeInsight;
    case "complexity":
      return state.lifetimeComplexity;
    case "nodes":
      return state.unlockedNodes.length;
    case "papers":
      return state.paperCount;
    case "legacy":
      return state.academicLegacy;
    case "clicks":
      return state.totalClicks;
    case "personnel":
      return getTotalPersonnel(state);
    case "equations":
      return state.discoveredEquations.length;
    case "challenges":
      return state.completedChallenges.length;
    case "millennium":
      return state.completedMillenniumProblems.length;
  }
}

export function getNewAchievementIds(state: GameState): string[] {
  return ACHIEVEMENTS.filter(
    (achievement) =>
      !state.unlockedAchievements.includes(achievement.id) &&
      conditionValue(state, achievement.condition) >= achievement.condition.target,
  ).map((achievement) => achievement.id);
}

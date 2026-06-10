import type { LegacyUpgradeDefinition, LegacyUpgradeId } from "../types";

export const LEGACY_UPGRADES: LegacyUpgradeDefinition[] = [
  { id: "endowedChair", name: "Endowed Chair", description: "Each level doubles base click power.", baseCost: 1, maxLevel: 8 },
  { id: "openAccess", name: "Open Access Mandate", description: "Each level adds +50% Citation power.", baseCost: 2, maxLevel: 6 },
  { id: "grandLibrary", name: "Grand Equation Library", description: "Equations grant twice as much permanent power per level.", baseCost: 3, maxLevel: 5 },
  { id: "peerReview", name: "Autonomous Peer Review", description: "Each level makes automation run 20% faster.", baseCost: 4, maxLevel: 5 },
  { id: "infiniteCampus", name: "Infinite Campus", description: "Each level triples all Complexity generation.", baseCost: 8, maxLevel: 4 },
];

export const LEGACY_BY_ID = Object.fromEntries(
  LEGACY_UPGRADES.map((upgrade) => [upgrade.id, upgrade]),
) as Record<LegacyUpgradeId, LegacyUpgradeDefinition>;

export const getLegacyUpgradeCost = (id: LegacyUpgradeId, level: number) =>
  LEGACY_BY_ID[id].baseCost * 2 ** level;

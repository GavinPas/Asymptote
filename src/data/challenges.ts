import type { ChallengeDefinition } from "../types";

export const CHALLENGES: ChallengeDefinition[] = [
  {
    id: "scarce-funding",
    name: "Scarce Funding",
    description: "Rebuild a research program while every source of income is constrained.",
    restriction: "All Insight production reduced to 20%",
    targetInsight: 1e8,
    incomeMultiplier: 0.2,
    rewardEquationId: "golden-ratio",
  },
  {
    id: "hostile-referees",
    name: "Hostile Referees",
    description: "Prove the result under extraordinary scrutiny and repeated revision.",
    restriction: "All Insight production reduced to 5%",
    targetInsight: 1e12,
    incomeMultiplier: 0.05,
    rewardEquationId: "ramanujan",
  },
  {
    id: "axioms-alone",
    name: "Axioms Alone",
    description: "Reconstruct an entire mathematical world from almost nothing.",
    restriction: "All Insight production reduced to 1%",
    targetInsight: 1e16,
    incomeMultiplier: 0.01,
    rewardEquationId: "godel",
  },
];

export const CHALLENGE_BY_ID = Object.fromEntries(
  CHALLENGES.map((challenge) => [challenge.id, challenge]),
) as Record<string, ChallengeDefinition>;

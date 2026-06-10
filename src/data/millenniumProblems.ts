import type { MillenniumProblemDefinition } from "../types";

export const MILLENNIUM_PROBLEMS: MillenniumProblemDefinition[] = [
  { id: "p-vs-np", name: "P versus NP", description: "Determine whether every quickly verifiable problem is quickly solvable.", insightRequired: 1e18, complexityRequired: 1e10, reward: "×2 all production" },
  { id: "riemann-hypothesis", name: "Riemann Hypothesis", description: "Prove the nontrivial zeros lie on the critical line.", insightRequired: 1e21, complexityRequired: 1e12, reward: "×2 all production" },
  { id: "yang-mills", name: "Yang–Mills and Mass Gap", description: "Build the quantum field theory on rigorous foundations.", insightRequired: 1e24, complexityRequired: 1e14, reward: "×2 all production" },
  { id: "navier-stokes", name: "Navier–Stokes Existence", description: "Prove whether smooth fluid solutions persist.", insightRequired: 1e27, complexityRequired: 1e16, reward: "×2 all production" },
  { id: "hodge", name: "Hodge Conjecture", description: "Connect topology and algebraic geometry at the deepest level.", insightRequired: 1e30, complexityRequired: 1e18, reward: "×2 all production" },
  { id: "birch-swinnerton", name: "Birch and Swinnerton-Dyer", description: "Reveal the arithmetic structure of elliptic curves.", insightRequired: 1e33, complexityRequired: 1e20, reward: "×2 all production" },
  { id: "poincare", name: "Poincaré Conjecture", description: "Reconstruct Perelman's historic proof as the final capstone.", insightRequired: 1e36, complexityRequired: 1e22, reward: "Victory: all seven solved" },
];

import { TECH_TIERS, TECH_TREE } from "../data/techTree";
import type { GameState, TechNodeId } from "../types";
import { formatNumber } from "../utils/formatNumber";
import { canUnlockNode } from "../utils/gameMath";

const techIcon = (id: TechNodeId) => {
  if (id === "algebra" || id === "abstractAlgebra") return "./assets/icons/algebra.png";
  if (id.includes("calculus") || id === "differentialEquations") return "./assets/icons/calculus.png";
  if (id === "probability" || id === "statistics" || id === "stochasticProcesses") return "./assets/icons/probability.png";
  if (id === "topology" || id === "algebraicGeometry") return "./assets/icons/topology.png";
  if (id === "complexAnalysis" || id === "chaosTheory") return "./assets/icons/complexity.png";
  return "./assets/icons/tech-tree.png";
};

interface TechTreeProps {
  state: GameState;
  onUnlock: (id: TechNodeId) => void;
}

export function TechTree({ state, onUnlock }: TechTreeProps) {
  return (
    <section className="section-card tech-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE MAP OF KNOWLEDGE</span>
          <h2>Mathematical Structures</h2>
        </div>
        <span className="section-note">
          Advanced structures generate exponentially more Complexity.
        </span>
      </div>
      <div className="tech-tree">
        {TECH_TIERS.map((tier) => (
          <div className="tech-tier" key={tier}>
            <div className="tier-label">
              <span>Tier {tier}</span>
              <strong>10^{tier - 1} order</strong>
            </div>
            <div className="tier-nodes">
              {TECH_TREE.filter((node) => node.tier === tier).map((node) => {
                const unlocked = state.unlockedNodes.includes(node.id);
                const available = canUnlockNode(state, node.id);
                const affordable = state.insight >= node.cost;
                return (
                  <button
                    className={`tech-node ${unlocked ? "unlocked" : ""} ${available && affordable ? "affordable" : ""}`}
                    key={node.id}
                    onClick={() => onUnlock(node.id)}
                    disabled={unlocked || !available || !affordable}
                  >
                    <div className="node-status">
                      {unlocked ? "ACTIVE" : available ? "AVAILABLE" : "PREREQUISITES"}
                    </div>
                    <img className="tech-icon" src={techIcon(node.id)} alt="" />
                    <h3>{node.name}</h3>
                    <p>{node.description}</p>
                    <span className="node-unlock">{node.unlock}</span>
                    <div className="node-footer">
                      <span>+{formatNumber(node.complexityPerSecond)} C/sec</span>
                      <strong>{unlocked ? "UNLOCKED" : formatNumber(node.cost)}</strong>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

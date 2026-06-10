import { PERSONNEL } from "../data/personnel";
import { RESEARCH_CATALOG } from "../data/researchCatalog";
import { UPGRADES } from "../data/upgrades";
import type { DerivedStats, GameState, PersonnelId, UpgradeId } from "../types";
import { formatNumber } from "../utils/formatNumber";
import {
  getPersonnelCost,
  getUpgradeCost,
  isMinorResearchAvailable,
} from "../utils/gameMath";

interface UpgradePanelProps {
  state: GameState;
  derived: DerivedStats;
  onBuyUpgrade: (id: UpgradeId) => void;
  onBuyMinorResearch: (id: string) => void;
  onHirePersonnel: (id: PersonnelId) => void;
  onToggleAutomation: () => void;
}

export function UpgradePanel({
  state,
  derived,
  onBuyUpgrade,
  onBuyMinorResearch,
  onHirePersonnel,
  onToggleAutomation,
}: UpgradePanelProps) {
  const availableResearch = RESEARCH_CATALOG.filter((research) =>
    isMinorResearchAvailable(state, research.id),
  )
    .sort((a, b) => a.cost - b.cost)
    .slice(0, 12);

  return (
    <div className="panel-stack">
      <section className="section-card research-catalog-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EMERGENT DISCOVERIES</span>
            <h2>Minor Tech Upgrades</h2>
          </div>
          <span className="section-note">
            {state.purchasedMinorResearch.length} / {RESEARCH_CATALOG.length} discovered
          </span>
        </div>
        {availableResearch.length > 0 ? (
          <div className="research-catalog">
            {availableResearch.map((research) => {
              const affordable = state.insight >= research.cost;
              return (
                <button
                  className={`minor-research ${affordable ? "affordable" : ""}`}
                  key={research.id}
                  disabled={!affordable}
                  onClick={() => onBuyMinorResearch(research.id)}
                  title={research.description}
                >
                  <img src={research.icon} alt="" />
                  <div>
                    <span>{research.effect} x{research.multiplier.toFixed(2)}</span>
                    <strong>{research.name}</strong>
                    <small>{formatNumber(research.cost)} Insight</small>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="catalog-empty">
            New minor upgrades appear as your research, workforce, and tech tree progress.
          </div>
        )}
      </section>

      <section className="section-card">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THEORETICAL MACHINERY</span>
            <h2>Research Upgrades</h2>
          </div>
          <span className="section-note">
            Real Analysis cost factor: ×{derived.upgradeCostMultiplier.toFixed(3)}
          </span>
        </div>
        <div className="upgrade-grid">
          {UPGRADES.map((upgrade) => {
            const unlocked = state.unlockedNodes.includes(upgrade.unlockNode);
            const cost = getUpgradeCost(state, upgrade.id);
            const affordable = state.insight >= cost;
            return (
              <button
                key={upgrade.id}
                className={`upgrade-card ${!unlocked ? "locked" : ""} ${affordable ? "affordable" : ""}`}
                disabled={!unlocked || !affordable}
                onClick={() => onBuyUpgrade(upgrade.id)}
                style={{ "--accent": upgrade.accent } as React.CSSProperties}
              >
                <div className="upgrade-top">
                  <span className="upgrade-field">
                    <img className="upgrade-icon" src={upgrade.icon} alt="" />
                    {upgrade.field}
                  </span>
                  <span className="level">LV. {state.upgradeLevels[upgrade.id]}</span>
                </div>
                <h3>{unlocked ? upgrade.name : "Undiscovered Method"}</h3>
                <p>{unlocked ? upgrade.description : `Requires ${upgrade.unlockNode}`}</p>
                <div className="upgrade-bottom">
                  <span>{unlocked ? upgrade.effectLabel : "LOCKED"}</span>
                  <strong>{unlocked ? formatNumber(cost) : "—"}</strong>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section-card">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ACADEMIC ENGINE</span>
            <h2>People & Institutions</h2>
          </div>
          <button
            className={`toggle ${state.automationEnabled ? "active" : ""}`}
            onClick={onToggleAutomation}
            disabled={state.personnelLevels.researchInstitutes < 1}
          >
            AUTO-OPTIMIZE {state.automationEnabled ? "ON" : "OFF"}
          </button>
        </div>
        <div className="personnel-list">
          {PERSONNEL.map((personnel) => {
            const unlocked =
              !personnel.unlockNode ||
              state.unlockedNodes.includes(personnel.unlockNode);
            const cost = getPersonnelCost(state, personnel.id);
            return (
              <button
                key={personnel.id}
                className={`personnel-row ${!unlocked ? "locked" : ""}`}
                disabled={!unlocked || state.insight < cost}
                onClick={() => onHirePersonnel(personnel.id)}
              >
                <div className="personnel-count">
                  <img
                    src={personnel.id === "researchInstitutes" ? "./assets/icons/institute.png" : "./assets/icons/professor.png"}
                    alt=""
                  />
                  <span>{state.personnelLevels[personnel.id]}</span>
                </div>
                <div>
                  <h3>{personnel.name}</h3>
                  <p>
                    {unlocked
                      ? personnel.description
                      : `Requires ${personnel.unlockNode}`}
                  </p>
                </div>
                <div className="personnel-production">
                  <span>+{formatNumber(personnel.baseProduction)} base/sec</span>
                  <strong>{formatNumber(cost)}</strong>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

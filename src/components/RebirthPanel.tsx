import { LEGACY_UPGRADES } from "../data/legacy";
import type { GameState, LegacyUpgradeId } from "../types";
import { formatNumber } from "../utils/formatNumber";
import {
  getFieldGain,
  getLegacyUpgradeCost,
  getPaperGain,
} from "../utils/gameMath";

interface RebirthPanelProps {
  state: GameState;
  onPublish: () => void;
  onEstablishField: () => void;
  onBuyLegacy: (id: LegacyUpgradeId) => void;
}

export function RebirthPanel({
  state,
  onPublish,
  onEstablishField,
  onBuyLegacy,
}: RebirthPanelProps) {
  const citationGain = getPaperGain(state);
  const legacyGain = getFieldGain(state);

  return (
    <div className="panel-stack">
      <section className="prestige-grid">
        <article className="prestige-card paper">
          <img className="panel-icon" src="./assets/icons/prestige.png" alt="" />
          <span className="eyebrow">PRESTIGE LAYER I</span>
          <div className="prestige-symbol">§</div>
          <h2>Publish Paper</h2>
          <p>
            Reset current Insight, Complexity, upgrades, personnel, and the tech
            tree. Your permanent collections and milestones remain.
          </p>
          <div className="prestige-formula">
            <span>Publication preview</span>
            <strong>+{formatNumber(citationGain)} Citations</strong>
            <small>Each Citation adds +10% global production.</small>
          </div>
          <button
            className="primary-button"
            disabled={citationGain < 1}
            onClick={onPublish}
          >
            {citationGain > 0 ? "PUBLISH PAPER" : "REQUIRES 1M CURRENT INSIGHT"}
          </button>
        </article>

        <article className="prestige-card field">
          <img className="panel-icon" src="./assets/icons/legacy.png" alt="" />
          <span className="eyebrow">PRESTIGE LAYER II</span>
          <div className="prestige-symbol">∞</div>
          <h2>Establish Field</h2>
          <p>
            Reset the entire lower prestige layer, including Citations. Academic
            Legacy persists forever and unlocks unique institutional powers.
          </p>
          <div className="prestige-formula">
            <span>Foundation preview</span>
            <strong>+{formatNumber(legacyGain)} Academic Legacy</strong>
            <small>Requires 1,000 Citations and 1Qa lifetime Insight.</small>
          </div>
          <button
            className="primary-button legacy-button"
            disabled={legacyGain < 1}
            onClick={onEstablishField}
          >
            {legacyGain > 0 ? "ESTABLISH FIELD" : "A DISTANT ACADEMIC FRONTIER"}
          </button>
        </article>
      </section>

      <section className="section-card">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PERMANENT INSTITUTIONS</span>
            <h2>Academic Legacy Upgrades</h2>
          </div>
          <span className="section-note">
            Available Legacy: {formatNumber(state.academicLegacy)}
          </span>
        </div>
        <div className="legacy-grid">
          {LEGACY_UPGRADES.map((upgrade) => {
            const level = state.legacyUpgradeLevels[upgrade.id];
            const cost = getLegacyUpgradeCost(state, upgrade.id);
            const maxed = level >= upgrade.maxLevel;
            return (
              <button
                key={upgrade.id}
                className="legacy-upgrade"
                disabled={maxed || state.academicLegacy < cost}
                onClick={() => onBuyLegacy(upgrade.id)}
              >
                <span>LEGACY {cost}</span>
                <h3>{upgrade.name}</h3>
                <p>{upgrade.description}</p>
                <strong>{maxed ? "MAXIMUM" : `LEVEL ${level} / ${upgrade.maxLevel}`}</strong>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

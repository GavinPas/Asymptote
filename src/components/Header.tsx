import type { DerivedStats, GameState } from "../types";
import { formatNumber } from "../utils/formatNumber";

interface HeaderProps {
  state: GameState;
  derived: DerivedStats;
  onSave: () => void;
  onReset: () => void;
  soundEnabled: boolean;
  soundVolume: number;
  onToggleSound: () => void;
  onVolumeChange: (volume: number) => void;
}

export function Header({
  state,
  derived,
  onSave,
  onReset,
  soundEnabled,
  soundVolume,
  onToggleSound,
  onVolumeChange,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-mark">A&gt;</div>
        <div>
          <div className="eyebrow">AN INCREMENTAL PROOF</div>
          <h1>ASYMPTOTE</h1>
        </div>
      </div>

      <div className="resource-strip">
        <div className="resource primary">
          <img src="./assets/icons/insight.png" alt="" />
          <span>Insight</span>
          <strong>{formatNumber(state.insight)}</strong>
          <small>+{formatNumber(derived.insightPerSecond)}/sec</small>
        </div>
        <div className="resource complexity">
          <img src="./assets/icons/complexity.png" alt="" />
          <span>Complexity</span>
          <strong>{formatNumber(state.complexity)}</strong>
          <small>×{derived.complexityMultiplier.toFixed(2)} Insight</small>
        </div>
        <div className="resource">
          <img src="./assets/icons/citations.png" alt="" />
          <span>Citations</span>
          <strong>{formatNumber(state.citations)}</strong>
          <small>permanent paper reward</small>
        </div>
        <div className="resource legacy">
          <img src="./assets/icons/legacy.png" alt="" />
          <span>Academic Legacy</span>
          <strong>{formatNumber(state.academicLegacy)}</strong>
          <small>persists across all fields</small>
        </div>
      </div>

      <div className="header-actions">
        <div className="sound-control">
          <button className={`icon-button ${soundEnabled ? "sound-on" : ""}`} onClick={onToggleSound}>
            SFX {soundEnabled ? "ON" : "OFF"}
          </button>
          <input
            aria-label="Sound volume"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={soundVolume}
            onChange={(event) => onVolumeChange(Number(event.target.value))}
          />
        </div>
        <button className="icon-button" onClick={onSave} title="Save game">
          SAVE
        </button>
        <button className="icon-button danger" onClick={onReset} title="Reset game">
          RESET
        </button>
      </div>
    </header>
  );
}

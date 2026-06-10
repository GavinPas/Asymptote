import { ACHIEVEMENTS } from "../data/achievements";
import { EQUATIONS } from "../data/equations";
import type { GameState } from "../types";

interface LibraryPanelProps {
  state: GameState;
}

export function LibraryPanel({ state }: LibraryPanelProps) {
  const unlockedAchievements = new Set(state.unlockedAchievements);
  return (
    <div className="panel-stack">
      <section className="section-card">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PERMANENT COLLECTION</span>
            <h2>Equation Library</h2>
          </div>
          <span className="section-note">
            {state.discoveredEquations.length} / {EQUATIONS.length} discovered
          </span>
        </div>
        <div className="equation-grid">
          {EQUATIONS.map((equation) => {
            const discovered = state.discoveredEquations.includes(equation.id);
            return (
              <article
                key={equation.id}
                className={`equation-card ${discovered ? `rarity-${equation.rarity.toLowerCase()}` : "undiscovered"}`}
              >
                <span>{discovered ? equation.rarity : "UNKNOWN"}</span>
                <div className="equation-formula">
                  {discovered ? equation.formula : "f(?) = ?"}
                </div>
                <h3>{discovered ? equation.name : "Undiscovered Equation"}</h3>
                <p>
                  {discovered
                    ? equation.description
                    : "Progress deeper through research, prestige, and challenges."}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-card">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PERMANENT ACCOLADES</span>
            <h2>Achievements</h2>
          </div>
          <span className="section-note">
            {state.unlockedAchievements.length} / {ACHIEVEMENTS.length} unlocked
          </span>
        </div>
        <div className="achievement-grid">
          {ACHIEVEMENTS.map((achievement) => {
            const unlocked = unlockedAchievements.has(achievement.id);
            return (
              <article
                key={achievement.id}
                className={`achievement ${unlocked ? "unlocked" : ""}`}
                title={unlocked || !achievement.hidden ? achievement.description : "Hidden achievement"}
              >
                <div className="achievement-icon">{unlocked ? "✓" : "?"}</div>
                <div>
                  <span>{achievement.category}</span>
                  <h3>
                    {achievement.hidden && !unlocked ? "Hidden Achievement" : achievement.name}
                  </h3>
                  <small>+{(achievement.bonus * 100).toFixed(1)}% permanent</small>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import { MILLENNIUM_PROBLEMS } from "../data/millenniumProblems";
import { CHALLENGES } from "../data/challenges";
import type { GameState } from "../types";
import { formatNumber } from "../utils/formatNumber";

interface EndgamePanelProps {
  state: GameState;
  onContribute: (id: string) => void;
  onStartChallenge: (id: string) => void;
  onAbandonChallenge: () => void;
}

export function EndgamePanel({
  state,
  onContribute,
  onStartChallenge,
  onAbandonChallenge,
}: EndgamePanelProps) {
  const victory =
    state.completedMillenniumProblems.length === MILLENNIUM_PROBLEMS.length;
  return (
    <div className="panel-stack">
    <section className="section-card">
      <div className="section-heading">
        <div>
          <span className="eyebrow">CONSTRAINED RESEARCH RUNS</span>
          <h2>Research Challenges</h2>
        </div>
        <span className="section-note">Complete challenges to discover exclusive rare equations.</span>
      </div>
      <div className="challenge-grid">
        {CHALLENGES.map((challenge) => {
          const complete = state.completedChallenges.includes(challenge.id);
          const active = state.activeChallenge === challenge.id;
          return (
            <article className={`challenge-card ${complete ? "complete" : ""} ${active ? "active" : ""}`} key={challenge.id}>
              <span>{complete ? "COMPLETED" : active ? "ACTIVE RUN" : "AVAILABLE"}</span>
              <h3>{challenge.name}</h3>
              <p>{challenge.description}</p>
              <strong>{challenge.restriction}</strong>
              <small>Goal: {formatNumber(challenge.targetInsight)} current Insight</small>
              <button
                disabled={complete || (!!state.activeChallenge && !active)}
                onClick={() => active ? onAbandonChallenge() : onStartChallenge(challenge.id)}
              >
                {complete ? "EQUATION DISCOVERED" : active ? "ABANDON CHALLENGE" : "BEGIN CHALLENGE"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
    <section className={`section-card millennium-section ${victory ? "victory" : ""}`}>
      <div className="endgame-hero">
        <span className="eyebrow">THE FINAL OBJECTIVE</span>
        <h2>{victory ? "Mathematics Transformed Forever" : "Solve the Millennium Problems"}</h2>
        <p>
          {victory
            ? "Every Millennium Problem has fallen. Your academic legacy has become the foundation of a new era."
            : "Commit Insight to civilization-scale proofs. Each completed problem permanently doubles all production."}
        </p>
        <strong>
          {state.completedMillenniumProblems.length} / {MILLENNIUM_PROBLEMS.length} SOLVED
        </strong>
      </div>
      <div className="millennium-grid">
        {MILLENNIUM_PROBLEMS.map((problem, index) => {
          const complete = state.completedMillenniumProblems.includes(problem.id);
          const progress = state.millenniumProgress[problem.id] ?? 0;
          const percent = Math.min(100, (progress / problem.insightRequired) * 100);
          const complexityReady = state.lifetimeComplexity >= problem.complexityRequired;
          return (
            <article className={`millennium-card ${complete ? "complete" : ""}`} key={problem.id}>
              <div className="problem-number">0{index + 1}</div>
              <span>{complete ? "PROOF COMPLETE" : complexityReady ? "ACTIVE PROJECT" : "INSUFFICIENT COMPLEXITY"}</span>
              <h3>{problem.name}</h3>
              <p>{problem.description}</p>
              <div className="project-progress">
                <div style={{ width: `${percent}%` }} />
              </div>
              <small>
                {formatNumber(progress)} / {formatNumber(problem.insightRequired)} Insight
              </small>
              <div className="problem-footer">
                <span>{problem.reward}</span>
                <button
                  disabled={complete || !complexityReady || state.insight <= 0}
                  onClick={() => onContribute(problem.id)}
                >
                  COMMIT 10%
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
    </div>
  );
}

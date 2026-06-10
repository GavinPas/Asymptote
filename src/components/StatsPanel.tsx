import { ACHIEVEMENTS } from "../data/achievements";
import { EQUATIONS } from "../data/equations";
import { MILLENNIUM_PROBLEMS } from "../data/millenniumProblems";
import { PERSONNEL } from "../data/personnel";
import { RESEARCH_CATALOG } from "../data/researchCatalog";
import { TECH_TREE } from "../data/techTree";
import { UPGRADES } from "../data/upgrades";
import type { DerivedStats, GameState } from "../types";
import { formatDuration, formatNumber } from "../utils/formatNumber";
import { getAchievementBonus, getTotalPersonnel } from "../utils/gameMath";

interface StatsPanelProps {
  state: GameState;
  derived: DerivedStats;
}

interface StatItem {
  label: string;
  value: string;
  detail?: string;
  accent?: "mint" | "blue" | "gold" | "pink";
}

function StatGroup({ title, stats }: { title: string; stats: StatItem[] }) {
  return (
    <section className="stats-group">
      <h3>{title}</h3>
      <div className="stats-grid">
        {stats.map((stat) => (
          <article className={`stat-card accent-${stat.accent ?? "blue"}`} key={stat.label}>
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
            {stat.detail && <small>{stat.detail}</small>}
          </article>
        ))}
      </div>
    </section>
  );
}

function ProgressStat({
  label,
  value,
  total,
  tone,
}: {
  label: string;
  value: number;
  total: number;
  tone: string;
}) {
  return (
    <article className="progress-stat">
      <div>
        <span>{label}</span>
        <strong>{value} / {total}</strong>
      </div>
      <div className="stats-progress">
        <i className={`progress-${tone}`} style={{ width: `${Math.min(100, (value / total) * 100)}%` }} />
      </div>
      <small>{((value / total) * 100).toFixed(1)}% complete</small>
    </article>
  );
}

export function StatsPanel({ state, derived }: StatsPanelProps) {
  const totalUpgradeLevels = Object.values(state.upgradeLevels).reduce(
    (total, level) => total + level,
    0,
  );
  const totalPersonnel = getTotalPersonnel(state);
  const workforceBase = PERSONNEL.reduce(
    (total, person) =>
      total + state.personnelLevels[person.id] * person.baseProduction,
    0,
  );
  const achievementBonus = getAchievementBonus(state);

  const currentRun: StatItem[] = [
    { label: "Current Insight", value: formatNumber(state.insight), detail: `+${formatNumber(derived.insightPerSecond)} / sec`, accent: "mint" },
    { label: "Current Complexity", value: formatNumber(state.complexity), detail: `+${formatNumber(derived.complexityPerSecond)} / sec`, accent: "blue" },
    { label: "Insight Per Click", value: formatNumber(derived.clickPower), detail: `${formatNumber(state.totalClicks)} lifetime clicks`, accent: "mint" },
    { label: "Active Challenge", value: state.activeChallenge ? "ACTIVE" : "NONE", detail: state.activeChallenge ?? "Normal research conditions", accent: state.activeChallenge ? "pink" : "blue" },
  ];

  const production: StatItem[] = [
    { label: "Global Multiplier", value: `x${formatNumber(derived.globalMultiplier)}`, detail: "All production sources", accent: "gold" },
    { label: "Complexity Multiplier", value: `x${derived.complexityMultiplier.toFixed(3)}`, detail: "Applied to Insight", accent: "blue" },
    { label: "Workforce Base", value: formatNumber(workforceBase), detail: `${totalPersonnel} total personnel`, accent: "mint" },
    { label: "Probability Chance", value: `${(derived.probabilityChance * 100).toFixed(1)}%`, detail: `x${formatNumber(derived.probabilityBonus)} bonus ticks`, accent: "pink" },
    { label: "Upgrade Cost Factor", value: `x${derived.upgradeCostMultiplier.toFixed(3)}`, detail: "Lower is better", accent: "blue" },
    { label: "Achievement Bonus", value: `+${(achievementBonus * 100).toFixed(1)}%`, detail: "Permanent production", accent: "gold" },
  ];

  const career: StatItem[] = [
    { label: "Lifetime Insight", value: formatNumber(state.lifetimeInsight), detail: "Across all runs", accent: "mint" },
    { label: "Lifetime Complexity", value: formatNumber(state.lifetimeComplexity), detail: "Across all runs", accent: "blue" },
    { label: "Highest Insight/sec", value: formatNumber(state.highestIps), detail: "Career production record", accent: "gold" },
    { label: "Time Played", value: formatDuration(state.timePlayed), detail: "Active and offline time", accent: "blue" },
    { label: "Papers Published", value: formatNumber(state.paperCount), detail: `${formatNumber(state.citations)} current Citations`, accent: "pink" },
    { label: "Fields Established", value: formatNumber(state.fieldCount), detail: `${formatNumber(state.academicLegacy)} current Legacy`, accent: "gold" },
    { label: "Upgrade Levels", value: formatNumber(totalUpgradeLevels), detail: `${UPGRADES.length} research disciplines`, accent: "mint" },
    { label: "Minor Tech", value: `${state.purchasedMinorResearch.length} / ${RESEARCH_CATALOG.length}`, detail: "Milestone discoveries acquired", accent: "gold" },
    { label: "Academic Personnel", value: formatNumber(totalPersonnel), detail: `${PERSONNEL.length} workforce tiers`, accent: "blue" },
  ];

  return (
    <section className="section-card stats-dashboard">
      <div className="section-heading">
        <div>
          <span className="eyebrow">RESEARCH TELEMETRY</span>
          <h2>Statistics Dashboard</h2>
        </div>
        <span className="section-note">Live run state, production breakdown, records, and completion.</span>
      </div>

      <StatGroup title="Current Run" stats={currentRun} />
      <StatGroup title="Production" stats={production} />
      <StatGroup title="Career Records" stats={career} />

      <section className="stats-group">
        <h3>Completion</h3>
        <div className="completion-grid">
          <ProgressStat label="Tech Tree" value={state.unlockedNodes.length} total={TECH_TREE.length} tone="blue" />
          <ProgressStat label="Equations" value={state.discoveredEquations.length} total={EQUATIONS.length} tone="mint" />
          <ProgressStat label="Achievements" value={state.unlockedAchievements.length} total={ACHIEVEMENTS.length} tone="gold" />
          <ProgressStat label="Millennium Problems" value={state.completedMillenniumProblems.length} total={MILLENNIUM_PROBLEMS.length} tone="pink" />
        </div>
      </section>

      <div className="formula-sheet">
        <h3>Current Production Model</h3>
        <code>Insight/sec = (base research + academic workforce) x passive modifiers x global multiplier</code>
        <code>Complexity multiplier = 1 + log10(1 + Complexity)^2 x 0.12</code>
        <code>Citation gain = floor(sqrt(lifetime Insight / 1,000,000) x Topology)</code>
      </div>
    </section>
  );
}

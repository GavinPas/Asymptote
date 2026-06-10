import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EndgamePanel } from "./components/EndgamePanel";
import { GraphVisualizer } from "./components/GraphVisualizer";
import { Header } from "./components/Header";
import { LibraryPanel } from "./components/LibraryPanel";
import { RebirthPanel } from "./components/RebirthPanel";
import { StatsPanel } from "./components/StatsPanel";
import { TechTree } from "./components/TechTree";
import { UpgradePanel } from "./components/UpgradePanel";
import { VisualEffects } from "./components/VisualEffects";
import { ACHIEVEMENTS } from "./data/achievements";
import { CHALLENGE_BY_ID } from "./data/challenges";
import { EQUATIONS } from "./data/equations";
import { LEGACY_BY_ID } from "./data/legacy";
import { MILLENNIUM_PROBLEMS } from "./data/millenniumProblems";
import { PERSONNEL } from "./data/personnel";
import { RESEARCH_BY_ID, RESEARCH_CATALOG } from "./data/researchCatalog";
import { TECH_TREE } from "./data/techTree";
import { UPGRADES } from "./data/upgrades";
import { useGameLoop } from "./hooks/useGameLoop";
import { useSound } from "./hooks/useSound";
import { useVisualEffects } from "./hooks/useVisualEffects";
import type {
  GameState,
  LegacyUpgradeId,
  PersonnelId,
  TabId,
  TechNodeId,
  UpgradeId,
} from "./types";
import { formatNumber } from "./utils/formatNumber";
import {
  canUnlockNode,
  createInitialState,
  getDerivedStats,
  getFieldGain,
  getLegacyUpgradeCost,
  getNewAchievementIds,
  getPaperGain,
  getPersonnelCost,
  getUpgradeCost,
  isMinorResearchAvailable,
} from "./utils/gameMath";

const SAVE_KEY = "asymptote-save-v2";

function hydrateGame(): GameState {
  const initial = createInitialState();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return initial;
    const saved = JSON.parse(raw) as Partial<GameState>;
    const merged: GameState = {
      ...initial,
      ...saved,
      upgradeLevels: { ...initial.upgradeLevels, ...saved.upgradeLevels },
      personnelLevels: { ...initial.personnelLevels, ...saved.personnelLevels },
      legacyUpgradeLevels: {
        ...initial.legacyUpgradeLevels,
        ...saved.legacyUpgradeLevels,
      },
      millenniumProgress: {
        ...initial.millenniumProgress,
        ...saved.millenniumProgress,
      },
    };

    const elapsed = Math.min(
      8 * 60 * 60,
      Math.max(0, (Date.now() - merged.lastSavedAt) / 1000),
    );
    const derived = getDerivedStats(merged);
    const offlineInsight = derived.insightPerSecond * elapsed * 0.65;
    const offlineComplexity = derived.complexityPerSecond * elapsed;
    return {
      ...merged,
      insight: merged.insight + offlineInsight,
      lifetimeInsight: merged.lifetimeInsight + offlineInsight,
      complexity: merged.complexity + offlineComplexity,
      lifetimeComplexity: merged.lifetimeComplexity + offlineComplexity,
      timePlayed: merged.timePlayed + elapsed,
      lastSavedAt: Date.now(),
    };
  } catch {
    return initial;
  }
}

function autoPurchase(state: GameState): GameState {
  const candidates: Array<{
    cost: number;
    buy: (next: GameState) => GameState;
  }> = [];

  for (const upgrade of UPGRADES) {
    if (!state.unlockedNodes.includes(upgrade.unlockNode)) continue;
    const cost = getUpgradeCost(state, upgrade.id);
    if (cost <= state.insight) {
      candidates.push({
        cost,
        buy: (next) => ({
          ...next,
          insight: next.insight - cost,
          upgradeLevels: {
            ...next.upgradeLevels,
            [upgrade.id]: next.upgradeLevels[upgrade.id] + 1,
          },
        }),
      });
    }
  }

  for (const person of PERSONNEL) {
    if (person.unlockNode && !state.unlockedNodes.includes(person.unlockNode)) {
      continue;
    }
    const cost = getPersonnelCost(state, person.id);
    if (cost <= state.insight) {
      candidates.push({
        cost,
        buy: (next) => ({
          ...next,
          insight: next.insight - cost,
          personnelLevels: {
            ...next.personnelLevels,
            [person.id]: next.personnelLevels[person.id] + 1,
          },
        }),
      });
    }
  }

  for (const research of RESEARCH_CATALOG) {
    if (isMinorResearchAvailable(state, research.id) && research.cost <= state.insight) {
      candidates.push({
        cost: research.cost,
        buy: (next) => ({
          ...next,
          insight: next.insight - research.cost,
          purchasedMinorResearch: [...next.purchasedMinorResearch, research.id],
        }),
      });
    }
  }

  for (const node of TECH_TREE) {
    if (
      !state.unlockedNodes.includes(node.id) &&
      canUnlockNode(state, node.id) &&
      node.cost <= state.insight
    ) {
      candidates.push({
        cost: node.cost,
        buy: (next) => ({
          ...next,
          insight: next.insight - node.cost,
          unlockedNodes: [...next.unlockedNodes, node.id],
        }),
      });
    }
  }

  candidates.sort((a, b) => a.cost - b.cost);
  return candidates[0]?.buy(state) ?? state;
}

function getDiscoveredEquationIds(state: GameState): string[] {
  return EQUATIONS.filter(
    (equation) =>
      !state.discoveredEquations.includes(equation.id) &&
      state.lifetimeInsight >= equation.insightRequired &&
      (!equation.nodeRequired ||
        state.unlockedNodes.includes(equation.nodeRequired)) &&
      (!equation.papersRequired || state.paperCount >= equation.papersRequired) &&
      (!equation.fieldsRequired || state.fieldCount >= equation.fieldsRequired),
  ).map((equation) => equation.id);
}

const TABS: Array<{ id: TabId; label: string; icon: string }> = [
  { id: "upgrades", label: "Research", icon: "./assets/icons/research.png" },
  { id: "tech", label: "Tech Tree", icon: "./assets/icons/tech-tree.png" },
  { id: "rebirth", label: "Prestige", icon: "./assets/icons/prestige.png" },
  { id: "library", label: "Library", icon: "./assets/icons/library.png" },
  { id: "endgame", label: "Millennium", icon: "./assets/icons/millennium.png" },
  { id: "stats", label: "Stats", icon: "./assets/icons/stats.png" },
];

export default function App() {
  const [state, setState] = useState<GameState>(hydrateGame);
  const [activeTab, setActiveTab] = useState<TabId>("upgrades");
  const [notice, setNotice] = useState("The next great proof begins with a single Insight.");
  const stateRef = useRef(state);
  const collectionCountRef = useRef(
    state.unlockedAchievements.length + state.discoveredEquations.length,
  );
  const collectionRef = useRef({
    achievements: state.unlockedAchievements.length,
    equations: state.discoveredEquations.length,
  });
  const derived = useMemo(() => getDerivedStats(state), [state]);
  const sound = useSound();
  const effects = useVisualEffects();

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const collectionCount =
      state.unlockedAchievements.length + state.discoveredEquations.length;
    if (collectionCount > collectionCountRef.current) sound.play("discovery");
    collectionCountRef.current = collectionCount;

    if (state.discoveredEquations.length > collectionRef.current.equations) {
      const newestId = state.discoveredEquations[state.discoveredEquations.length - 1];
      const equation = EQUATIONS.find((item) => item.id === newestId);
      effects.celebrate(
        "Equation Discovered",
        equation?.name ?? "A new function entered the permanent library.",
        "milestone",
      );
      effects.burst(window.innerWidth / 2, window.innerHeight / 2, "milestone", 30);
      effects.shakeScreen("soft");
    }

    const previousAchievementTier = Math.floor(
      collectionRef.current.achievements / 10,
    );
    const achievementTier = Math.floor(state.unlockedAchievements.length / 10);
    if (achievementTier > previousAchievementTier) {
      effects.celebrate(
        `${achievementTier * 10} Achievements`,
        "Permanent research output increased.",
        "unlock",
        1800,
      );
      effects.shakeScreen("soft");
    }

    collectionRef.current = {
      achievements: state.unlockedAchievements.length,
      equations: state.discoveredEquations.length,
    };
  }, [
    effects,
    sound,
    state.discoveredEquations,
    state.discoveredEquations.length,
    state.unlockedAchievements.length,
  ]);

  const save = useCallback((showNotice = true) => {
    const saved = { ...stateRef.current, lastSavedAt: Date.now() };
    localStorage.setItem(SAVE_KEY, JSON.stringify(saved));
    if (showNotice) setNotice("Research saved locally.");
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => save(false), 5000);
    const onBeforeUnload = () => save(false);
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("beforeunload", onBeforeUnload);
      save(false);
    };
  }, [save]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setNotice(""), 4500);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  useGameLoop((delta) => {
    setState((previous) => {
      const stats = getDerivedStats(previous);
      let income = stats.insightPerSecond * delta;
      if (Math.random() < stats.probabilityChance * delta) {
        income += stats.insightPerSecond * stats.probabilityBonus;
      }

      let primeTimer = previous.primeTimer + delta;
      if (stats.primeBonus > 0 && primeTimer >= stats.primePeriod) {
        income += stats.insightPerSecond * stats.primeBonus;
        primeTimer = 0;
      }

      const complexityGain = stats.complexityPerSecond * delta;
      let next: GameState = {
        ...previous,
        insight: previous.insight + income,
        lifetimeInsight: previous.lifetimeInsight + income,
        complexity: previous.complexity + complexityGain,
        lifetimeComplexity: previous.lifetimeComplexity + complexityGain,
        timePlayed: previous.timePlayed + delta,
        highestIps: Math.max(previous.highestIps, stats.insightPerSecond),
        primeTimer,
        automationTimer: previous.automationTimer + delta,
      };

      const equations = getDiscoveredEquationIds(next);
      if (equations.length > 0) {
        next = {
          ...next,
          discoveredEquations: [...next.discoveredEquations, ...equations],
        };
      }

      if (
        next.activeChallenge &&
        next.insight >= CHALLENGE_BY_ID[next.activeChallenge].targetInsight
      ) {
        const completed = CHALLENGE_BY_ID[next.activeChallenge];
        next = {
          ...next,
          activeChallenge: null,
          completedChallenges: [...next.completedChallenges, completed.id],
          discoveredEquations: next.discoveredEquations.includes(
            completed.rewardEquationId,
          )
            ? next.discoveredEquations
            : [...next.discoveredEquations, completed.rewardEquationId],
        };
        setNotice(`${completed.name} completed. A rare equation entered the Library.`);
        effects.celebrate(
          "Challenge Complete",
          `${completed.name}: exclusive equation discovered.`,
          "milestone",
          2600,
        );
        effects.burst(window.innerWidth / 2, window.innerHeight / 2, "milestone", 36);
        effects.shakeScreen("strong");
      }

      const achievements = getNewAchievementIds(next);
      if (achievements.length > 0) {
        next = {
          ...next,
          unlockedAchievements: [...next.unlockedAchievements, ...achievements],
        };
      }

      const automationInterval = Math.max(
        0.5,
        4 / (1 + next.legacyUpgradeLevels.peerReview * 0.2),
      );
      if (
        next.automationEnabled &&
        next.personnelLevels.researchInstitutes > 0 &&
        next.automationTimer >= automationInterval
      ) {
        next = { ...autoPurchase(next), automationTimer: 0 };
      }
      return next;
    });
  });

  const generateInsight = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const amount = derived.clickPower;
    sound.play("click");
    effects.floatText(`+${formatNumber(amount)}`, x, y - 10, "insight");
    effects.burst(x, y, "insight", 8);
    setState((previous) => {
      const clickAmount = getDerivedStats(previous).clickPower;
      return {
        ...previous,
        insight: previous.insight + clickAmount,
        lifetimeInsight: previous.lifetimeInsight + clickAmount,
        totalClicks: previous.totalClicks + 1,
      };
    });
  };

  const buyUpgrade = (id: UpgradeId) => {
    if (state.insight >= getUpgradeCost(state, id)) sound.play("buy");
    setState((previous) => {
      const cost = getUpgradeCost(previous, id);
      if (previous.insight < cost) return previous;
      return {
        ...previous,
        insight: previous.insight - cost,
        upgradeLevels: {
          ...previous.upgradeLevels,
          [id]: previous.upgradeLevels[id] + 1,
        },
      };
    });
  };

  const buyMinorResearch = (id: string) => {
    const research = RESEARCH_BY_ID[id];
    if (
      !research ||
      !isMinorResearchAvailable(state, id) ||
      state.insight < research.cost
    ) {
      return;
    }
    sound.play("unlock");
    effects.floatText(research.name, window.innerWidth / 2, window.innerHeight / 2, "unlock");
    effects.burst(window.innerWidth / 2, window.innerHeight / 2, "unlock", 14);
    setNotice(`${research.name} acquired: ${research.effect} x${research.multiplier.toFixed(2)}.`);
    setState((previous) => ({
      ...previous,
      insight: previous.insight - research.cost,
      purchasedMinorResearch: [...previous.purchasedMinorResearch, id],
    }));
  };

  const hirePersonnel = (id: PersonnelId) => {
    if (state.insight >= getPersonnelCost(state, id)) sound.play("buy");
    setState((previous) => {
      const cost = getPersonnelCost(previous, id);
      if (previous.insight < cost) return previous;
      return {
        ...previous,
        insight: previous.insight - cost,
        personnelLevels: {
          ...previous.personnelLevels,
          [id]: previous.personnelLevels[id] + 1,
        },
      };
    });
  };

  const unlockNode = (id: TechNodeId) => {
    if (
      !state.unlockedNodes.includes(id) &&
      canUnlockNode(state, id) &&
      state.insight >= TECH_TREE.find((node) => node.id === id)!.cost
    ) {
      sound.play("unlock");
      const node = TECH_TREE.find((candidate) => candidate.id === id)!;
      effects.celebrate(
        "Structure Unlocked",
        `${node.name} now generates ${formatNumber(node.complexityPerSecond)} Complexity/sec.`,
        "unlock",
        1900,
      );
      effects.burst(window.innerWidth / 2, window.innerHeight / 2, "unlock", 24);
      effects.shakeScreen("soft");
    }
    setState((previous) => {
      const node = TECH_TREE.find((candidate) => candidate.id === id)!;
      if (
        previous.unlockedNodes.includes(id) ||
        !canUnlockNode(previous, id) ||
        previous.insight < node.cost
      ) {
        return previous;
      }
      setNotice(`${node.name} unlocked: +${formatNumber(node.complexityPerSecond)} Complexity/sec.`);
      return {
        ...previous,
        insight: previous.insight - node.cost,
        unlockedNodes: [...previous.unlockedNodes, id],
      };
    });
  };

  const publishPaper = () => {
    const gain = getPaperGain(state);
    if (
      gain < 1 ||
      !window.confirm(`Publish this run for ${gain} Citations? Lower-layer progress will reset.`)
    ) {
      return;
    }
    setState((previous) => {
      const fresh = createInitialState();
      return {
        ...fresh,
        lifetimeInsight: previous.lifetimeInsight,
        lifetimeComplexity: previous.lifetimeComplexity,
        citations: previous.citations + gain,
        academicLegacy: previous.academicLegacy,
        legacyUpgradeLevels: previous.legacyUpgradeLevels,
        discoveredEquations: previous.discoveredEquations,
        unlockedAchievements: previous.unlockedAchievements,
        millenniumProgress: previous.millenniumProgress,
        completedMillenniumProblems: previous.completedMillenniumProblems,
        completedChallenges: previous.completedChallenges,
        totalClicks: previous.totalClicks,
        timePlayed: previous.timePlayed,
        paperCount: previous.paperCount + 1,
        fieldCount: previous.fieldCount,
        highestIps: previous.highestIps,
      };
    });
    sound.play("prestige");
    effects.celebrate(
      "Paper Published",
      `+${formatNumber(gain)} Citations. The next proof begins.`,
      "prestige",
      2800,
    );
    effects.burst(window.innerWidth / 2, window.innerHeight / 2, "prestige", 44);
    effects.shakeScreen("strong");
    setNotice(`Paper published. Your work earned ${gain} Citations.`);
  };

  const establishField = () => {
    const gain = getFieldGain(state);
    if (
      gain < 1 ||
      !window.confirm(`Establish a new field for ${gain} Academic Legacy? Citations and lower progress will reset.`)
    ) {
      return;
    }
    setState((previous) => {
      const fresh = createInitialState();
      return {
        ...fresh,
        lifetimeInsight: previous.lifetimeInsight,
        lifetimeComplexity: previous.lifetimeComplexity,
        academicLegacy: previous.academicLegacy + gain,
        legacyUpgradeLevels: previous.legacyUpgradeLevels,
        discoveredEquations: previous.discoveredEquations,
        unlockedAchievements: previous.unlockedAchievements,
        millenniumProgress: previous.millenniumProgress,
        completedMillenniumProblems: previous.completedMillenniumProblems,
        completedChallenges: previous.completedChallenges,
        totalClicks: previous.totalClicks,
        timePlayed: previous.timePlayed,
        paperCount: previous.paperCount,
        fieldCount: previous.fieldCount + 1,
        highestIps: previous.highestIps,
      };
    });
    sound.play("prestige");
    effects.celebrate(
      "New Field Established",
      `+${formatNumber(gain)} Academic Legacy.`,
      "prestige",
      3200,
    );
    effects.burst(window.innerWidth / 2, window.innerHeight / 2, "prestige", 56);
    effects.shakeScreen("strong");
    setNotice(`A new mathematical field is born. +${gain} Academic Legacy.`);
  };

  const buyLegacy = (id: LegacyUpgradeId) => {
    if (state.academicLegacy >= getLegacyUpgradeCost(state, id)) sound.play("unlock");
    setState((previous) => {
      const upgrade = LEGACY_BY_ID[id];
      const cost = getLegacyUpgradeCost(previous, id);
      if (
        previous.academicLegacy < cost ||
        previous.legacyUpgradeLevels[id] >= upgrade.maxLevel
      ) {
        return previous;
      }
      return {
        ...previous,
        academicLegacy: previous.academicLegacy - cost,
        legacyUpgradeLevels: {
          ...previous.legacyUpgradeLevels,
          [id]: previous.legacyUpgradeLevels[id] + 1,
        },
      };
    });
  };

  const contributeToProblem = (id: string) => {
    sound.play("buy");
    setState((previous) => {
      const problem = MILLENNIUM_PROBLEMS.find((item) => item.id === id)!;
      if (
        previous.completedMillenniumProblems.includes(id) ||
        previous.lifetimeComplexity < problem.complexityRequired
      ) {
        return previous;
      }
      const contribution = Math.max(1, previous.insight * 0.1);
      const progress = Math.min(
        problem.insightRequired,
        (previous.millenniumProgress[id] ?? 0) + contribution,
      );
      const complete = progress >= problem.insightRequired;
      if (complete) {
        setNotice(`${problem.name} solved. All production permanently doubled.`);
        sound.play("prestige");
        effects.celebrate(
          "Millennium Problem Solved",
          problem.name,
          "milestone",
          3600,
        );
        effects.burst(window.innerWidth / 2, window.innerHeight / 2, "milestone", 64);
        effects.shakeScreen("strong");
      }
      return {
        ...previous,
        insight: Math.max(0, previous.insight - contribution),
        millenniumProgress: { ...previous.millenniumProgress, [id]: progress },
        completedMillenniumProblems: complete
          ? [...previous.completedMillenniumProblems, id]
          : previous.completedMillenniumProblems,
      };
    });
  };

  const startChallenge = (id: string) => {
    const challenge = CHALLENGE_BY_ID[id];
    if (
      state.activeChallenge ||
      state.completedChallenges.includes(id) ||
      !window.confirm(
        `Begin ${challenge.name}? Current lower-layer progress will reset and ${challenge.restriction.toLowerCase()}.`,
      )
    ) {
      return;
    }
    setState((previous) => {
      const fresh = createInitialState();
      return {
        ...fresh,
        lifetimeInsight: previous.lifetimeInsight,
        lifetimeComplexity: previous.lifetimeComplexity,
        citations: previous.citations,
        academicLegacy: previous.academicLegacy,
        legacyUpgradeLevels: previous.legacyUpgradeLevels,
        discoveredEquations: previous.discoveredEquations,
        unlockedAchievements: previous.unlockedAchievements,
        millenniumProgress: previous.millenniumProgress,
        completedMillenniumProblems: previous.completedMillenniumProblems,
        completedChallenges: previous.completedChallenges,
        activeChallenge: id,
        totalClicks: previous.totalClicks,
        timePlayed: previous.timePlayed,
        paperCount: previous.paperCount,
        fieldCount: previous.fieldCount,
        highestIps: previous.highestIps,
      };
    });
    sound.play("prestige");
    setNotice(`${challenge.name} has begun.`);
  };

  const abandonChallenge = () => {
    if (!state.activeChallenge || !window.confirm("Abandon this challenge run?")) return;
    setState((previous) => ({ ...previous, activeChallenge: null }));
    setNotice("Challenge abandoned. Normal production restored.");
  };

  const resetGame = () => {
    if (!window.confirm("Erase all Asymptote progress? This cannot be undone.")) return;
    localStorage.removeItem(SAVE_KEY);
    setState(createInitialState());
    setNotice("A fresh proof begins.");
  };

  return (
    <div className={`app-shell ${effects.shake ? `screen-shake-${effects.shake}` : ""}`}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <VisualEffects
        floatingTexts={effects.floatingTexts}
        bursts={effects.bursts}
        celebration={effects.celebration}
      />
      <div className="pixel-scanlines" />
      <Header
        state={state}
        derived={derived}
        onSave={() => {
          save(true);
          sound.play("save");
        }}
        onReset={resetGame}
        soundEnabled={sound.enabled}
        soundVolume={sound.volume}
        onToggleSound={sound.toggle}
        onVolumeChange={sound.setVolume}
      />
      <main>
        <GraphVisualizer state={state} derived={derived} onGenerateInsight={generateInsight} />
        <nav className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={activeTab === tab.id ? "active" : ""}
              onClick={() => {
                sound.play("tab");
                setActiveTab(tab.id);
              }}
            >
              <span><img src={tab.icon} alt="" /></span>
              {tab.label}
              {tab.id === "library" && (
                <small>{state.unlockedAchievements.length + state.discoveredEquations.length}</small>
              )}
            </button>
          ))}
        </nav>
        <div className="tab-content">
          {activeTab === "upgrades" && (
            <UpgradePanel
              state={state}
              derived={derived}
              onBuyUpgrade={buyUpgrade}
              onBuyMinorResearch={buyMinorResearch}
              onHirePersonnel={hirePersonnel}
              onToggleAutomation={() =>
                {
                  sound.play("tab");
                  setState((previous) => ({
                    ...previous,
                    automationEnabled:
                      previous.personnelLevels.researchInstitutes > 0
                        ? !previous.automationEnabled
                        : false,
                  }));
                }
              }
            />
          )}
          {activeTab === "tech" && <TechTree state={state} onUnlock={unlockNode} />}
          {activeTab === "rebirth" && (
            <RebirthPanel
              state={state}
              onPublish={publishPaper}
              onEstablishField={establishField}
              onBuyLegacy={buyLegacy}
            />
          )}
          {activeTab === "library" && <LibraryPanel state={state} />}
          {activeTab === "endgame" && (
            <EndgamePanel
              state={state}
              onContribute={contributeToProblem}
              onStartChallenge={startChallenge}
              onAbandonChallenge={abandonChallenge}
            />
          )}
          {activeTab === "stats" && <StatsPanel state={state} derived={derived} />}
        </div>
      </main>
      {notice && <div className="toast">{notice}</div>}
      <footer>
        <span>ASYMPTOTE // LOCAL RESEARCH ENVIRONMENT</span>
        <span>{ACHIEVEMENTS.length} achievements encoded</span>
      </footer>
    </div>
  );
}

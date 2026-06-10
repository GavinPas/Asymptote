import { useEffect, useMemo, useRef, useState } from "react";
import type { DerivedStats, GameState } from "../types";
import { formatNumber } from "../utils/formatNumber";

interface GraphVisualizerProps {
  state: GameState;
  derived: DerivedStats;
  onGenerateInsight: (event: React.MouseEvent<HTMLElement>) => void;
}

interface MarketSample {
  value: number;
  delta: number;
}

const SAMPLE_COUNT = 72;

function seedMarket(value: number): MarketSample[] {
  const baseline = Math.max(1, value);
  return Array.from({ length: SAMPLE_COUNT }, (_, index) => {
    const progress = index / (SAMPLE_COUNT - 1);
    const seededValue =
      baseline * (0.93 + progress * 0.07) +
      Math.sin(index * 0.55) * baseline * 0.002;
    return {
      value: seededValue,
      delta: index === 0 ? 0 : baseline * 0.001,
    };
  });
}

function useInsightMarket(insight: number) {
  const insightRef = useRef(insight);
  const lastSampleRef = useRef(insight);
  const [samples, setSamples] = useState<MarketSample[]>(() =>
    seedMarket(insight),
  );

  useEffect(() => {
    insightRef.current = insight;
  }, [insight]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const value = insightRef.current;
      const delta = value - lastSampleRef.current;
      lastSampleRef.current = value;
      setSamples((current) => [...current.slice(-(SAMPLE_COUNT - 1)), { value, delta }]);
    }, 260);
    return () => window.clearInterval(interval);
  }, []);

  return samples;
}

function shapePoint(
  stage: DerivedStats["graphStage"],
  index: number,
  total: number,
  complexity: number,
) {
  const progress = index / Math.max(1, total - 1);
  const phase = progress * Math.PI * 2;

  if (stage === "polynomial") {
    return {
      x: 0,
      y: (progress - 0.5) ** 2 * -13 + 3,
    };
  }
  if (stage === "sine") {
    return {
      x: 0,
      y:
        Math.sin(phase * (2.4 + complexity * 0.08)) * 8 +
        Math.sin(phase * 5.2) * 2,
    };
  }
  if (stage === "complex") {
    return {
      x:
        Math.sin(phase * (3.2 + complexity * 0.06)) *
        (4 + Math.min(7, complexity)),
      y:
        Math.cos(phase * (3.2 + complexity * 0.06)) *
          (8 + Math.min(10, complexity)) +
        Math.sin(phase * 7) * 3,
    };
  }
  return {
    x: 0,
    y: Math.sin(phase * 1.7) * 1.4,
  };
}

function createMarketGeometry(
  samples: MarketSample[],
  stage: DerivedStats["graphStage"],
  complexity: number,
) {
  const values = samples.map((sample) => Math.log10(1 + Math.max(0, sample.value)));
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = Math.max(0.006, maximum - minimum);
  const points = samples.map((sample, index) => {
    const normalized = (values[index] - minimum) / range;
    const shape = shapePoint(stage, index, samples.length, complexity);
    return {
      x: 8 + (index / (samples.length - 1)) * 304 + shape.x,
      y: 158 - normalized * 132 + shape.y,
      delta: sample.delta,
    };
  });
  const path = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"}${point.x.toFixed(2)},${point.y.toFixed(2)}`,
    )
    .join(" ");
  const areaPath = `${path} L312,174 L8,174 Z`;
  return { points, path, areaPath };
}

export function GraphVisualizer({
  state,
  derived,
  onGenerateInsight,
}: GraphVisualizerProps) {
  const samples = useInsightMarket(state.insight);
  const geometry = useMemo(
    () =>
      createMarketGeometry(
        samples,
        derived.graphStage,
        derived.graphComplexity,
      ),
    [samples, derived.graphStage, derived.graphComplexity],
  );
  const latest = samples[samples.length - 1];
  const previous = samples[samples.length - 2];
  const recentChange = latest.value - samples[Math.max(0, samples.length - 12)].value;
  const recentPercent =
    samples[Math.max(0, samples.length - 12)].value > 0
      ? (recentChange / samples[Math.max(0, samples.length - 12)].value) * 100
      : 0;
  const movementThreshold = Math.max(0.001, derived.insightPerSecond * 0.02);
  const recentSpend = [...samples.slice(-4)]
    .reverse()
    .find((sample) => sample.delta < -movementThreshold);
  const direction =
    recentSpend
      ? "down"
      : latest.delta > movementThreshold
      ? "up"
      : "flat";
  const directionDelta = recentSpend?.delta ?? latest.delta;
  const latestPoint = geometry.points[geometry.points.length - 1];

  const stageName = {
    linear: "Linear Market",
    polynomial: "Polynomial Market",
    sine: "Dynamic Market",
    complex: "Complex Market Field",
  }[derived.graphStage];

  return (
    <section
      className={`graph-card graph-${derived.graphStage} market-${direction}`}
      onClick={onGenerateInsight}
    >
      <div className="graph-heading">
        <div>
          <span className="eyebrow">LIVE INSIGHT MARKET // ROLLING HISTORY</span>
          <h2>{stageName}</h2>
        </div>
        <div className={`market-ticker ticker-${direction}`}>
          <img src="./assets/icons/insight.png" alt="" />
          <div>
            <span>Current valuation</span>
            <strong>{formatNumber(state.insight)}</strong>
            <small>
              {recentChange >= 0 ? "+" : ""}
              {formatNumber(recentChange)} ({recentPercent >= 0 ? "+" : ""}
              {recentPercent.toFixed(2)}%)
            </small>
          </div>
        </div>
      </div>

      <div className="graph-stage">
        <svg viewBox="0 0 320 180" preserveAspectRatio="none" aria-label={stageName}>
          <defs>
            <linearGradient id="graphGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#74f7d0" />
              <stop offset="50%" stopColor="#7c8cff" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
            <linearGradient id="marketArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#74f7d0" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#74f7d0" stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g className="grid-lines">
            {Array.from({ length: 9 }, (_, index) => (
              <line key={`v-${index}`} x1={index * 40} y1="0" x2={index * 40} y2="180" />
            ))}
            {Array.from({ length: 6 }, (_, index) => (
              <line key={`h-${index}`} x1="0" y1={index * 36} x2="320" y2={index * 36} />
            ))}
          </g>
          <path className="market-area" d={geometry.areaPath} />
          <path className="graph-shadow" d={geometry.path} />
          <path className="graph-line" d={geometry.path} filter="url(#glow)" />
          {derived.graphStage === "complex" && (
            <path
              className="graph-line echo"
              d={geometry.path}
              transform="translate(0 5)"
            />
          )}
          <line
            className="market-current-line"
            x1="0"
            x2="320"
            y1={latestPoint.y}
            y2={latestPoint.y}
          />
          <circle
            className={`market-current-point point-${direction}`}
            cx={latestPoint.x}
            cy={latestPoint.y}
            r="3"
          />
          {geometry.points.map(
            (point, index) =>
              point.delta < -Math.max(0.001, derived.insightPerSecond * 0.05) && (
                <rect
                  className="spend-marker"
                  key={`spend-${index}`}
                  x={point.x - 1.5}
                  y={point.y - 1.5}
                  width="3"
                  height="3"
                />
              ),
          )}
        </svg>
        <div className="market-axis-label axis-high">HIGH</div>
        <div className="market-axis-label axis-low">LOW</div>
        <div className={`market-status status-${direction}`}>
          {direction === "up"
            ? "GAINING INSIGHT"
            : direction === "down"
              ? `SPEND DETECTED -${formatNumber(Math.abs(directionDelta))}`
              : "MARKET STEADY"}
        </div>
        <div className="graph-orbit orbit-one" />
        <div className="graph-orbit orbit-two" />
      </div>

      <div className="graph-controls">
        <div className="formula-readout">
          <span>Market velocity</span>
          <strong>
            {latest.value - previous.value >= 0 ? "+" : ""}
            {formatNumber(latest.value - previous.value)}
          </strong>
          <small>Income pushes upward. Spending shifts the structure down.</small>
        </div>
        <button className="insight-button">
          <span>d/dx</span>
          <strong>Derive Insight</strong>
          <small>+{formatNumber(derived.clickPower)} Insight</small>
        </button>
        <div className="formula-readout right">
          <span>Mathematical modulation</span>
          <strong>{derived.graphStage.toUpperCase()}</strong>
          <small>{state.unlockedNodes.length} mathematical structures active</small>
        </div>
      </div>
    </section>
  );
}

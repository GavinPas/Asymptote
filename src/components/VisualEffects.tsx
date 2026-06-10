import type {
  CelebrationEffect,
  FloatingTextEffect,
  ParticleBurstEffect,
} from "../hooks/useVisualEffects";

interface VisualEffectsProps {
  floatingTexts: FloatingTextEffect[];
  bursts: ParticleBurstEffect[];
  celebration: CelebrationEffect | null;
}

export function VisualEffects({
  floatingTexts,
  bursts,
  celebration,
}: VisualEffectsProps) {
  return (
    <div className="effects-layer" aria-hidden="true">
      {floatingTexts.map((effect) => (
        <div
          className={`floating-number tone-${effect.tone}`}
          key={effect.id}
          style={{ left: effect.x, top: effect.y }}
        >
          {effect.text}
        </div>
      ))}

      {bursts.map((burst) => (
        <div
          className={`particle-burst tone-${burst.tone}`}
          key={burst.id}
          style={{ left: burst.x, top: burst.y }}
        >
          {burst.particles.map((particle, index) => (
            <i
              key={index}
              style={
                {
                  "--angle": `${particle.angle}deg`,
                  "--distance": `${particle.distance}px`,
                  "--delay": `${particle.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      ))}

      {celebration && (
        <div className={`celebration-overlay tone-${celebration.tone}`}>
          <div className="celebration-rays" />
          <div className="celebration-core">
            <span>EVENT // {celebration.tone}</span>
            <strong>{celebration.title}</strong>
            <small>{celebration.subtitle}</small>
          </div>
        </div>
      )}
    </div>
  );
}

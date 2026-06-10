import { useCallback, useRef, useState } from "react";

export type EffectTone = "insight" | "complexity" | "unlock" | "prestige" | "milestone";

export interface FloatingTextEffect {
  id: number;
  text: string;
  x: number;
  y: number;
  tone: EffectTone;
}

export interface ParticleBurstEffect {
  id: number;
  x: number;
  y: number;
  tone: EffectTone;
  particles: Array<{ angle: number; distance: number; delay: number }>;
}

export interface CelebrationEffect {
  id: number;
  title: string;
  subtitle: string;
  tone: EffectTone;
}

export function useVisualEffects() {
  const idRef = useRef(0);
  const [floatingTexts, setFloatingTexts] = useState<FloatingTextEffect[]>([]);
  const [bursts, setBursts] = useState<ParticleBurstEffect[]>([]);
  const [celebration, setCelebration] = useState<CelebrationEffect | null>(null);
  const [shake, setShake] = useState<"soft" | "strong" | null>(null);

  const nextId = () => {
    idRef.current += 1;
    return idRef.current;
  };

  const floatText = useCallback(
    (text: string, x: number, y: number, tone: EffectTone = "insight") => {
      const id = nextId();
      setFloatingTexts((current) => [...current.slice(-14), { id, text, x, y, tone }]);
      window.setTimeout(
        () => setFloatingTexts((current) => current.filter((effect) => effect.id !== id)),
        1100,
      );
    },
    [],
  );

  const burst = useCallback(
    (
      x: number,
      y: number,
      tone: EffectTone = "insight",
      count = 10,
    ) => {
      const id = nextId();
      const particles = Array.from({ length: count }, (_, index) => ({
        angle: (360 / count) * index + Math.random() * 18,
        distance: 28 + Math.random() * 54,
        delay: Math.random() * 0.08,
      }));
      setBursts((current) => [...current.slice(-7), { id, x, y, tone, particles }]);
      window.setTimeout(
        () => setBursts((current) => current.filter((effect) => effect.id !== id)),
        1000,
      );
    },
    [],
  );

  const celebrate = useCallback(
    (
      title: string,
      subtitle: string,
      tone: EffectTone = "milestone",
      duration = 2200,
    ) => {
      const id = nextId();
      setCelebration({ id, title, subtitle, tone });
      window.setTimeout(
        () =>
          setCelebration((current) => (current?.id === id ? null : current)),
        duration,
      );
    },
    [],
  );

  const shakeScreen = useCallback((strength: "soft" | "strong" = "soft") => {
    setShake(null);
    window.requestAnimationFrame(() => setShake(strength));
    window.setTimeout(() => setShake(null), strength === "strong" ? 650 : 360);
  }, []);

  return {
    floatingTexts,
    bursts,
    celebration,
    shake,
    floatText,
    burst,
    celebrate,
    shakeScreen,
  };
}

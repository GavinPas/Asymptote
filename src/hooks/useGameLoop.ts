import { useEffect, useRef } from "react";

export function useGameLoop(onTick: (deltaSeconds: number) => void) {
  const callbackRef = useRef(onTick);

  useEffect(() => {
    callbackRef.current = onTick;
  }, [onTick]);

  useEffect(() => {
    let frameId = 0;
    let previous = performance.now();
    let accumulated = 0;

    const frame = (now: number) => {
      const deltaSeconds = Math.min((now - previous) / 1000, 0.5);
      previous = now;
      accumulated += deltaSeconds;
      if (accumulated >= 0.1) {
        callbackRef.current(accumulated);
        accumulated = 0;
      }
      frameId = requestAnimationFrame(frame);
    };

    frameId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(frameId);
  }, []);
}

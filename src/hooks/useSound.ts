import { useCallback, useRef, useState } from "react";

export type SoundId =
  | "click"
  | "buy"
  | "unlock"
  | "tab"
  | "save"
  | "prestige"
  | "discovery";

const SOUND_KEY = "asymptote-sound-v1";

interface SoundSettings {
  enabled: boolean;
  volume: number;
}

function loadSettings(): SoundSettings {
  try {
    const saved = JSON.parse(localStorage.getItem(SOUND_KEY) ?? "");
    return {
      enabled: saved.enabled ?? true,
      volume: saved.volume ?? 0.45,
    };
  } catch {
    return { enabled: true, volume: 0.45 };
  }
}

export function useSound() {
  const [settings, setSettings] = useState<SoundSettings>(loadSettings);
  const contextRef = useRef<AudioContext | null>(null);

  const updateSettings = useCallback((next: SoundSettings) => {
    setSettings(next);
    localStorage.setItem(SOUND_KEY, JSON.stringify(next));
  }, []);

  const tone = useCallback(
    (
      frequency: number,
      start: number,
      duration: number,
      type: OscillatorType = "square",
      gain = 0.12,
    ) => {
      if (!settings.enabled || settings.volume <= 0) return;
      const AudioContextClass =
        window.AudioContext ??
        (window as typeof window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return;

      const context = contextRef.current ?? new AudioContextClass();
      contextRef.current = context;
      const oscillator = context.createOscillator();
      const amplifier = context.createGain();
      const now = context.currentTime + start;

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, now);
      amplifier.gain.setValueAtTime(gain * settings.volume, now);
      amplifier.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(amplifier);
      amplifier.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + duration);
    },
    [settings.enabled, settings.volume],
  );

  const play = useCallback(
    (sound: SoundId) => {
      const notes: Record<SoundId, Array<[number, number, number, OscillatorType?, number?]>> = {
        click: [[620, 0, 0.045, "square", 0.08]],
        buy: [
          [330, 0, 0.07],
          [495, 0.055, 0.09],
        ],
        unlock: [
          [392, 0, 0.1],
          [523, 0.08, 0.1],
          [784, 0.16, 0.18],
        ],
        tab: [[220, 0, 0.05, "triangle", 0.07]],
        save: [
          [520, 0, 0.07, "sine"],
          [780, 0.07, 0.12, "sine"],
        ],
        prestige: [
          [196, 0, 0.18, "sawtooth"],
          [294, 0.12, 0.18, "sawtooth"],
          [440, 0.24, 0.28, "square"],
        ],
        discovery: [
          [659, 0, 0.1, "square"],
          [831, 0.08, 0.1, "square"],
          [988, 0.16, 0.2, "square"],
        ],
      };
      notes[sound].forEach((note) => tone(...note));
    },
    [tone],
  );

  return {
    enabled: settings.enabled,
    volume: settings.volume,
    play,
    toggle: () => updateSettings({ ...settings, enabled: !settings.enabled }),
    setVolume: (volume: number) => updateSettings({ ...settings, volume }),
  };
}

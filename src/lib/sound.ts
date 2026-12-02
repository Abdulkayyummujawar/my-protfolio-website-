"use client";

import { useCallback } from "react";
import { useDesktop } from "@/store/desktop";

type SoundKind = "click" | "open" | "close" | "pet";

let context: AudioContext | null = null;

const tone: Record<SoundKind, { frequency: number; decay: number; gain: number }> = {
  click: { frequency: 560, decay: 0.09, gain: 0.035 },
  open: { frequency: 420, decay: 0.14, gain: 0.045 },
  close: { frequency: 280, decay: 0.12, gain: 0.035 },
  pet: { frequency: 720, decay: 0.16, gain: 0.04 },
};

function play(kind: SoundKind) {
  if (typeof window === "undefined") return;
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    const now = context.currentTime;
    const spec = tone[kind];
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(spec.frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(spec.frequency * 0.82, now + spec.decay);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(spec.gain, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + spec.decay + 0.05);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + spec.decay + 0.06);
  } catch {
    /* Audio is a progressive enhancement. */
  }
}

export function useUiSound() {
  const sound = useDesktop((state) => state.sound);
  return useCallback(
    (kind: SoundKind = "click") => {
      if (sound) play(kind);
    },
    [sound],
  );
}

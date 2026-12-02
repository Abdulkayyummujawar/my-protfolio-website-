"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MochiSprite } from "@/components/mochi/MochiSprite";
import {
  MOCHI_HEIGHT,
  MOCHI_WIDTH,
  useMochiPhysics,
  type MochiMode,
} from "@/components/mochi/useMochiPhysics";
import { useDesktop } from "@/store/desktop";
import type { SceneId } from "@/lib/sections";
import { cn } from "@/lib/utils";

const SPEECH: Partial<Record<MochiMode, string>> = {
  happy: "purrrr",
  surprised: "!",
  sleep: "zzz",
  play: "ball!",
  wave: "bye!",
  type: "tap tap",
  stretch: "mmh",
};

export function MochiLayer({
  scene,
  compact = false,
  className,
}: {
  scene: SceneId;
  compact?: boolean;
  className?: string;
}) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const sound = useDesktop((state) => state.sound);
  const motionEnabled = useDesktop((state) => state.motionEnabled);
  const reduced = !motionEnabled;
  const sendMochi = useDesktop((state) => state.sendMochi);
  const petCount = useDesktop((state) => state.petCount);
  const [blip, setBlip] = useState(false);
  const blipTimer = useRef(0);

  const { rootRef, shadowRef, mode, dragging, hearts, dust, handlers } = useMochiPhysics({
    enabled: true,
    reduced,
    roam: isDesktop && !compact,
    scene,
    onPet: () => sendMochi("pet"),
  });

  useEffect(() => {
    if (petCount === 0) return;
    if (!sound) return;
    try {
      const context = new AudioContext();
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(760, now);
      oscillator.frequency.exponentialRampToValueAtTime(980, now + 0.12);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.03, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.22);
      setTimeout(() => void context.close(), 500);
    } catch {
      /* sound is optional */
    }
  }, [petCount, sound]);

  useEffect(() => {
    if (!SPEECH[mode]) return;
    setBlip(true);
    window.clearTimeout(blipTimer.current);
    blipTimer.current = window.setTimeout(() => setBlip(false), 1800);
    return () => window.clearTimeout(blipTimer.current);
  }, [mode]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "mochi fixed left-0 z-[46] select-none",
        compact ? "scale-[0.82] origin-bottom-left" : "",
        className,
      )}
      style={{
        bottom: compact ? 8 : 58,
        width: MOCHI_WIDTH,
        height: MOCHI_HEIGHT,
      }}
      role="button"
      tabIndex={0}
      aria-label="Mochi.exe — the pixel cat mascot. Click or press Enter to pet, drag to move."
      aria-describedby="mochi-status"
      {...handlers}
    >
      <span id="mochi-status" className="sr-only">
        Mochi is currently {mode}
        {dragging ? " and being carried" : ""}.
      </span>

      {/* Contact shadow tracks height off the ground. */}
      <div
        ref={shadowRef}
        className="pointer-events-none absolute left-1/2 bottom-[2px] h-[8px] w-[76px] -translate-x-1/2 rounded-[50%] bg-black blur-[3px]"
        style={{ opacity: 0.45 }}
        aria-hidden="true"
      />

      {blip ? (
        <div
          className="pointer-events-none absolute left-1/2 top-1 -translate-x-1/2 border border-sage/25 bg-void/90 px-2 py-1 font-mono text-[10px] text-sage/80"
          aria-hidden="true"
        >
          {SPEECH[mode]}
        </div>
      ) : null}

      {hearts > 0 ? (
        <div
          key={hearts}
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
          aria-hidden="true"
        >
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              className="absolute block text-[13px] text-sunset"
              style={{
                left: `${index * 9 - 9}px`,
                animation: `heart-rise 1.5s ease-out ${index * 0.12}s forwards`,
              }}
            >
              ♥
            </span>
          ))}
        </div>
      ) : null}

      {dust > 0 ? (
        <div key={dust} className="pointer-events-none absolute bottom-0 left-1/2" aria-hidden="true">
          {[0, 1, 2, 3].map((index) => (
            <span
              key={index}
              className="absolute block h-[3px] w-[3px] bg-cream/40"
              style={{
                left: `${index * 7 - 12}px`,
                animation: `dust-puff 0.55s ease-out ${index * 0.03}s forwards`,
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        className="relative h-full w-full"
        style={{
          willChange: "transform",
          transform: `scaleX(${dragging ? 1 : 1})`,
        }}
      >
        <MochiSprite mode={mode} />
      </div>
    </div>
  );
}

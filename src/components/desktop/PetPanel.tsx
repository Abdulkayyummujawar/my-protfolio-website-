"use client";

import { Heart, Moon, PawPrint, Play, X } from "lucide-react";
import { MochiSprite } from "@/components/mochi/MochiSprite";
import { useDesktop } from "@/store/desktop";
import { useUiSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const PHRASES = [
  "I have reviewed your portfolio. Very retro.",
  "Do not touch the keyboard. That is my job.",
  "I am not a bug. I am a feature.",
  "BitBoundPay agents do not pet me. You can.",
];

export function PetPanel({ mobile = false }: { mobile?: boolean }) {
  const open = useDesktop((state) => state.petOpen);
  const setPetOpen = useDesktop((state) => state.setPetOpen);
  const sendMochi = useDesktop((state) => state.sendMochi);
  const petCount = useDesktop((state) => state.petCount);
  const sound = useDesktop((state) => state.sound);
  const toggleSound = useDesktop((state) => state.toggleSound);
  const motionEnabled = useDesktop((state) => state.motionEnabled);
  const toggleMotion = useDesktop((state) => state.toggleMotion);
  const play = useUiSound();

  if (!open) return null;

  const act = (kind: "pet" | "play" | "sleep") => {
    play(kind === "pet" ? "pet" : "click");
    sendMochi(kind);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Mochi.exe control panel"
      className={cn(
        "window-shell fixed z-[70] border border-sage/30 bg-[#0d1511]/97 backdrop-blur-md",
        mobile
          ? "inset-x-3 bottom-3"
          : "bottom-[68px] right-4 w-[300px]",
      )}
    >
      <div className="flex items-center gap-2 border-b border-sage/20 bg-sage/[0.06] px-2.5 py-2">
        <PawPrint className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
        <span className="font-label text-[9px] uppercase tracking-[0.16em] text-cream/75">
          MOCHI.exe
        </span>
        <span className="mono-label ml-auto text-cream/25">companion</span>
        <button
          type="button"
          onClick={() => setPetOpen(false)}
          aria-label="Close Mochi panel"
          className="flex h-6 w-6 items-center justify-center text-cream/40 transition-colors hover:bg-sunset/15 hover:text-sunset"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex gap-3 p-3">
        <div className="relative h-[92px] w-[108px] shrink-0 overflow-hidden border border-sage/15 bg-[radial-gradient(circle_at_50%_75%,rgba(23,34,27,0.9),rgba(7,11,9,1))]">
          <div className="absolute inset-x-0 bottom-0 flex justify-center pb-1">
            <div className="h-2 w-16 rounded-[50%] bg-black/50 blur-[2px]" aria-hidden="true" />
          </div>
          <div className="relative h-full w-full p-1">
            <MochiSprite mode="happy" />
          </div>
          <div className="scanlines absolute inset-0 opacity-20" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10.5px] leading-relaxed text-cream/60">
            {PHRASES[petCount % PHRASES.length]}
          </p>
          <dl className="mt-2 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <dt className="mono-label text-cream/30">Mood</dt>
              <dd className="font-mono text-[10px] text-sage">mischievous</dd>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <dt className="mono-label text-cream/30">Pets</dt>
              <dd className="font-mono text-[10px] text-cream/70">{petCount}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 px-3 pb-3">
        {[
          { kind: "pet" as const, label: "Pet", icon: Heart },
          { kind: "play" as const, label: "Play", icon: Play },
          { kind: "sleep" as const, label: "Sleep", icon: Moon },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.kind}
              type="button"
              onClick={() => act(item.kind)}
              className="flex flex-col items-center gap-1.5 border border-sage/20 bg-sage/[0.04] py-2 font-label text-[8px] uppercase tracking-[0.14em] text-cream/60 transition-colors hover:border-sage/50 hover:bg-sage/10 hover:text-cream"
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-sage/10 px-3 py-1.5">
        <span className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/25">
          drag the cat to move it
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionEnabled}
            className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/35 transition-colors hover:text-sage"
          >
            motion {motionEnabled ? "on" : "off"}
          </button>
          <span className="h-2 w-px bg-sage/20" aria-hidden="true" />
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={sound}
            className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/35 transition-colors hover:text-sage"
          >
            sound {sound ? "on" : "off"}
          </button>
        </div>
      </div>
    </div>
  );
}

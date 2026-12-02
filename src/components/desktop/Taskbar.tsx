"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX, Power, PawPrint, SquareTerminal } from "lucide-react";
import { SECTIONS, SCENES } from "@/lib/sections";
import { useDesktop } from "@/store/desktop";
import { useUiSound } from "@/lib/sound";
import { useMusic } from "@/lib/song";
import { formatClock, formatDay } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function Taskbar() {
  const order = useDesktop((state) => state.order);
  const windows = useDesktop((state) => state.windows);
  const active = useDesktop((state) => state.active);
  const scene = useDesktop((state) => state.scene);
  const sound = useDesktop((state) => state.sound);
  const petOpen = useDesktop((state) => state.petOpen);
  const focus = useDesktop((state) => state.focus);
  const open = useDesktop((state) => state.open);
  const toggleSound = useDesktop((state) => state.toggleSound);
  const toggleMotion = useDesktop((state) => state.toggleMotion);
  const motionEnabled = useDesktop((state) => state.motionEnabled);
  const setPetOpen = useDesktop((state) => state.setPetOpen);
  const play = useUiSound();
  const { musicOn, toggle: toggleMusic } = useMusic();

  const [now, setNow] = useState<Date | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [menuOpen]);

  const running = order.filter((id) => windows[id]);

  return (
    <div
      className="absolute inset-x-0 bottom-0 z-50 flex h-14 items-stretch border-t border-sage/20 bg-[#0b120e]/95 backdrop-blur-md"
      role="contentinfo"
      aria-label="Taskbar"
    >
      <div ref={menuRef} className="relative flex items-stretch">
        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          className={cn(
            "group flex items-center gap-2.5 border-r border-sage/15 px-4 transition-colors",
            menuOpen ? "bg-sage/15" : "hover:bg-sage/10",
          )}
        >
          <span className="flex h-6 w-6 items-center justify-center border border-sage/40 bg-sage/10">
            <Power className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          </span>
          <span className="hidden font-label text-[9px] uppercase tracking-[0.2em] text-cream/80 sm:block">
            A.D. MUJAWAR
          </span>
        </button>

        {menuOpen ? (
          <div
            role="menu"
            aria-label="System menu"
            className="panel window-shell absolute bottom-full left-0 mb-1 w-[240px] p-1.5"
          >
            <p className="mono-label px-2 pb-1.5 pt-1 text-cream/25">System</p>
            {[
              {
                label: "Open terminal",
                icon: SquareTerminal,
                run: () => {
                  open("terminal");
                },
              },
              {
                label: "Mochi control panel",
                icon: PawPrint,
                run: () => setPetOpen(true),
              },
              {
                label: sound ? "Sound: on" : "Sound: off",
                icon: sound ? Volume2 : VolumeX,
                run: () => toggleSound(),
              },
              {
                label: motionEnabled ? "Mochi motion: on" : "Mochi motion: off",
                icon: PawPrint,
                run: () => toggleMotion(),
              },
              {
                label: musicOn ? "Theme music: on" : "Theme music: off",
                icon: Music,
                run: () => toggleMusic(),
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    play("click");
                    item.run();
                  }}
                  className="flex w-full items-center gap-2.5 px-2 py-2 text-left font-mono text-[11px] text-cream/65 transition-colors hover:bg-sage/10 hover:text-cream"
                >
                  <Icon className="h-3.5 w-3.5 text-sage/60" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
            <div className="hairline my-1" aria-hidden="true" />
            <p className="px-2 py-1 font-label text-[8px] uppercase tracking-[0.14em] text-cream/20">
              Belagavi · AI engineer
            </p>
          </div>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1.5">
        {running.length === 0 ? (
          <span className="hidden px-3 font-label text-[9px] uppercase tracking-[0.16em] text-cream/20 md:block">
            No windows open — pick an icon
          </span>
        ) : null}
        {running.map((id) => {
          const section = SECTIONS[id];
          const Icon = section.icon;
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                play("click");
                focus(id);
              }}
              aria-label={`Focus ${section.label} window`}
              className={cn(
                "flex h-9 shrink-0 items-center gap-2 border px-2.5 transition-colors",
                isActive
                  ? "border-sage/40 bg-sage/12 text-cream"
                  : "border-transparent text-cream/45 hover:border-sage/20 hover:bg-sage/[0.06] hover:text-cream/80",
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden font-label text-[8px] uppercase tracking-[0.12em] sm:block">
                {section.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="hidden items-center border-l border-sage/10 px-3 lg:flex">
        <span className="mono-label text-cream/25">
          {SCENES[scene].code} / {SCENES[scene].label}
        </span>
      </div>

      <div className="flex items-center gap-1 border-l border-sage/15 px-2">
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={musicOn ? "Turn theme music off" : "Play the theme music"}
          aria-pressed={musicOn}
          title="Original lo-fi theme"
          className={cn(
            "relative flex h-8 w-8 items-center justify-center transition-colors hover:bg-sage/10 hover:text-cream",
            musicOn ? "text-sage" : "text-cream/40",
          )}
        >
          <Music className="h-3.5 w-3.5" aria-hidden="true" />
          {musicOn ? (
            <span
              className="absolute right-1.5 top-1.5 h-1 w-1 animate-[soft-pulse_2s_ease-in-out_infinite] bg-sage"
              aria-hidden="true"
            />
          ) : null}
        </button>
        <button
          type="button"
          onClick={() => {
            toggleSound();
            play("click");
          }}
          aria-label={sound ? "Turn sound off" : "Turn sound on"}
          aria-pressed={sound}
          className="flex h-8 w-8 items-center justify-center text-cream/40 transition-colors hover:bg-sage/10 hover:text-cream"
        >
          {sound ? (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setPetOpen(!petOpen)}
          aria-label="Open Mochi control panel"
          aria-expanded={petOpen}
          className={cn(
            "flex h-8 w-8 items-center justify-center transition-colors hover:bg-sage/10 hover:text-cream",
            petOpen ? "text-sage" : "text-cream/40",
          )}
        >
          <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex min-w-[86px] flex-col items-end justify-center border-l border-sage/15 px-3">
        <span className="font-mono text-[12px] tabular-nums text-cream/85">
          {now ? formatClock(now) : "--:--:--"}
        </span>
        <span className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/35">
          {now ? formatDay(now) : "—"}
        </span>
      </div>
    </div>
  );
}

"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Maximize2, Minus, X } from "lucide-react";
import { SECTIONS } from "@/lib/sections";
import { useDesktop, type WindowInstance } from "@/store/desktop";
import { useUiSound } from "@/lib/sound";
import { cn, clamp } from "@/lib/utils";

const TASKBAR = 64;
const RAIL = 108;

export function WindowFrame({
  win,
  children,
}: {
  win: WindowInstance;
  children: ReactNode;
}) {
  const focus = useDesktop((state) => state.focus);
  const move = useDesktop((state) => state.move);
  const minimize = useDesktop((state) => state.minimize);
  const close = useDesktop((state) => state.close);
  const toggleMaximize = useDesktop((state) => state.toggleMaximize);
  const active = useDesktop((state) => state.active === win.id);
  const play = useUiSound();

  const section = SECTIONS[win.id];
  const Icon = section.icon;
  const frameRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const rafRef = useRef(0);
  const [live, setLive] = useState<{ x: number; y: number } | null>(null);

  const position = live ?? { x: win.x, y: win.y };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (target.closest("button, a, input, textarea, select")) return;
    if (win.maximized) return;
    focus(win.id);
    const header = event.currentTarget;
    header.setPointerCapture(event.pointerId);
    dragRef.current = {
      px: event.clientX,
      py: event.clientY,
      x: win.x,
      y: win.y,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const next = {
      x: clamp(
        drag.x + (event.clientX - drag.px),
        RAIL,
        Math.max(RAIL, window.innerWidth - win.w - 12),
      ),
      y: clamp(
        drag.y + (event.clientY - drag.py),
        8,
        Math.max(8, window.innerHeight - win.h - TASKBAR),
      ),
    };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => setLive(next));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const header = event.currentTarget;
    if (header.hasPointerCapture(event.pointerId)) header.releasePointerCapture(event.pointerId);
    dragRef.current = null;
    cancelAnimationFrame(rafRef.current);
    if (live) {
      move(win.id, live.x, live.y);
      setLive(null);
    }
  };

  const nudge = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (win.maximized) return;
    const step = event.shiftKey ? 32 : 8;
    const deltas: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const delta = deltas[event.key];
    if (!delta) return;
    event.preventDefault();
    move(
      win.id,
      clamp(win.x + delta[0], RAIL, Math.max(RAIL, window.innerWidth - win.w - 12)),
      clamp(win.y + delta[1], 8, Math.max(8, window.innerHeight - win.h - TASKBAR)),
    );
  };

  return (
    <motion.div
      ref={frameRef}
      role="dialog"
      aria-modal="false"
      aria-label={`${section.label} window`}
      tabIndex={-1}
      initial={{ opacity: 0, scale: 0.975, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: 6 }}
      transition={{ duration: 0.22, ease: [0.22, 0.8, 0.2, 1] }}
      onPointerDown={() => focus(win.id)}
      className={cn(
        "window-shell pointer-events-auto absolute flex flex-col overflow-hidden rounded-[2px] border bg-[#0d1511]/95 backdrop-blur-[3px]",
        active ? "border-sage/40" : "border-sage/15",
      )}
      style={
        win.maximized
          ? { left: 8, top: 8, right: 8, bottom: TASKBAR, width: "auto", height: "auto", zIndex: win.z }
          : {
              left: position.x,
              top: position.y,
              width: win.w,
              height: win.h,
              zIndex: win.z,
            }
      }
    >
      {/* title bar */}
      <div
        className={cn(
          "flex h-10 shrink-0 select-none items-center gap-2.5 border-b px-2.5",
          active
            ? "border-sage/25 bg-[linear-gradient(180deg,rgba(143,175,131,0.13),rgba(143,175,131,0.04))]"
            : "border-sage/10 bg-[linear-gradient(180deg,rgba(143,175,131,0.05),rgba(0,0,0,0.12))]",
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => toggleMaximize(win.id)}
        onKeyDown={nudge}
        tabIndex={0}
        role="toolbar"
        aria-label={`${section.label} window controls. Arrow keys move the window.`}
        title="Drag to move · double-click to maximize"
      >
        <span
          className={cn(
            "flex h-6 w-6 items-center justify-center border",
            active ? "border-sage/35 bg-sage/10" : "border-sage/15 bg-sage/[0.03]",
          )}
          aria-hidden="true"
        >
          <Icon className={cn("h-3 w-3", active ? "text-sage" : "text-sage/50")} />
        </span>

        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="font-label text-[9px] uppercase tracking-[0.16em] text-cream/70">
            {section.file}
          </span>
          <span className="mono-label hidden text-cream/25 sm:inline">
            // {section.summary}
          </span>
        </div>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              play("click");
              minimize(win.id);
            }}
            aria-label={`Minimize ${section.label}`}
            className="flex h-6 w-6 items-center justify-center border border-transparent text-cream/40 transition-colors hover:border-sage/25 hover:bg-sage/10 hover:text-cream"
          >
            <Minus className="h-3 w-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              play("click");
              toggleMaximize(win.id);
            }}
            aria-label={win.maximized ? `Restore ${section.label}` : `Maximize ${section.label}`}
            className="flex h-6 w-6 items-center justify-center border border-transparent text-cream/40 transition-colors hover:border-sage/25 hover:bg-sage/10 hover:text-cream"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              play("close");
              close(win.id);
            }}
            aria-label={`Close ${section.label}`}
            className="flex h-6 w-6 items-center justify-center border border-transparent text-cream/40 transition-colors hover:border-sunset/50 hover:bg-sunset/15 hover:text-sunset"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>

      <div className="flex h-[19px] shrink-0 items-center justify-between border-t border-sage/10 bg-black/25 px-2.5">
        <span className="font-label text-[8px] uppercase tracking-[0.16em] text-cream/25">
          {section.scene.toUpperCase()} · READY
        </span>
        <span className="font-label text-[8px] uppercase tracking-[0.16em] text-cream/20">
          A.D. MUJAWAR
        </span>
      </div>
    </motion.div>
  );
}

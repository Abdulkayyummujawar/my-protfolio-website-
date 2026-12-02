"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SceneId } from "@/lib/sections";
import { useDesktop } from "@/store/desktop";
import { clamp, lerp } from "@/lib/utils";

export type MochiMode =
  | "sit"
  | "walk"
  | "run"
  | "sleep"
  | "play"
  | "wave"
  | "happy"
  | "surprised"
  | "stretch"
  | "type"
  | "jump";

export const MOCHI_WIDTH = 116;
export const MOCHI_HEIGHT = 100;
const FLOOR_BOTTOM = 64;
const STRIDE = 46;
const GRAVITY = 1500;

const SCENE_MODE: Record<SceneId, MochiMode> = {
  home: "sit",
  about: "sit",
  skills: "type",
  projects: "play",
  experience: "walk",
  contact: "wave",
};

const SPEEDS: Partial<Record<MochiMode, number>> = {
  walk: 54,
  run: 118,
};

type Sim = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  dir: 1 | -1;
  flip: number;
  stride: number;
  squash: number;
  lookX: number;
  lookY: number;
  targetLookX: number;
  targetLookY: number;
  dragging: boolean;
  init: boolean;
  nextBlink: number;
  blinkUntil: number;
};

type DragState = {
  offsetX: number;
  fromBottom: number;
  startX: number;
  startY: number;
  at: number;
  moved: boolean;
};

export function useMochiPhysics({
  enabled,
  reduced,
  roam,
  scene,
  onPet,
}: {
  enabled: boolean;
  reduced: boolean;
  roam: boolean;
  scene: SceneId;
  onPet: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<MochiMode>(SCENE_MODE[scene]);
  const [dragging, setDragging] = useState(false);
  const [hearts, setHearts] = useState(0);
  const [dust, setDust] = useState(0);
  const command = useDesktop((state) => state.mochiCommand);

  const sim = useRef<Sim>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    dir: 1,
    flip: 1,
    stride: 0,
    squash: 1,
    lookX: 0,
    lookY: 0,
    targetLookX: 0,
    targetLookY: 0,
    dragging: false,
    init: false,
    nextBlink: 2600,
    blinkUntil: 0,
  });

  const modeRef = useRef<MochiMode>(mode);
  const baseRef = useRef<MochiMode>(SCENE_MODE[scene]);
  const overrideRef = useRef<{ mode: MochiMode; until: number } | null>(null);
  const scrollRef = useRef<number>(0);
  const dragRef = useRef<DragState | null>(null);
  const timers = useRef<number[]>([]);
  const parts = useRef<{
    legs: HTMLElement[];
    body: HTMLElement | null;
    tail: HTMLElement | null;
    eyes: HTMLElement[];
    pupils: HTMLElement[];
  }>({ legs: [], body: null, tail: null, eyes: [], pupils: [] });

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  }, []);

  const resolveMode = useCallback(() => {
    const now = performance.now();
    let next: MochiMode = baseRef.current;
    if (overrideRef.current && overrideRef.current.until > now) {
      next = overrideRef.current.mode;
    } else if (scrollRef.current > now) {
      next = "walk";
    }
    if (next !== modeRef.current) {
      modeRef.current = next;
      setMode(next);
    }
  }, []);

  const setOverride = useCallback(
    (next: MochiMode, duration: number) => {
      overrideRef.current = { mode: next, until: performance.now() + duration };
      resolveMode();
      later(resolveMode, duration + 20);
    },
    [later, resolveMode],
  );

  useEffect(
    () => () => {
      for (const id of timers.current) window.clearTimeout(id);
      timers.current = [];
    },
    [],
  );

  /* Scene-driven behaviour with priority: override > section > scroll. */
  useEffect(() => {
    baseRef.current = SCENE_MODE[scene];
    modeRef.current = baseRef.current;
    setMode(baseRef.current);
    scrollRef.current = 0;
    if (scene === "contact") {
      later(() => {
        baseRef.current = "sleep";
        resolveMode();
      }, 2600);
    }
    if (scene === "about" || scene === "home") {
      later(() => {
        if (modeRef.current === "sit") setOverride("surprised", 900);
      }, 1800);
    }
  }, [scene, later, resolveMode, setOverride]);

  /* Pet panel commands. */
  useEffect(() => {
    if (!command) return;
    if (command.kind === "pet") {
      setHearts((value) => value + 1);
      setOverride("happy", 1400);
    }
    if (command.kind === "play") {
      setHearts((value) => value + 1);
      setOverride("play", 4200);
      const state = sim.current;
      if (state.y <= 0.5) {
        state.vy = 300;
      }
    }
    if (command.kind === "sleep") setOverride("sleep", 14000);
    if (command.kind === "wake") setOverride("surprised", 900);
  }, [command, setOverride]);

  /* Pointer look — desktop only, disabled for reduced motion. */
  useEffect(() => {
    if (!enabled || !roam || reduced) return;
    let raf = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const state = sim.current;
        const centerX = state.x + MOCHI_WIDTH / 2;
        const centerY = window.innerHeight - FLOOR_BOTTOM - MOCHI_HEIGHT * 0.45;
        const dx = event.clientX - centerX;
        const dy = event.clientY - centerY;
        const distance = Math.max(1, Math.hypot(dx, dy));
        state.targetLookX = clamp(dx / distance, -1, 1);
        state.targetLookY = clamp(dy / distance, -1, 1);
        if (Math.abs(dx) > 24) {
          // Face the pointer when it is clearly to one side.
          state.dir = dx > 0 ? 1 : -1;
        }
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled, roam, reduced]);

  /* Scroll drives direction and a small hop, then Mochi settles. */
  useEffect(() => {
    if (!enabled || !roam || reduced) return;
    let idle = 0;
    let lastHop = 0;
    let lastWheel = 0;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 2) return;
      const now = performance.now();
      const state = sim.current;
      state.dir = event.deltaY > 0 ? 1 : -1;
      scrollRef.current = now + 1200;

      // A real hop when the scroll starts or reverses momentum.
      const changed = now - lastWheel > 420;
      lastWheel = now;
      if (state.y <= 0.5 && now - lastHop > 700 && (changed || Math.random() > 0.72)) {
        state.vy = 230;
        lastHop = now;
      }

      window.clearTimeout(idle);
      idle = window.setTimeout(resolveMode, 1240);
      resolveMode();
    };
    document.addEventListener("wheel", onWheel, { passive: true, capture: true });
    return () => {
      document.removeEventListener("wheel", onWheel, { capture: true });
      window.clearTimeout(idle);
    };
  }, [enabled, roam, reduced, resolveMode]);

  /* Simulation loop. */
  useEffect(() => {
    if (!enabled) return;
    const state = sim.current;
    const root = rootRef.current;
    if (!root) return;

    if (reduced) {
      state.x = Math.max(16, window.innerWidth * 0.72);
      state.init = true;
      root.style.transform = `translate3d(${state.x}px, 0, 0)`;
      if (shadowRef.current) shadowRef.current.style.opacity = "0.45";
      return;
    }

    let raf = 0;
    let last = performance.now();
    let resolveClock = 0;
    let dustClock = 0;

    const cache = () => {
      parts.current.legs = Array.from(root.querySelectorAll<HTMLElement>("[data-leg]"));
      parts.current.body = root.querySelector<HTMLElement>("[data-body]");
      parts.current.tail = root.querySelector<HTMLElement>("[data-tail]");
      parts.current.eyes = Array.from(root.querySelectorAll<HTMLElement>("[data-eyes]"));
      parts.current.pupils = Array.from(root.querySelectorAll<HTMLElement>("[data-pupil]"));
    };
    cache();

    const legPose = (phase: number) => {
      if (phase < 0.62) {
        const q = phase / 0.62;
        return { x: lerp(4.2, -4.2, q), lift: 0 };
      }
      const q = (phase - 0.62) / 0.38;
      return { x: lerp(-4.2, 4.2, q), lift: Math.sin(q * Math.PI) * 4.5 };
    };

    const frame = (now: number) => {
      const dt = clamp((now - last) / 1000, 0, 0.05);
      last = now;

      if (!state.init) {
        state.x = Math.max(16, window.innerWidth * 0.72);
        state.init = true;
      }

      if (!document.hidden) {
        const maxX = Math.max(16, window.innerWidth - MOCHI_WIDTH - 16);
        const currentMode = modeRef.current;
        const speed = roam ? (SPEEDS[currentMode] ?? 0) : 0;

        /* Horizontal drive: accelerate toward target, coast to a stop. */
        if (!state.dragging) {
          const target = speed * state.dir;
          const rate = target === 0 ? 520 : 320;
          state.vx += clamp(target - state.vx, -rate * dt, rate * dt);
          state.x += state.vx * dt;
          if (state.x < 12) {
            state.x = 12;
            state.vx = Math.abs(state.vx) * 0.2;
            state.dir = 1;
          }
          if (state.x > maxX) {
            state.x = maxX;
            state.vx = -Math.abs(state.vx) * 0.2;
            state.dir = -1;
          }
        }

        /* Vertical: gravity, landing, squash recovery. */
        if (!state.dragging) {
          state.vy -= GRAVITY * dt;
          state.y += state.vy * dt;
          if (state.y <= 0) {
            const impact = state.vy;
            state.y = 0;
            if (impact < -170) {
              state.vy = -impact * 0.26;
              state.squash = 0.84;
              if (now - dustClock > 140) {
                dustClock = now;
                setDust((value) => value + 1);
              }
            } else {
              state.vy = 0;
            }
          }
        }
        state.squash += (1 - state.squash) * Math.min(1, dt * 13);

        /* Flip toward travel direction, preserving a turn rather than a snap. */
        const targetFlip = state.dir === 1 ? 1 : -1;
        state.flip = lerp(state.flip, targetFlip, Math.min(1, dt * 9));

        /* Stride is distance-based, so planted feet do not slide. */
        state.stride += Math.abs(state.vx) * dt;
        const phase = (state.stride / STRIDE) % 1;
        const gait = clamp(Math.abs(state.vx) / 34, 0, 1.9);

        const offsets = [0.5, 0, 0, 0.5];
        parts.current.legs.forEach((leg, index) => {
          const pose = legPose((phase + offsets[index]) % 1);
          const x = pose.x * gait;
          const lift = pose.lift * gait;
          leg.style.transform = `translate(${x}px, ${-lift}px) rotate(${-x * 1.1}deg)`;
        });

        if (parts.current.body) {
          const bob = Math.sin(phase * Math.PI * 4) * 1.5 * gait;
          const lean = clamp(-state.vx * 0.02, -2.4, 2.4);
          parts.current.body.style.transform = `translateY(${bob}px) rotate(${lean}deg) scale(${2 - state.squash}, ${state.squash})`;
          parts.current.body.style.transformOrigin = "58% 92%";
        }

        if (parts.current.tail) {
          const sway =
            Math.sin(now / 620) * (currentMode === "sleep" ? 1.5 : 7) +
            clamp(state.vx * 0.16, -16, 16);
          const tailAngle = currentMode === "sleep" ? 32 + sway * 0.4 : sway;
          parts.current.tail.style.transform = `rotate(${tailAngle}deg)`;
        }

        /* Pupils follow the cursor with damping. */
        state.lookX = lerp(state.lookX, state.targetLookX, Math.min(1, dt * 8));
        state.lookY = lerp(state.lookY, state.targetLookY, Math.min(1, dt * 8));
        const pupilX = state.lookX * 2.6 * state.dir;
        const pupilY = state.lookY * 1.8;
        for (const pupil of parts.current.pupils) {
          pupil.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
        }

        /* Blink. */
        if (now > state.nextBlink) {
          state.blinkUntil = now + 130;
          state.nextBlink = now + 2800 + Math.random() * 4200;
        }
        const closing = now < state.blinkUntil;
        for (const eyes of parts.current.eyes) {
          eyes.style.transform = closing ? "scaleY(0.08)" : "scaleY(1)";
        }

        root.style.transform = `translate3d(${state.x}px, ${-state.y}px, 0)`;
        if (shadowRef.current) {
          const scale = clamp(1 - state.y / 300, 0.32, 1);
          shadowRef.current.style.transform = `translateX(-50%) scale(${scale}, ${scale})`;
          shadowRef.current.style.opacity = String(0.18 + scale * 0.34);
        }

        if (now - resolveClock > 220) {
          resolveClock = now;
          resolveMode();
        }
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    const onResize = () => {
      const maxX = Math.max(16, window.innerWidth - MOCHI_WIDTH - 16);
      state.x = clamp(state.x, 12, maxX);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [enabled, reduced, roam, resolveMode]);

  /* Re-query the rig when conditional parts mount or unmount. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cache = () => {
      parts.current.legs = Array.from(root.querySelectorAll<HTMLElement>("[data-leg]"));
      parts.current.body = root.querySelector<HTMLElement>("[data-body]");
      parts.current.tail = root.querySelector<HTMLElement>("[data-tail]");
      parts.current.eyes = Array.from(root.querySelectorAll<HTMLElement>("[data-eyes]"));
      parts.current.pupils = Array.from(root.querySelectorAll<HTMLElement>("[data-pupil]"));
    };
    cache();
  }, [mode]);

  /* Idle mischief: occasional play, stretch or hop. */
  useEffect(() => {
    if (!enabled || reduced) return;
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(
        () => {
          const current = modeRef.current;
          if (current === "sit" || current === "walk") {
            const options = [
            "wander",
            "wander",
            "jump",
            "jump",
            "play",
            "stretch",
            "surprised",
          ];
            const pick = options[Math.floor(Math.random() * options.length)];
            if (pick === "jump" && sim.current.y <= 0.5) {
              sim.current.vy = 300;
              setMode("jump");
              later(() => {
                modeRef.current = baseRef.current;
                setMode(baseRef.current);
              }, 700);
            } else if (pick === "wander") {
              sim.current.dir = Math.random() > 0.5 ? 1 : -1;
              scrollRef.current = performance.now() + 2200;
              resolveMode();
              later(resolveMode, 2260);
            } else {
              setOverride(pick as MochiMode, 2400);
            }
          }
          schedule();
        },
        4200 + Math.random() * 4200,
      );
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [enabled, reduced, setOverride, later]);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const root = rootRef.current;
      if (!root) return;
      if (event.button !== 0 && event.pointerType === "mouse") return;
      root.setPointerCapture(event.pointerId);
      const rect = root.getBoundingClientRect();
      dragRef.current = {
        offsetX: event.clientX - rect.left,
        fromBottom: rect.bottom - event.clientY,
        startX: event.clientX,
        startY: event.clientY,
        at: performance.now(),
        moved: false,
      };
      const state = sim.current;
      state.dragging = true;
      state.vx = 0;
      state.vy = 0;
      setDragging(true);
    },
    [],
  );

  const onPointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 4) {
      drag.moved = true;
    }
    const state = sim.current;
    const floor = window.innerHeight - FLOOR_BOTTOM;
    state.x = clamp(
      event.clientX - drag.offsetX,
      8,
      window.innerWidth - MOCHI_WIDTH - 8,
    );
    state.y = clamp(floor - (event.clientY + drag.fromBottom), 0, floor - 90);
  }, []);

  const endDrag = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag) return;
      const root = rootRef.current;
      if (root?.hasPointerCapture(event.pointerId)) root.releasePointerCapture(event.pointerId);
      dragRef.current = null;
      const state = sim.current;
      state.dragging = false;
      setDragging(false);
      if (!drag.moved && performance.now() - drag.at < 450) {
        onPet();
      } else {
        state.vy = 0;
      }
    },
    [onPet],
  );

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onPet();
      }
    },
    [onPet],
  );

  return {
    rootRef,
    shadowRef,
    mode,
    dragging,
    hearts,
    dust,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onKeyDown,
    },
  };
}

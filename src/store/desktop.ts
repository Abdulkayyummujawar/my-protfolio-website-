"use client";

import { create } from "zustand";
import { SECTIONS, type SceneId, type SectionId } from "@/lib/sections";
import { clamp } from "@/lib/utils";

export type WindowInstance = {
  id: SectionId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
};

export type MochiCommandKind = "pet" | "play" | "sleep" | "wake";

type DesktopState = {
  windows: Partial<Record<SectionId, WindowInstance>>;
  order: SectionId[];
  active: SectionId | null;
  zTop: number;
  scene: SceneId;
  sound: boolean;
  musicOn: boolean;
  motionEnabled: boolean;
  petOpen: boolean;
  petCount: number;
  mochiCommand: { kind: MochiCommandKind; seq: number } | null;
  terminalFocusSeq: number;
  open: (id: SectionId) => void;
  close: (id: SectionId) => void;
  minimize: (id: SectionId) => void;
  toggleMaximize: (id: SectionId) => void;
  focus: (id: SectionId) => void;
  move: (id: SectionId, x: number, y: number) => void;
  setScene: (scene: SceneId) => void;
  toggleSound: () => void;
  setMusicOn: (on: boolean) => void;
  toggleMotion: () => void;
  setPetOpen: (open: boolean) => void;
  sendMochi: (kind: MochiCommandKind) => void;
  requestTerminalFocus: () => void;
  clampWindows: () => void;
};

const TASKBAR = 56;
const RAIL = 108;

function topmost(windows: Partial<Record<SectionId, WindowInstance>>, order: SectionId[]) {
  for (let index = order.length - 1; index >= 0; index -= 1) {
    const id = order[index];
    const win = windows[id];
    if (win && !win.minimized) return id;
  }
  return null;
}

export const useDesktop = create<DesktopState>((set, get) => ({
  windows: {},
  order: [],
  active: null,
  zTop: 40,
  scene: "home",
  sound: false,
  musicOn: false,
  motionEnabled: true,
  petOpen: false,
  petCount: 0,
  mochiCommand: null,
  terminalFocusSeq: 0,

  open: (id) => {
    const state = get();
    const existing = state.windows[id];
    const nextZ = state.zTop + 1;

    if (existing) {
      set({
        windows: {
          ...state.windows,
          [id]: { ...existing, minimized: false, z: nextZ },
        },
        order: [...state.order.filter((item) => item !== id), id],
        active: id,
        zTop: nextZ,
        scene: SECTIONS[id].scene,
      });
      return;
    }

    const viewportWidth = typeof window === "undefined" ? 1440 : window.innerWidth;
    const viewportHeight = typeof window === "undefined" ? 900 : window.innerHeight;
    const target = SECTIONS[id].size;
    const w = Math.min(target.w, Math.max(340, viewportWidth - RAIL - 56));
    const h = Math.min(target.h, Math.max(300, viewportHeight - TASKBAR - 96));
    const stagger = state.order.length % 5;
    const centerX = Math.round((viewportWidth - w) / 2) - 56;
    const x = clamp(centerX + stagger * 32, RAIL + 8, viewportWidth - w - 20);
    const y = clamp(56 + stagger * 26, 20, viewportHeight - h - TASKBAR - 12);

    set({
      windows: {
        ...state.windows,
        [id]: { id, x, y, w, h, z: nextZ, minimized: false, maximized: false },
      },
      order: [...state.order, id],
      active: id,
      zTop: nextZ,
      scene: SECTIONS[id].scene,
    });
  },

  close: (id) => {
    const state = get();
    const windows = { ...state.windows };
    delete windows[id];
    const order = state.order.filter((item) => item !== id);
    const active = topmost(windows, order);
    set({
      windows,
      order,
      active,
      scene: active ? SECTIONS[active].scene : "home",
    });
  },

  minimize: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    const windows = { ...state.windows, [id]: { ...win, minimized: true } };
    const active = topmost(windows, state.order);
    set({
      windows,
      active,
      scene: active ? SECTIONS[active].scene : "home",
    });
  },

  toggleMaximize: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    set({
      windows: {
        ...state.windows,
        [id]: { ...win, maximized: !win.maximized, minimized: false },
      },
      active: id,
      zTop: state.zTop + 1,
      scene: SECTIONS[id].scene,
    });
  },

  focus: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) {
      get().open(id);
      return;
    }
    if (state.active === id && !win.minimized) return;
    const nextZ = state.zTop + 1;
    set({
      windows: {
        ...state.windows,
        [id]: { ...win, minimized: false, z: nextZ },
      },
      active: id,
      zTop: nextZ,
      scene: SECTIONS[id].scene,
    });
  },

  move: (id, x, y) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    set({ windows: { ...state.windows, [id]: { ...win, x, y } } });
  },

  setScene: (scene) => set({ scene }),

  toggleSound: () => set((state) => ({ sound: !state.sound })),

  setMusicOn: (on) => set({ musicOn: on }),

  toggleMotion: () => set((state) => ({ motionEnabled: !state.motionEnabled })),

  setPetOpen: (open) => set({ petOpen: open }),

  sendMochi: (kind) =>
    set((state) => ({
      mochiCommand: { kind, seq: (state.mochiCommand?.seq ?? 0) + 1 },
      petCount: kind === "pet" ? state.petCount + 1 : state.petCount,
    })),

  requestTerminalFocus: () =>
    set((state) => ({ terminalFocusSeq: state.terminalFocusSeq + 1 })),

  clampWindows: () => {
    if (typeof window === "undefined") return;
    const state = get();
    const next: Partial<Record<SectionId, WindowInstance>> = {};
    for (const [id, win] of Object.entries(state.windows) as [
      SectionId,
      WindowInstance,
    ][]) {
      const maxX = Math.max(RAIL, window.innerWidth - win.w - 16);
      const maxY = Math.max(16, window.innerHeight - win.h - TASKBAR - 8);
      next[id] = {
        ...win,
        x: clamp(win.x, RAIL, maxX),
        y: clamp(win.y, 16, maxY),
      };
    }
    set({ windows: next });
  },
}));

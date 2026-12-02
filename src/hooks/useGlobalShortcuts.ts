"use client";

import { useEffect } from "react";
import { useDesktop } from "@/store/desktop";

export function useGlobalShortcuts() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const state = useDesktop.getState();
      const target = event.target as HTMLElement | null;
      const typing = Boolean(
        target?.closest('input, textarea, select, [contenteditable="true"]'),
      );

      if (event.key === "/" && !typing) {
        event.preventDefault();
        if (window.innerWidth < 1024) {
          window.dispatchEvent(new CustomEvent("nostalgia:terminal"));
          return;
        }
        state.open("terminal");
        state.requestTerminalFocus();
        return;
      }

      if (event.key === "Escape") {
        if (state.petOpen) {
          state.setPetOpen(false);
          return;
        }
        if (window.innerWidth >= 1024 && state.active) state.close(state.active);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

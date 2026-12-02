"use client";

import { AnimatePresence } from "framer-motion";
import { useDesktop } from "@/store/desktop";
import { WindowFrame } from "@/components/desktop/WindowFrame";
import { WindowContent } from "@/components/windows/WindowContent";

export function WindowManager() {
  const windows = useDesktop((state) => state.windows);
  const order = useDesktop((state) => state.order);

  return (
    <div className="pointer-events-none absolute inset-0 z-40">
      <AnimatePresence initial={false}>
        {order.map((id) => {
          const win = windows[id];
          if (!win || win.minimized) return null;
          return (
            <WindowFrame key={id} win={win}>
              <WindowContent id={id} />
            </WindowFrame>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

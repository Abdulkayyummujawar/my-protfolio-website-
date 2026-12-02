"use client";

import { Wallpaper } from "@/components/desktop/Wallpaper";
import { DesktopIcons } from "@/components/desktop/DesktopIcons";
import { HeroPanel } from "@/components/desktop/HeroPanel";
import { WindowManager } from "@/components/desktop/WindowManager";
import { Taskbar } from "@/components/desktop/Taskbar";
import { PetPanel } from "@/components/desktop/PetPanel";
import { MochiLayer } from "@/components/mochi/MochiLayer";
import { useDesktop } from "@/store/desktop";
import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";

export function Desktop() {
  const scene = useDesktop((state) => state.scene);
  useGlobalShortcuts();

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-void">
      <Wallpaper scene={scene} />
      <DesktopIcons />
      <HeroPanel />
      <WindowManager />
      <MochiLayer scene={scene} />
      <Taskbar />
      <PetPanel />
      <div
        className="scanlines pointer-events-none absolute inset-0 z-20 opacity-[0.05]"
        aria-hidden="true"
      />
    </div>
  );
}

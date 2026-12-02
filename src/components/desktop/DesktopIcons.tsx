"use client";

import { DESKTOP_ICONS, SECTIONS } from "@/lib/sections";
import { useDesktop } from "@/store/desktop";
import { useUiSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

export function DesktopIcons() {
  const open = useDesktop((state) => state.open);
  const windows = useDesktop((state) => state.windows);
  const active = useDesktop((state) => state.active);
  const play = useUiSound();

  return (
    <div
      className="absolute left-2 top-2 z-20 flex w-[152px] flex-col gap-0.5"
      aria-label="Desktop shortcuts"
    >
      {DESKTOP_ICONS.map((id) => {
        const section = SECTIONS[id];
        const Icon = section.icon;
        const isOpen = Boolean(windows[id]);
        const isActive = active === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => {
              play("open");
              open(id);
            }}
            title={`Open ${section.label}`}
            aria-label={`Open ${section.label} window`}
            aria-pressed={isActive}
            className={cn(
              "group flex w-full flex-col items-center gap-1 px-1 py-1.5 text-center transition-colors duration-150",
              isActive ? "bg-sage/[0.12]" : "hover:bg-sage/[0.06]",
            )}
          >
            <span
              className={cn(
                "relative flex h-10 w-10 items-center justify-center border bg-desktop/75 transition-all duration-200 group-hover:-translate-y-0.5",
                isActive
                  ? "border-sage/60 bg-sage/10"
                  : "border-sage/20 group-hover:border-sage/45",
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 transition-colors",
                  isActive ? "text-sage-bright" : "text-sage/75 group-hover:text-sage",
                )}
                aria-hidden="true"
              />
              {isOpen ? (
                <span
                  className="absolute -right-[2px] -top-[2px] h-1 w-1 bg-sage"
                  aria-hidden="true"
                />
              ) : null}
            </span>
            <span
              className={cn(
                "w-full break-words font-label text-[9px] uppercase leading-[1.25] tracking-[0.06em] transition-colors",
                isActive ? "text-cream" : "text-cream/55 group-hover:text-cream/85",
              )}
            >
              {section.file}
            </span>
          </button>
        );
      })}
    </div>
  );
}

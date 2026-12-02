"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SCENES, type SceneId } from "@/lib/sections";
import { cn } from "@/lib/utils";

const ATMOSPHERE: Record<SceneId, string | null> = {
  home: "dust",
  about: "rain",
  skills: "dust",
  projects: "dust",
  experience: "dust",
  contact: "stars",
};

export function Wallpaper({ scene }: { scene: SceneId }) {
  const [loaded, setLoaded] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const node = layerRef.current;
    if (!node) return;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 14;
        const y = (event.clientY / window.innerHeight - 0.5) * 10;
        node.style.setProperty("--parallax-x", `${x}px`);
        node.style.setProperty("--parallax-y", `${y}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div ref={layerRef} className="pointer-events-none absolute inset-0 overflow-hidden bg-void">
      <div
        className="absolute -inset-4 transition-transform duration-[1200ms] ease-out"
        style={{
          transform: "translate3d(var(--parallax-x, 0px), var(--parallax-y, 0px), 0)",
        }}
      >
        {(Object.keys(SCENES) as SceneId[]).map((id) => {
          const active = id === scene;
          const source = SCENES[id];
          return (
            <div
              key={id}
              className={cn(
                "absolute inset-0 transition-opacity duration-[1400ms] ease-out",
                active ? "opacity-100" : "opacity-0",
              )}
              aria-hidden={!active}
            >
              {loaded || id === "home" ? (
                <Image
                  src={source.src}
                  alt={active ? source.alt : ""}
                  fill
                  priority={id === "home"}
                  sizes="100vw"
                  className={cn(
                    "object-cover",
                    active && "animate-[drift-slow_52s_ease-in-out_infinite_alternate]",
                  )}
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Readability layers: directional shade, vignette, grain and scanlines. */}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,11,9,0.94)_0%,rgba(9,14,11,0.82)_38%,rgba(11,16,14,0.5)_72%,rgba(11,16,14,0.66)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_10%,transparent_20%,rgba(7,11,9,0.55)_100%)]" />
      <div className="grain absolute inset-0 opacity-[0.05]" />
      <div className="scanlines absolute inset-0 opacity-[0.16]" />

      {ATMOSPHERE[scene] === "rain" ? (
        <div className="atmosphere rain-layer" aria-hidden="true" />
      ) : null}
      {ATMOSPHERE[scene] === "stars" ? (
        <div className="atmosphere stars-layer" aria-hidden="true" />
      ) : null}
      {ATMOSPHERE[scene] === "dust" ? (
        <div className="atmosphere dust-layer" aria-hidden="true" />
      ) : null}

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-void via-void/60 to-transparent" />
    </div>
  );
}

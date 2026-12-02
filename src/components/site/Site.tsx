"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useDesktop } from "@/store/desktop";
import { Desktop } from "@/components/desktop/Desktop";
import { MobilePortfolio } from "@/components/mobile/MobilePortfolio";
import { AmbientAudio } from "@/components/site/AmbientAudio";

export default function Site() {
  const [mounted, setMounted] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    setMounted(true);
    try {
      if (window.localStorage.getItem("nostalgia:motion") === "off") {
        useDesktop.setState({ motionEnabled: false });
      }
    } catch {
      /* storage can be blocked */
    }
  }, []);

  useEffect(() => {
    return useDesktop.subscribe((state, previous) => {
      if (state.motionEnabled === previous.motionEnabled) return;
      try {
        window.localStorage.setItem(
          "nostalgia:motion",
          state.motionEnabled ? "on" : "off",
        );
      } catch {
        /* storage can be blocked */
      }
    });
  }, []);

  useEffect(() => {
    const onResize = () => useDesktop.getState().clampWindows();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh">
        {mounted ? (
          isDesktop ? (
            <Desktop />
          ) : (
            <MobilePortfolio />
          )
        ) : (
          <div className="flex min-h-dvh items-center justify-center bg-void">
            <p className="font-display text-[clamp(1.8rem,6vw,3rem)] tracking-[-0.03em] text-cream/80">
              Abdulkayyum<span className="text-sage">.</span>
            </p>
          </div>
        )}
        <AmbientAudio />
      </div>
    </MotionConfig>
  );
}

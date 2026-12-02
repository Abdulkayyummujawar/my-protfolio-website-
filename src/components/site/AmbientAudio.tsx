"use client";

import { useEffect } from "react";
import { resumeSong, stopSong, suspendSong } from "@/lib/song";

export function AmbientAudio() {
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) suspendSong();
      else resumeSong();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stopSong();
    };
  }, []);

  return null;
}

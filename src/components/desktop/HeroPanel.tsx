"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, FolderOpen, Mail, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { useDesktop } from "@/store/desktop";
import { StatusDot, buttonStyles } from "@/components/ui/Primitives";
import { useUiSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const ENTRY = { duration: 0.75, ease: [0.22, 0.8, 0.2, 1] } as const;

export function HeroPanel() {
  const open = useDesktop((state) => state.open);
  const requestTerminalFocus = useDesktop((state) => state.requestTerminalFocus);
  const play = useUiSound();

  const go = (id: "projects" | "about" | "contact") => {
    play("open");
    open(id);
  };

  return (
    <section
      id="main"
      aria-label="Introduction"
      className="absolute left-[176px] right-6 top-3 bottom-[178px] z-10 flex items-center"
    >
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-10 xl:grid-cols-[minmax(0,1fr)_300px] 2xl:gap-14">
        <div className="max-w-[680px]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...ENTRY, delay: 0.05 }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span className="flex items-center gap-2 font-label text-[9px] uppercase tracking-[0.2em] text-sage/80">
              <StatusDot />
              System online
            </span>
            <span className="hidden h-3 w-px bg-sage/25 sm:block" aria-hidden="true" />
            <span className="mono-label text-cream/35">Belagavi, IN</span>
            <span className="mono-label text-cream/25">Portfolio v2.6</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...ENTRY, delay: 0.12 }}
            className="mt-4 text-[clamp(2.4rem,4.5vw,4.1rem)] font-normal leading-[0.96] tracking-[-0.035em] text-cream"
          >
            Hey, I&apos;m
            <br />
            <span className="text-glow-sage relative inline-block">
              Abdulkayyum
              <span className="text-sage">.</span>
              <span
                className="animate-caret ml-1 inline-block h-[0.72em] w-[0.09em] translate-y-[0.05em] bg-sage align-baseline"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...ENTRY, delay: 0.18 }}
            className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-wide text-sage/85 sm:text-[12px]"
          >
            {profile.roles.map((role, index) => (
              <span key={role} className="flex items-center gap-2">
                {index > 0 ? <span className="text-cream/20">|</span> : null}
                {role}
              </span>
            ))}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...ENTRY, delay: 0.24 }}
            className="mt-4 max-w-[50ch] text-[13.5px] leading-[1.75] text-cream/60"
          >
            {profile.heroSupport}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...ENTRY, delay: 0.3 }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => go("projects")}
              className={cn(buttonStyles.primary, "group gap-2 px-4 py-2.5")}
            >
              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Explore my work
              <ArrowDownRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => go("about")}
              className={cn(buttonStyles.ghost, "px-4 py-2.5")}
            >
              About me
            </button>
            <button
              type="button"
              onClick={() => go("contact")}
              className={cn(buttonStyles.ghost, "gap-2 px-4 py-2.5")}
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Contact
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...ENTRY, delay: 0.44 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-sage/10 pt-3.5"
          >
            <span className="flex items-center gap-2 font-label text-[9px] uppercase tracking-[0.16em] text-sage/60">
              <span className="h-1 w-1 bg-sage" aria-hidden="true" />
              {profile.availability}
            </span>
            <span className="mono-label text-cream/25">
              {profile.education.year} · {profile.education.institution}
            </span>
            <button
              type="button"
              onClick={() => {
                play("open");
                open("terminal");
                requestTerminalFocus();
              }}
              className="group ml-auto hidden items-center gap-2 font-label text-[9px] uppercase tracking-[0.14em] text-cream/30 transition-colors hover:text-sage sm:flex"
            >
              <Terminal className="h-3 w-3" aria-hidden="true" />
              Press
              <kbd className="border border-sage/25 px-1 py-0.5 font-mono text-[10px] text-cream/60 transition-colors group-hover:border-sage/50 group-hover:text-cream">
                /
              </kbd>
              for terminal
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ENTRY, delay: 0.2, duration: 0.9 }}
          className="hidden w-[300px] self-center xl:block"
        >
          <figure className="relative">
            <div className="absolute -left-3 top-6 hidden flex-col gap-2 2xl:flex" aria-hidden="true">
              <span className="mono-label [writing-mode:vertical-rl] text-cream/20">
                OPERATOR_01
              </span>
            </div>

            <div className="relative border border-sage/25 bg-desktop/50 p-2 backdrop-blur-[1px]">
              <div className="relative aspect-[4/5] overflow-hidden bg-void">
                <Image
                  src="/avatar/abdulkayyum-illustration.webp"
                  alt="Original illustrated portrait of Abdulkayyum at an old computer, lit by the screen."
                  fill
                  sizes="(min-width: 1536px) 360px, 320px"
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-void/10" />
                <div className="scanlines absolute inset-0 opacity-20" aria-hidden="true" />

                <div className="absolute left-3 top-3 flex items-center gap-1.5 border border-sage/25 bg-void/70 px-2 py-1">
                  <StatusDot />
                  <span className="font-label text-[8px] uppercase tracking-[0.16em] text-cream/70">
                    operator
                  </span>
                </div>

                <figcaption className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-2 bg-gradient-to-t from-void via-void/80 to-transparent px-3 pb-3 pt-8">
                  <div>
                    <p className="font-mono text-[10px] text-cream/80">abdulkayyum.d.mujawar</p>
                    <p className="mt-0.5 font-label text-[8px] uppercase tracking-[0.14em] text-cream/35">
                      AI engineer / co-founder
                    </p>
                  </div>
                  <span className="font-label text-[8px] uppercase tracking-[0.14em] text-sage/60">
                    BBP
                  </span>
                </figcaption>
              </div>

              <div className="flex items-center justify-between px-1 pb-0.5 pt-2">
                <span className="font-label text-[8px] uppercase tracking-[0.16em] text-cream/30">
                  MOCHI.exe online
                </span>
                <span className="flex items-center gap-1 font-label text-[8px] uppercase tracking-[0.16em] text-cream/30">
                  <StatusDot />
                  1998 → now
                </span>
              </div>

              <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-sage/60" aria-hidden="true" />
              <span className="absolute -right-px -top-px h-3 w-3 border-r border-t border-sage/60" aria-hidden="true" />
              <span className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-sage/60" aria-hidden="true" />
              <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-sage/60" aria-hidden="true" />
            </div>

            <p className="mt-3 text-right font-label text-[8px] uppercase tracking-[0.16em] text-cream/25">
              illustration · not a photograph
            </p>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}

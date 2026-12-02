"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Mail,
  Menu,
  Music,
  PawPrint,
  SquareTerminal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { MOBILE_NAV, SECTIONS, type SceneId, type SectionId } from "@/lib/sections";
import { profile } from "@/data/profile";
import { useDesktop } from "@/store/desktop";
import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";
import { useMusic } from "@/lib/song";
import { Wallpaper } from "@/components/desktop/Wallpaper";
import { MochiLayer } from "@/components/mochi/MochiLayer";
import { PetPanel } from "@/components/desktop/PetPanel";
import { Terminal } from "@/components/terminal/Terminal";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { StatusDot, buttonStyles } from "@/components/ui/Primitives";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { cn } from "@/lib/utils";

const BLOCKS: { id: string; section: SectionId; scene: SceneId }[] = [
  { id: "about", section: "about", scene: "about" },
  { id: "projects", section: "projects", scene: "projects" },
  { id: "skills", section: "skills", scene: "skills" },
  { id: "experience", section: "experience", scene: "experience" },
  { id: "achievements", section: "achievements", scene: "experience" },
  { id: "resume", section: "resume", scene: "experience" },
  { id: "contact", section: "contact", scene: "contact" },
];

const CONTENT: Record<SectionId, React.ReactNode> = {
  about: <AboutSection />,
  projects: <ProjectsSection />,
  skills: <SkillsSection />,
  experience: <ExperienceSection />,
  achievements: <AchievementsSection />,
  resume: <ResumeSection />,
  contact: <ContactSection />,
  profile: null,
  terminal: null,
};

export function MobilePortfolio() {
  useGlobalShortcuts();
  const scene = useDesktop((state) => state.scene);
  const setScene = useDesktop((state) => state.setScene);
  const setPetOpen = useDesktop((state) => state.setPetOpen);
  const sound = useDesktop((state) => state.sound);
  const toggleSound = useDesktop((state) => state.toggleSound);
  const motionEnabled = useDesktop((state) => state.motionEnabled);
  const toggleMotion = useDesktop((state) => state.toggleMotion);

  const { musicOn, toggle: toggleMusic } = useMusic();
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const open = () => setTerminalOpen(true);
    window.addEventListener("nostalgia:terminal", open);
    return () => window.removeEventListener("nostalgia:terminal", open);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      setTerminalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const next = entry.target.getAttribute("data-scene") as SceneId | null;
          if (next) setScene(next);
        }
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setScene]);

  const close = () => setMenuOpen(false);

  return (
    <div className="relative min-h-dvh">
      <div className="fixed inset-0 -z-0">
        <Wallpaper scene={scene} />
      </div>

      <header className="sticky top-0 z-50 flex h-12 items-center gap-2 border-b border-sage/20 bg-void/90 px-3 backdrop-blur-md">
        <a href="#profile" className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center border border-sage/40 bg-sage/10 font-label text-[8px] text-sage">
            N
          </span>
          <span className="font-label text-[9px] uppercase tracking-[0.18em] text-cream/75">
            A.D. MUJAWAR
          </span>
        </a>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            aria-label="Open terminal"
            className="flex h-8 w-8 items-center justify-center text-cream/50 transition-colors hover:bg-sage/10 hover:text-cream"
          >
            <SquareTerminal className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="flex h-8 items-center gap-1.5 border border-sage/20 px-2.5 font-label text-[9px] uppercase tracking-[0.14em] text-cream/60 transition-colors hover:border-sage/40 hover:text-cream"
          >
            <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            Menu
          </button>
        </div>
      </header>

      <main id="main" className="relative z-10 pb-28">
        <section id="profile" data-scene="home" className="scroll-mt-12 px-4 pb-6 pt-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-[720px]"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="flex items-center gap-1.5 font-label text-[8.5px] uppercase tracking-[0.18em] text-sage/80">
                <StatusDot />
                System online
              </span>
              <span className="mono-label text-cream/30">Belagavi, IN</span>
            </div>

            <h1 className="mt-4 text-[clamp(2.3rem,10vw,3.4rem)] font-normal leading-[0.98] tracking-[-0.035em] text-cream">
              Hey, I&apos;m
              <br />
              Abdulkayyum<span className="text-sage">.</span>
              <span className="animate-caret ml-1 inline-block h-[0.7em] w-[0.085em] translate-y-[0.04em] bg-sage" aria-hidden="true" />
            </h1>

            <p className="mt-4 font-mono text-[10.5px] leading-relaxed text-sage/85">
              {profile.roles.join("  |  ")}
            </p>
            <p className="mt-3 max-w-[46ch] text-[13.5px] leading-[1.75] text-cream/60">
              {profile.heroSupport}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a href="#projects" className={cn(buttonStyles.primary, "gap-2")}>
                Explore my work
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a href="#about" className={buttonStyles.ghost}>
                About me
              </a>
              <a href="#contact" className={cn(buttonStyles.ghost, "gap-2")}>
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Contact
              </a>
            </div>

            <div className="mt-6 flex items-end gap-4">
              <div className="relative aspect-[4/5] w-[42%] max-w-[190px] shrink-0 overflow-hidden border border-sage/25 bg-desktop">
                <Image
                  src="/avatar/abdulkayyum-illustration.webp"
                  alt="Original illustrated portrait of Abdulkayyum at a CRT computer."
                  fill
                  priority
                  sizes="190px"
                  className="object-cover"
                />
                <div className="scanlines absolute inset-0 opacity-20" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 right-0 bg-void/75 px-2 py-1">
                  <span className="font-label text-[7.5px] uppercase tracking-[0.14em] text-cream/50">
                    operator_01
                  </span>
                </div>
              </div>
              <dl className="min-w-0 flex-1 space-y-1.5 pb-1">
                {[
                  ["Currently", "2nd year · AI & DS"],
                  ["Building", "BitBoundPay"],
                  ["Studying", "AITM, Belagavi"],
                ].map(([label, value]) => (
                  <div key={label} className="border-t border-sage/12 pt-1.5">
                    <dt className="mono-label text-cream/30">{label}</dt>
                    <dd className="mt-0.5 font-mono text-[10.5px] leading-snug text-cream/65">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5 flex items-center gap-3 border-t border-sage/10 pt-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-1.5 font-label text-[8.5px] uppercase tracking-[0.14em] text-cream/40 transition-colors hover:text-sage"
              >
                <GithubIcon className="h-3 w-3" />
                GitHub
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex min-w-0 items-center gap-1.5 font-label text-[8.5px] uppercase tracking-[0.14em] text-cream/40 transition-colors hover:text-sage"
              >
                <Mail className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate normal-case tracking-normal">{profile.email}</span>
              </a>
            </div>

            <p className="mt-4 font-mono text-[9.5px] text-cream/25">
              scroll to explore · tap the cat
            </p>
          </motion.div>
        </section>

        {BLOCKS.map((block) => (
          <section
            key={block.id}
            id={block.id}
            data-scene={block.scene}
            className="scroll-mt-12 px-3 pb-6 sm:px-4"
          >
            <div className="mx-auto w-full max-w-[760px] border border-sage/15 bg-[#0b120e]/80 backdrop-blur-[2px]">
              {CONTENT[block.section]}
            </div>
          </section>
        ))}

        <footer className="px-4 pt-2">
          <div className="mx-auto w-full max-w-[760px] border-t border-sage/15 pt-4">
            <p className="font-display text-[18px] text-cream/80">
              Building the future, with a little nostalgia.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[10px] text-cream/45 underline-offset-4 hover:text-sage hover:underline"
              >
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="font-mono text-[10px] text-cream/45 underline-offset-4 hover:text-sage hover:underline"
              >
                github.com/{profile.githubHandle}
              </a>
              <a
                href={profile.companyUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="font-mono text-[10px] text-cream/45 underline-offset-4 hover:text-sage hover:underline"
              >
                bitboundpay.com
              </a>
            </div>
            <p className="mt-4 font-label text-[8px] uppercase tracking-[0.16em] text-cream/20">
              Abdulkayyum D. Mujawar · Mochi is probably asleep
            </p>
          </div>
        </footer>
      </main>

      <MochiLayer scene={scene} compact />

      {menuOpen ? (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="absolute inset-0 bg-void/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 0.8, 0.2, 1] }}
            className="absolute inset-x-0 bottom-0 max-h-[86dvh] overflow-y-auto border-t border-sage/25 bg-[#0b120e] px-4 pb-6 pt-3"
          >
            <div className="mx-auto w-full max-w-[560px]">
              <div className="flex items-center justify-between border-b border-sage/10 pb-2">
                <span className="mono-label text-cream/40">Index / sections</span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="flex h-7 w-7 items-center justify-center text-cream/50 hover:bg-sage/10 hover:text-cream"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav className="mt-2 grid grid-cols-1 gap-1" aria-label="Sections">
                {(["profile", ...MOBILE_NAV] as SectionId[])
                  .filter((id, index, list) => list.indexOf(id) === index)
                  .map((id) => (
                    <a
                      key={id}
                      href={`#${id === "profile" ? "profile" : id}`}
                      onClick={close}
                      className="flex items-center justify-between border-b border-sage/[0.07] py-2.5 font-mono text-[12px] text-cream/70 transition-colors hover:text-sage"
                    >
                      {SECTIONS[id].label}
                      <span className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/25">
                        {SECTIONS[id].file}
                      </span>
                    </a>
                  ))}
                <a
                  href="#resume"
                  onClick={close}
                  className="flex items-center justify-between border-b border-sage/[0.07] py-2.5 font-mono text-[12px] text-cream/70 transition-colors hover:text-sage"
                >
                  Resume
                  <span className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/25">
                    RESUME.pdf
                  </span>
                </a>
              </nav>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    close();
                    setTerminalOpen(true);
                  }}
                  className="flex items-center gap-2 border border-sage/20 px-2.5 py-2 font-label text-[9px] uppercase tracking-[0.14em] text-cream/60"
                >
                  <SquareTerminal className="h-3.5 w-3.5" aria-hidden="true" />
                  Terminal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    close();
                    setPetOpen(true);
                  }}
                  className="flex items-center gap-2 border border-sage/20 px-2.5 py-2 font-label text-[9px] uppercase tracking-[0.14em] text-cream/60"
                >
                  <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
                  Mochi
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  className="flex items-center gap-2 border border-sage/20 px-2.5 py-2 font-label text-[9px] uppercase tracking-[0.14em] text-cream/60"
                >
                  {sound ? (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Sound {sound ? "on" : "off"}
                </button>
                <button
                  type="button"
                  onClick={toggleMotion}
                  aria-pressed={motionEnabled}
                  className="flex items-center gap-2 border border-sage/20 px-2.5 py-2 font-label text-[9px] uppercase tracking-[0.14em] text-cream/60"
                >
                  <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
                  Motion {motionEnabled ? "on" : "off"}
                </button>
                <button
                  type="button"
                  onClick={toggleMusic}
                  aria-pressed={musicOn}
                  className="flex items-center gap-2 border border-sage/20 px-2.5 py-2 font-label text-[9px] uppercase tracking-[0.14em] text-cream/60"
                >
                  <Music className="h-3.5 w-3.5" aria-hidden="true" />
                  Music {musicOn ? "on" : "off"}
                </button>

              </div>

              <p className="mt-4 font-mono text-[9px] leading-relaxed text-cream/25">
                Drag Mochi anywhere. Tap to pet. The terminal accepts real commands — try
                &quot;help&quot;.
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}

      {terminalOpen ? (
        <div
          className="fixed inset-0 z-[85] flex flex-col bg-void"
          role="dialog"
          aria-modal="true"
          aria-label="Terminal"
        >
          <div className="flex h-11 shrink-0 items-center justify-between border-b border-sage/20 px-3">
            <span className="font-label text-[9px] uppercase tracking-[0.16em] text-cream/60">
              TERMINAL.exe
            </span>
            <button
              type="button"
              onClick={() => setTerminalOpen(false)}
              aria-label="Close terminal"
              className="flex h-7 w-7 items-center justify-center text-cream/50 hover:bg-sunset/15 hover:text-sunset"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="min-h-0 flex-1">
            <Terminal />
          </div>
        </div>
      ) : null}

      <PetPanel mobile />
    </div>
  );
}

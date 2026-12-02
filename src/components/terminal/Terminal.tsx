"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useDesktop } from "@/store/desktop";
import { profile } from "@/data/profile";
import { SECTIONS as S, type SectionId } from "@/lib/sections";
import { cn } from "@/lib/utils";

type LineKind = "command" | "out" | "error" | "system" | "success";

type Line = {
  id: string;
  kind: LineKind;
  content: React.ReactNode;
};

const makeId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;

const COMMANDS = [
  "help",
  "about",
  "profile",
  "skills",
  "projects",
  "experience",
  "achievements",
  "education",
  "contact",
  "github",
  "resume",
  "bbp",
  "clear",
  "whoami",
  "ls",
  "mochi",
  "date",
];

const FILES = Object.values(S).map((section) => section.file);

const descriptions: Record<string, string> = {
  help: "List every command that navigates the site",
  about: "Open ABOUT.txt",
  profile: "Open PROFILE.exe",
  skills: "Open SKILLS.sys",
  projects: "Open PROJECTS/",
  experience: "Open EXPERIENCE.log",
  achievements: "Open ACHIEVEMENTS/",
  education: "Jump to education",
  contact: "Open CONTACT.exe",
  github: "Open the GitHub profile",
  resume: "Open RESUME.pdf",
  bbp: "Open the BitBoundPay case study",
  clear: "Clear the terminal",
  whoami: "Print identity",
  ls: "List desktop files",
  mochi: "Summon Mochi",
  date: "Print the system time",
};

export function Terminal() {
  const open = useDesktop((state) => state.open);
  const setPetOpen = useDesktop((state) => state.setPetOpen);
  const sendMochi = useDesktop((state) => state.sendMochi);
  const terminalFocusSeq = useDesktop((state) => state.terminalFocusSeq);

  const [lines, setLines] = useState<Line[]>([
    {
      id: "intro-0",
      kind: "system",
      content: "Terminal ready — this is the portfolio's command navigation.",
    },
    {
      id: "intro-1",
      kind: "out",
      content: (
        <span>
          Commands open the matching window: <span className="text-sage">projects</span>,{" "}
          <span className="text-sage">about</span>, <span className="text-sage">contact</span>.
          Type <span className="text-sage">help</span> for the full list. TAB completes, ↑↓ walks
          history.
        </span>
      ),
    },
  ]);
  const [input, setInput] = useState("");
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const push = useCallback((kind: LineKind, content: React.ReactNode) => {
    setLines((prev) => [...prev, { id: makeId(), kind, content }]);
  }, []);

  const go = useCallback(
    (section: SectionId, message: string) => {
      open(section);
      push("success", message);
    },
    [open, push],
  );

  const run = useCallback(
    (raw: string) => {
      const command = raw.trim().toLowerCase();
      if (!command) return;
      push("command", raw.trim());
      history.current = [raw.trim(), ...history.current].slice(0, 40);
      historyIndex.current = -1;

      if (command === "clear") {
        setLines([]);
        return;
      }

      if (command === "help") {
        push(
          "out",
          <div className="mt-1 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
            {COMMANDS.map((name) => (
              <div key={name} className="flex items-baseline justify-between gap-3">
                <span className="text-cream">{name}</span>
                <span className="text-right text-cream/35">{descriptions[name]}</span>
              </div>
            ))}
          </div>,
        );
        return;
      }

      if (command === "ls") {
        push(
          "out",
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {FILES.map((file) => (
              <span key={file} className="text-cream/70">
                {file}
              </span>
            ))}
          </div>,
        );
        return;
      }

      if (command === "whoami") {
        push("out", `${profile.name} — ${profile.title}`);
        push("out", `${profile.companyFull} · ${profile.education.degree}, ${profile.education.institution} (${profile.education.year})`);
        return;
      }

      if (command === "date") {
        push("out", new Date().toString());
        return;
      }

      if (command === "github") {
        window.open(profile.github, "_blank", "noopener,noreferrer");
        push("success", `Opening ${profile.github} …`);
        return;
      }

      if (command === "mochi") {
        setPetOpen(true);
        sendMochi("wake");
        push("success", "mochi.exe: *stares at you* — panel opened.");
        return;
      }

      const routes: Partial<Record<string, [SectionId, string]>> = {
        about: ["about", "Opening ABOUT.txt …"],
        profile: ["profile", "Opening PROFILE.exe …"],
        skills: ["skills", "Opening SKILLS.sys …"],
        projects: ["projects", "Opening PROJECTS/ — flagship: BitBoundPay."],
        experience: ["experience", "Opening EXPERIENCE.log …"],
        achievements: ["achievements", "Opening ACHIEVEMENTS/ …"],
        education: ["experience", "Opening EXPERIENCE.log at education …"],
        contact: ["contact", "Opening CONTACT.exe …"],
        resume: ["resume", "Opening RESUME.pdf …"],
        bbp: ["projects", "Opening PROJECTS/ — BitBoundPay case study is first."],
      };

      const route = routes[command];
      if (route) {
        go(route[0], route[1]);
        return;
      }

      push(
        "error",
        <>
          command not found: <span className="text-sunset">{command}</span> — try{" "}
          <span className="text-sage">help</span>. (Not everything is a shell.)
        </>,
      );
    },
    [go, push, sendMochi, setPetOpen],
  );

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (terminalFocusSeq === 0) return;
    inputRef.current?.focus({ preventScroll: true });
  }, [terminalFocusSeq]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [lines]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      run(input);
      setInput("");
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.current.length) return;
      historyIndex.current = Math.min(historyIndex.current + 1, history.current.length - 1);
      setInput(history.current[historyIndex.current] ?? "");
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      historyIndex.current = Math.max(historyIndex.current - 1, -1);
      setInput(historyIndex.current === -1 ? "" : (history.current[historyIndex.current] ?? ""));
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const value = input.trim().toLowerCase();
      if (!value) return;
      const matches = COMMANDS.filter((name) => name.startsWith(value));
      if (matches.length === 1) {
        setInput(`${matches[0]} `);
      } else if (matches.length > 1) {
        push("system", `matches: ${matches.join("  ")}`);
      }
      return;
    }
    if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="flex h-full flex-col bg-[#070d09]">
      <div className="flex items-center gap-2 border-b border-sage/15 bg-sage/[0.04] px-3 py-1.5">
        <span className="h-1.5 w-1.5 bg-sage" aria-hidden="true" />
        <span className="font-mono text-[10px] text-cream/45">visitor@portfolio: ~</span>
        <span className="ml-auto font-label text-[8px] uppercase tracking-[0.16em] text-cream/25">
          navigation shell
        </span>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        onClick={() => inputRef.current?.focus()}
        className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-3 font-mono text-[11.5px] leading-relaxed"
      >
        {lines.map((line) => (
          <div key={line.id} className="flex gap-2">
            {line.kind === "command" ? (
              <span className="shrink-0 text-sage/70">visitor@portfolio:~$</span>
            ) : null}
            <div
              className={cn(
                "min-w-0 whitespace-pre-wrap break-words",
                line.kind === "command" && "text-cream",
                line.kind === "out" && "text-cream/65",
                line.kind === "error" && "text-sunset/90",
                line.kind === "system" && "text-sage/60",
                line.kind === "success" && "text-sage",
              )}
            >
              {line.content}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-sage/10 px-3 py-2">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {["help", "projects", "about", "contact", "clear"].map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                run(name);
                setInput("");
              }}
              className="border border-sage/15 px-1.5 py-0.5 font-mono text-[9.5px] text-cream/40 transition-colors hover:border-sage/40 hover:text-cream"
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="shrink-0 font-mono text-[11.5px] text-sage">visitor@portfolio:~$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            className="min-w-0 flex-1 border-0 bg-transparent font-mono text-[11.5px] text-cream placeholder:text-cream/20 focus:outline-none"
            placeholder="type a command…"
            aria-label="Terminal command input"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            autoCapitalize="none"
          />
          <span className="animate-caret h-3.5 w-[6px] bg-sage/70" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

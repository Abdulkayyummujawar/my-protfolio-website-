"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CircleDot,
  ExternalLink as ExternalIcon,
  Layers,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { projects, type Project } from "@/data/projects";
import { bitboundpay } from "@/data/bitboundpay";
import {
  Chip,
  ExternalLink,
  Hairline,
  NotePanel,
  Placeholder,
  SectionHeader,
  StatusDot,
  StatusPill,
  buttonStyles,
} from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

type View =
  | { kind: "archive" }
  | { kind: "bbp" }
  | { kind: "project"; project: Project };

const REAL_IMAGES: Record<string, string> = {
  "traffic-signal:0": "/projects/traffic-signal-prototype.webp",
};

export function ProjectsSection() {
  const [view, setView] = useState<View>({ kind: "archive" });

  if (view.kind === "bbp") {
    return <BitBoundPayStudy onBack={() => setView({ kind: "archive" })} />;
  }

  if (view.kind === "project") {
    return (
      <ProjectDetail
        project={view.project}
        onBack={() => setView({ kind: "archive" })}
      />
    );
  }

  return (
    <div className="p-5 sm:p-6">
      <SectionHeader
        code="PROJECTS/ · 03"
        title="Work, with the status attached."
        lead="A flagship platform, three AI products, and software and hardware built to learn the fundamentals. Pending details stay pending."
        right={
          <Chip tone="muted">
            <span className="font-mono">{projects.length.toString().padStart(2, "0")}</span>
            records
          </Chip>
        }
      />

      <button
        type="button"
        onClick={() => setView({ kind: "bbp" })}
        className="group relative mt-6 block w-full overflow-hidden border border-sage/30 bg-[linear-gradient(120deg,rgba(143,175,131,0.13),rgba(23,34,27,0.5)_45%,rgba(7,11,9,0.7))] p-4 text-left transition-colors hover:border-sage/55 sm:p-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="border border-sunset/40 bg-sunset/10 px-1.5 py-0.5 font-label text-[8px] uppercase tracking-[0.18em] text-sunset">
              Flagship
            </span>
            <span className="mono-label text-cream/30">01 / AI infrastructure</span>
          </div>
          <span className="flex items-center gap-1.5 font-label text-[9px] uppercase tracking-[0.16em] text-sage">
            <StatusDot />
            Live platform
          </span>
        </div>

        <h3 className="mt-3 font-display text-[26px] leading-none text-cream sm:text-[32px]">
          BitBoundPay
        </h3>
        <p className="mt-2 max-w-[65ch] text-[12.5px] leading-relaxed text-cream/55">
          {bitboundpay.summary}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {["Agents", "Memory & knowledge", "Tools & APIs", "Usage & credits"].map((tag) => (
              <span
                key={tag}
                className="border border-sage/15 px-1.5 py-0.5 font-mono text-[9.5px] text-cream/45"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="flex items-center gap-1.5 font-label text-[9px] uppercase tracking-[0.16em] text-sage transition-colors group-hover:text-sage-bright">
            Open case study
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </button>

      <div className="mt-6 flex items-center justify-between">
        <p className="mono-label text-cream/30">Archive — 02 to 08</p>
        <p className="mono-label text-cream/20">select a record</p>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setView({ kind: "project", project })}
            className="group flex h-full flex-col border border-sage/12 bg-deep/30 p-3.5 text-left transition-colors hover:border-sage/35 hover:bg-sage/[0.04]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="font-label text-[9px] tracking-[0.16em] text-cream/25">
                {project.order}
              </span>
              <StatusPill tone={project.status.tone} label={project.status.label} />
            </div>
            <h4 className="mt-2 text-[15px] leading-snug text-cream/90 transition-colors group-hover:text-cream">
              {project.title}
            </h4>
            <p className="mono-label mt-1 text-sage/45">{project.category}</p>
            <p className="mt-2 line-clamp-3 text-[12px] leading-relaxed text-cream/45">
              {project.summary}
            </p>
            <span className="mt-auto flex items-center gap-1.5 pt-3 font-label text-[8px] uppercase tracking-[0.16em] text-cream/30 transition-colors group-hover:text-sage">
              Open record
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <p className="mt-5 font-mono text-[10.5px] leading-relaxed text-cream/25">
        Repository links point to the public GitHub account where a project exists. Nothing
        else is linked or invented.
      </p>
    </div>
  );
}

function BackBar({ label, onBack }: { label: string; onBack: () => void }) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="group flex items-center gap-2 border border-sage/20 px-2.5 py-1.5 font-label text-[9px] uppercase tracking-[0.16em] text-cream/50 transition-colors hover:border-sage/45 hover:text-cream"
    >
      <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
      {label}
    </button>
  );
}

function BitBoundPayStudy({ onBack }: { onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="p-5 sm:p-6"
    >
      <BackBar label="Archive" onBack={onBack} />

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mono-label text-sunset/70">Flagship case study · 01</p>
          <h2 className="mt-2 font-display text-[34px] leading-none text-cream sm:text-[42px]">
            BitBoundPay
          </h2>
          <p className="mt-2 max-w-[56ch] text-[13px] leading-relaxed text-cream/60">
            {bitboundpay.tagline} {bitboundpay.summary}
          </p>
        </div>
        <ExternalLink href={bitboundpay.url} variant="primary">
          Visit live site
        </ExternalLink>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-sage/10 py-2.5">
        <span className="font-label text-[9px] uppercase tracking-[0.14em] text-cream/35">
          Role
        </span>
        <span className="font-mono text-[11px] text-cream/75">{bitboundpay.role}</span>
        <span className="ml-auto flex items-center gap-1.5 font-label text-[9px] uppercase tracking-[0.14em] text-sage">
          <StatusDot />
          public product live
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {bitboundpay.publicStatus.map((item) => (
          <div key={item.label} className="border border-sage/15 bg-deep/40 p-3">
            <p className="mono-label text-cream/30">{item.label}</p>
            <p className="mt-1.5 font-mono text-[11.5px] text-sage">{item.value}</p>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-cream/35">{item.note}</p>
          </div>
        ))}
      </div>

      <Hairline />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          <p className="mono-label text-sage/55">Overview</p>
          <div className="mt-2 space-y-3">
            {bitboundpay.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 28)} className="text-[12.5px] leading-[1.8] text-cream/60">
                {paragraph}
              </p>
            ))}
          </div>

          <p className="mono-label mt-5 text-sage/55">My contribution</p>
          <div className="mt-2 space-y-2">
            {bitboundpay.contributions.map((item) => (
              <div key={item.title} className="border-l border-sage/30 pl-3">
                <p className="text-[12.5px] text-cream/80">{item.title}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-cream/45">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 font-mono text-[9.5px] leading-relaxed text-cream/25">
            Role summary — not a claim about which features have shipped.
          </p>
        </div>

        <div>
          <p className="mono-label text-sage/55">Platform concepts</p>
          <ul className="mt-2 divide-y divide-sage/10 border-y border-sage/10">
            {bitboundpay.concepts.map((concept) => (
              <li key={concept.title} className="py-2.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[12px] text-cream/75">{concept.title}</p>
                  <span
                    className={cn(
                      "shrink-0 border px-1 py-0.5 font-label text-[7.5px] uppercase tracking-[0.12em]",
                      concept.evidence === "public"
                        ? "border-sage/35 text-sage/90"
                        : "border-cream/20 text-cream/35",
                    )}
                  >
                    {concept.evidence === "public" ? "public site" : "scope"}
                  </span>
                </div>
                <p className="mt-1 text-[10.5px] leading-relaxed text-cream/40">
                  {concept.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-2 font-mono text-[9.5px] leading-relaxed text-cream/25">
            “Public site” = described on bitboundpay.com. “Scope” = part of the platform
            direction, availability not asserted.
          </p>
        </div>
      </div>

      <Hairline />

      <p className="mono-label text-sage/55">How the platform fits together</p>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {bitboundpay.architecture.map((step) => (
          <div key={step.step} className="relative border border-sage/15 bg-deep/30 p-3">
            <span className="font-label text-[8px] tracking-[0.18em] text-sage/50">
              {step.step}
            </span>
            <p className="mt-1.5 text-[12.5px] text-cream/85">{step.label}</p>
            <p className="mt-1 text-[10.5px] leading-relaxed text-cream/40">{step.detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 font-mono text-[9.5px] text-cream/25">
        Conceptual model of the product scope — not an internal architecture diagram.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="border border-sage/15 bg-deep/30 p-3.5">
          <div className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-sage/60" aria-hidden="true" />
            <p className="mono-label text-cream/40">Technology areas</p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {bitboundpay.stack.areas.map((area) => (
              <span
                key={area}
                className="border border-sage/15 px-1.5 py-0.5 font-mono text-[10px] text-cream/55"
              >
                {area}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-cream/30">
            {bitboundpay.stack.note}
          </p>
        </div>

        <div className="border border-sage/15 bg-deep/30 p-3.5">
          <p className="mono-label text-cream/40">Product captures</p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {["Agent builder", "Playground", "Execution review"].map((label) => (
              <div
                key={label}
                className="flex aspect-[4/3] flex-col items-center justify-center border border-dashed border-sage/20 bg-void/40 p-1 text-center"
              >
                <CircleDot className="h-3 w-3 text-sage/25" aria-hidden="true" />
                <span className="mt-1 font-label text-[7px] uppercase leading-tight tracking-[0.1em] text-cream/25">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-cream/30">
            Frames reserved for real captures. No mock product UI is shown.
          </p>
        </div>
      </div>

      <Hairline />

      <p className="mono-label text-sage/55">Engineering challenges</p>
      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {bitboundpay.challenges.map((challenge) => (
          <div key={challenge.title} className="border-t border-sage/15 pt-2.5">
            <p className="text-[12px] text-cream/75">{challenge.title}</p>
            <p className="mt-1 text-[10.5px] leading-relaxed text-cream/40">{challenge.detail}</p>
          </div>
        ))}
      </div>

      <NotePanel title="What is not claimed here" className="mt-5">
        {bitboundpay.statusNote}
      </NotePanel>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <ExternalLink href={bitboundpay.url} variant="ghost">
          <ExternalIcon className="h-3.5 w-3.5" aria-hidden="true" />
          bitboundpay.com
        </ExternalLink>
        <span className="font-mono text-[10px] text-cream/25">
          Live product · role and platform scope as described
        </span>
      </div>
    </motion.div>
  );
}

function ProjectDetail({ project, onBack }: { project: Project; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="p-5 sm:p-6"
    >
      <BackBar label="Archive" onBack={onBack} />

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="mono-label text-sage/55">
            Record {project.order} · {project.category}
          </p>
          <h2 className="mt-2 font-display text-[28px] leading-tight text-cream sm:text-[34px]">
            {project.title}
          </h2>
          <p className="mt-2 max-w-[62ch] text-[12.5px] leading-relaxed text-cream/55">
            {project.summary}
          </p>
        </div>
        <StatusPill tone={project.status.tone} label={project.status.label} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.repo ? (
          <ExternalLink href={project.repo} variant="ghost" className="py-2">
            <GithubIcon className="h-3.5 w-3.5" />
            Repository
          </ExternalLink>
        ) : (
          <span className="inline-flex items-center gap-2 border border-sage/10 px-3 py-2 font-label text-[9px] uppercase tracking-[0.16em] text-cream/25">
            <GithubIcon className="h-3.5 w-3.5" />
            No public repository
          </span>
        )}
        {project.demo ? (
          <ExternalLink href={project.demo} variant="ghost" className="py-2">
            <ExternalIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Live demo
          </ExternalLink>
        ) : null}
        {project.facts?.map((fact) => (
          <span
            key={fact.label}
            className="inline-flex items-center gap-2 border border-sage/10 px-2.5 py-2 font-mono text-[10px] text-cream/45"
          >
            <span className="text-cream/25">{fact.label}:</span>
            {fact.value}
          </span>
        ))}
      </div>

      <Hairline />

      <p className="mono-label text-sage/55">Overview</p>
      <p className="mt-2 text-[12.5px] leading-[1.85] text-cream/60">{project.overview}</p>

      {project.problem ? (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="border-l border-sunset/40 pl-3">
            <p className="mono-label text-sunset/70">Problem</p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-cream/55">{project.problem}</p>
          </div>
          <div className="border-l border-sage/40 pl-3">
            <p className="mono-label text-sage/70">Solution</p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-cream/55">{project.solution}</p>
          </div>
        </div>
      ) : null}

      {project.contribution ? (
        <div className="mt-5">
          <p className="mono-label text-sage/55">My contribution</p>
          <ul className="mt-2 space-y-1.5">
            {project.contribution.map((item) => (
              <li key={item} className="flex gap-2 text-[12px] leading-relaxed text-cream/55">
                <span className="mt-[7px] h-1 w-1 shrink-0 bg-sage/60" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.technologies ? (
        <div className="mt-5">
          <p className="mono-label text-sage/55">Technologies</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-sage/15 bg-sage/[0.03] px-2 py-1 font-mono text-[10.5px] text-cream/55"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {project.architecture ? (
        <div className="mt-5">
          <p className="mono-label text-sage/55">Architecture / workflow</p>
          <ol className="mt-2 space-y-0">
            {project.architecture.map((step, index) => (
              <li key={step} className="relative flex gap-3 pb-2.5">
                <span className="relative flex w-5 shrink-0 justify-center">
                  <span className="mt-[5px] h-1.5 w-1.5 rounded-full border border-sage/50 bg-void" aria-hidden="true" />
                  {index < (project.architecture?.length ?? 0) - 1 ? (
                    <span className="absolute top-3 h-full w-px bg-sage/20" aria-hidden="true" />
                  ) : null}
                </span>
                <span className="font-mono text-[11.5px] leading-relaxed text-cream/55">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {project.challenges ? (
        <div className="mt-4">
          <p className="mono-label text-sage/55">Challenges</p>
          <ul className="mt-2 space-y-1.5">
            {project.challenges.map((item) => (
              <li key={item} className="flex gap-2 text-[12px] leading-relaxed text-cream/55">
                <span className="mt-[7px] h-1 w-1 shrink-0 bg-sunset/60" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.results ? (
        <div className="mt-4">
          <p className="mono-label text-sage/55">Results</p>
          <ul className="mt-2 space-y-1.5">
            {project.results.map((item) => (
              <li key={item} className="flex gap-2 text-[12px] leading-relaxed text-cream/55">
                <span className="mt-[7px] h-1 w-1 shrink-0 bg-sage/60" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.collection ? (
        <div className="mt-5">
          <p className="mono-label text-sage/55">Collection</p>
          <div className="mt-2 space-y-2">
            {project.collection.map((item) => (
              <div key={item.title} className="border border-sage/15 bg-deep/30 p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-[12.5px] text-cream/80">{item.title}</p>
                  <Chip tone={item.status === "Documented" ? "sage" : "muted"}>
                    {item.status}
                  </Chip>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-cream/40">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {project.images ? (
        <div className="mt-5">
          <p className="mono-label text-sage/55">Screenshots &amp; captures</p>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.images.map((image, index) => {
              const real = REAL_IMAGES[`${project.id}:${index}`];
              if (real) {
                return (
                  <figure key={image.caption} className="group">
                    <div className="relative aspect-[16/10] overflow-hidden border border-sage/20 bg-void">
                      <Image
                        src={real}
                        alt="Breadboard prototype of the four-way traffic signal controller."
                        fill
                        sizes="(min-width: 1024px) 380px, 90vw"
                        className="object-cover"
                      />
                      <div className="scanlines absolute inset-0 opacity-10" aria-hidden="true" />
                    </div>
                    <figcaption className="mt-2 flex items-start justify-between gap-3">
                      <span className="font-mono text-[11px] text-cream/60">{image.caption}</span>
                      <span className="text-right font-label text-[8px] uppercase tracking-[0.12em] text-cream/30">
                        {image.note}
                      </span>
                    </figcaption>
                  </figure>
                );
              }
              return (
                <Placeholder
                  key={image.caption}
                  caption={image.caption}
                  note={image.note}
                  compact
                />
              );
            })}
          </div>
        </div>
      ) : null}

      {project.needs?.length ? (
        <NotePanel title="Record incomplete" className="mt-5">
          <p>This page only contains what has been documented. Still needed:</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.needs.map((need) => (
              <span
                key={need}
                className="border border-sunset/25 px-1.5 py-0.5 font-mono text-[10px] text-cream/50"
              >
                {need}
              </span>
            ))}
          </div>
        </NotePanel>
      ) : null}

      {project.note ? (
        <p className="mt-4 font-mono text-[10px] leading-relaxed text-cream/30">{project.note}</p>
      ) : null}
    </motion.div>
  );
}

"use client";

import { Briefcase, ExternalLink as ExternalIcon, GraduationCap } from "lucide-react";
import { education, experience, timelineNote } from "@/data/timeline";
import { Chip, Hairline, SectionHeader, StatusDot } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <div className="p-5 sm:p-7">
      <SectionHeader
        code="EXPERIENCE.log · 05"
        title="What I am actually doing."
        lead="One active company, one degree in progress. No dates are invented to fill the gaps."
        right={
          <Chip tone="sage">
            <StatusDot />
            Present
          </Chip>
        }
      />

      <div className="mt-6">
        <p className="mono-label text-sage/55">Experience</p>
        <div className="mt-3 border-l border-sage/20 pl-4">
          {experience.map((entry) => (
            <article key={entry.id} className="relative pb-2">
              <span
                className="absolute -left-[21px] top-1.5 h-2 w-2 border border-sage/70 bg-void"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-2">
                <Briefcase className="h-3.5 w-3.5 text-sage/70" aria-hidden="true" />
                <h3 className="text-[15px] text-cream/90">{entry.org}</h3>
                <span className="border border-sage/25 px-1.5 py-0.5 font-label text-[8px] uppercase tracking-[0.14em] text-sage/80">
                  {entry.status}
                </span>
                <span className="ml-auto font-mono text-[10px] text-cream/30">{entry.period}</span>
              </div>
              <p className="mono-label mt-1 text-sage/50">{entry.role}</p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-cream/55">{entry.summary}</p>

              <ul className="mt-2.5 space-y-1.5">
                {entry.points.map((point) => (
                  <li key={point} className="flex gap-2 text-[11.5px] leading-relaxed text-cream/45">
                    <span className="mt-[6px] h-1 w-1 shrink-0 bg-sage/50" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              {entry.link ? (
                <a
                  href={entry.link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2.5 inline-flex items-center gap-1.5 font-label text-[9px] uppercase tracking-[0.16em] text-sage/70 transition-colors hover:text-sage"
                >
                  {entry.link.label}
                  <ExternalIcon className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      <Hairline />

      <div>
        <p className="mono-label text-sage/55">Education</p>
        <div className="mt-3 space-y-2">
          {education.map((entry) => (
            <article key={entry.id} className="border border-sage/15 bg-deep/30 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 text-sage/70" aria-hidden="true" />
                <h3 className="text-[14px] text-cream/90">{entry.role}</h3>
                <span className="ml-auto font-mono text-[10px] text-cream/30">{entry.period}</span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-cream/45">{entry.org}</p>
              <p className="mt-2 text-[12px] leading-relaxed text-cream/50">{entry.summary}</p>
              <ul className="mt-2 space-y-1.5">
                {entry.points.map((point) => (
                  <li key={point} className="flex gap-2 text-[11px] leading-relaxed text-cream/40">
                    <span className="mt-[6px] h-1 w-1 shrink-0 bg-sage/40" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "mt-4 border border-sage/10 bg-sage/[0.02] px-3 py-2",
          "font-mono text-[10px] leading-relaxed text-cream/30",
        )}
      >
        {timelineNote}
      </div>
    </div>
  );
}

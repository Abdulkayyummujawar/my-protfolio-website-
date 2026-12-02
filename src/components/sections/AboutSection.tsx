"use client";

import { GraduationCap, Quote } from "lucide-react";
import { aboutParagraphs, profile } from "@/data/profile";
import { education } from "@/data/timeline";
import { Chip, Hairline, SectionHeader } from "@/components/ui/Primitives";

export function AboutSection() {
  const school = education[0];

  return (
    <div className="p-5 sm:p-7">
      <SectionHeader
        code="ABOUT.txt · 02"
        title="A student building in public."
        lead="AI engineering, agents and automation — learned mostly by making things that have to work."
        right={<Chip tone="muted">2nd year · in progress</Chip>}
      />

      <div className="mt-6 space-y-4">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="text-[13px] leading-[1.85] text-cream/60">
            {paragraph}
          </p>
        ))}
      </div>

      <Hairline />

      <figure className="relative border border-sage/20 bg-[linear-gradient(140deg,rgba(143,175,131,0.07),rgba(7,11,9,0.3))] px-5 py-6">
        <Quote className="absolute right-4 top-4 h-5 w-5 text-sage/20" aria-hidden="true" />
        <blockquote className="max-w-[34ch] font-display text-[22px] leading-snug text-cream">
          &ldquo;{profile.philosophy}&rdquo;
        </blockquote>
        <figcaption className="mt-3 font-label text-[9px] uppercase tracking-[0.18em] text-sage/60">
          Personal philosophy
        </figcaption>
      </figure>

      <Hairline />

      <div>
        <div className="flex items-center gap-2">
          <GraduationCap className="h-3.5 w-3.5 text-sage/70" aria-hidden="true" />
          <p className="mono-label text-sage/55">Education</p>
        </div>
        <div className="mt-3 border border-sage/15 bg-deep/40 p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[14px] text-cream/90">{profile.education.degree}</p>
              <p className="mt-1 font-mono text-[11.5px] text-cream/50">
                {profile.education.institution}
              </p>
            </div>
            <Chip tone="sage">{profile.education.year}</Chip>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-cream/45">
            {school.summary} Degrees and dates are shown only as supplied — no invented
            timeline.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {[
          { label: "Building", value: "AI agents & automation" },
          { label: "Learning", value: "Software, hardware, systems" },
          { label: "Method", value: "Experiment, then ship" },
          { label: "Currently", value: "BitBoundPay AI layer" },
        ].map((item) => (
          <div key={item.label} className="flex items-baseline justify-between gap-3 border-t border-sage/10 py-2">
            <span className="mono-label text-cream/30">{item.label}</span>
            <span className="text-right font-mono text-[11px] text-cream/60">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

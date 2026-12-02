"use client";

import { Award, BadgeCheck, FileQuestion, Medal, Trophy } from "lucide-react";
import {
  achievements,
  certifications,
  credentialsNote,
  knowledgeAreas,
} from "@/data/credentials";
import { Chip, Hairline, SectionHeader } from "@/components/ui/Primitives";

export function AchievementsSection() {
  return (
    <div className="p-5 sm:p-7">
      <SectionHeader
        code="ACHIEVEMENTS/ · 06"
        title="Awards, kept honest."
        lead="Two competitions, two certifications. Where the certificate has not been supplied, the field says so."
        right={<Chip tone="muted">02 + 02</Chip>}
      />

      <div className="mt-6 space-y-3">
        {achievements.map((item, index) => (
          <article
            key={item.id}
            className="group relative border border-sage/18 bg-[linear-gradient(120deg,rgba(143,175,131,0.07),rgba(7,11,9,0.35))] p-4"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-sage/25 bg-sage/[0.06]">
                {index === 0 ? (
                  <Trophy className="h-4 w-4 text-sage/80" aria-hidden="true" />
                ) : (
                  <Medal className="h-4 w-4 text-sage/80" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[13.5px] leading-snug text-cream/90">{item.title}</h3>
                  <span className="border border-sage/35 px-1.5 py-0.5 font-label text-[8px] uppercase tracking-[0.14em] text-sage">
                    {item.award}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10.5px] text-cream/40">{item.event}</p>
                {item.note ? (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-cream/45">{item.note}</p>
                ) : null}
                {item.pending ? (
                  <p className="mt-2 flex items-center gap-1.5 font-label text-[8.5px] uppercase tracking-[0.12em] text-sunset/70">
                    <FileQuestion className="h-3 w-3" aria-hidden="true" />
                    {item.pending}
                  </p>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>

      <Hairline />

      <div className="flex items-center gap-2">
        <BadgeCheck className="h-3.5 w-3.5 text-sage/70" aria-hidden="true" />
        <p className="mono-label text-sage/55">Certifications</p>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {certifications.map((certification) => (
          <article key={certification.id} className="border border-sage/15 bg-deep/30 p-3.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-[13px] leading-snug text-cream/85">{certification.title}</h3>
              <Award className="h-3.5 w-3.5 shrink-0 text-sage/50" aria-hidden="true" />
            </div>
            <dl className="mt-2.5 space-y-1">
              {[
                ["Issuer", certification.issuer],
                ["Date", certification.date],
                ["Verification", certification.verification],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-2 border-t border-sage/[0.08] pt-1">
                  <dt className="mono-label text-cream/25">{label}</dt>
                  <dd className="text-right font-mono text-[9.5px] text-cream/45">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex aspect-[16/7] items-center justify-center border border-dashed border-sage/15 bg-void/40">
              <span className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/20">
                Certificate image pending
              </span>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-cream/30">{certification.note}</p>
          </article>
        ))}
      </div>

      <Hairline />

      <p className="mono-label text-sage/55">Knowledge &amp; practical experience</p>
      <p className="mt-1.5 max-w-[60ch] text-[11px] leading-relaxed text-cream/35">
        Kept separate from formal certifications — these are areas I have studied or used in
        builds, not credentials.
      </p>
      <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {knowledgeAreas.map((item) => (
          <div
            key={item.name}
            className="flex items-baseline justify-between gap-3 border-t border-sage/10 py-1.5"
          >
            <span className="text-[11.5px] text-cream/65">{item.name}</span>
            <span className="text-right font-mono text-[9.5px] text-cream/30">{item.note}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[10px] leading-relaxed text-cream/25">
        {credentialsNote}
      </p>
    </div>
  );
}

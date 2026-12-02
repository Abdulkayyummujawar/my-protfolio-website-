"use client";

import { currentlyLearning, skillCategories } from "@/data/skills";
import { Chip, Hairline, SectionHeader } from "@/components/ui/Primitives";

export function SkillsSection() {
  return (
    <div className="p-5 sm:p-7">
      <SectionHeader
        code="SKILLS.sys · 04"
        title="Tools, with the work attached."
        lead="No percentages, no progress bars. Each entry points at something that exists, or at coursework."
        right={<Chip tone="muted">04 categories</Chip>}
      />

      <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-2">
        {skillCategories.map((category) => (
          <section key={category.id} className="border border-sage/15 bg-deep/30 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] text-cream/90">{category.title}</h3>
              <span className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/25">
                {category.code}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-cream/40">{category.blurb}</p>

            <ul className="mt-3 space-y-1.5">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline gap-2 border-t border-sage/[0.08] pt-1.5"
                >
                  <span className="h-1 w-1 shrink-0 translate-y-[-1px] bg-sage/50" aria-hidden="true" />
                  <span className="text-[12px] text-cream/75">{item.name}</span>
                  <span className="ml-auto text-right font-mono text-[9.5px] text-cream/30">
                    {item.note}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Hairline />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mono-label text-sage/55">Currently learning</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {currentlyLearning.map((item) => (
              <span
                key={item}
                className="border border-sage/12 bg-sage/[0.03] px-2 py-1 font-mono text-[10.5px] text-cream/45"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <p className="max-w-[34ch] font-mono text-[10px] leading-relaxed text-cream/25">
          Proficiency is intentionally not scored. The projects and coursework are the
          evidence.
        </p>
      </div>
    </div>
  );
}

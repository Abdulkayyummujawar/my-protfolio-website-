"use client";

import { Printer } from "lucide-react";
import { profile } from "@/data/profile";
import { education, experience } from "@/data/timeline";
import { skillCategories } from "@/data/skills";
import { achievements, certifications } from "@/data/credentials";
import { projects } from "@/data/projects";
import { buttonStyles } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

export function ResumeSection() {
  const bbp = experience[0];

  return (
    <div className="p-4 sm:p-6">
      <div className="no-print mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mono-label text-sage/55">RESUME.pdf · 07</p>
          <p className="mt-1 text-[12px] text-cream/45">
            Generated from the information supplied — no invented dates or metrics.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className={cn(buttonStyles.primary, "gap-2")}
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          Print / Save PDF
        </button>
      </div>

      <article
        id="resume-sheet"
        className="mx-auto w-full max-w-[720px] border border-black/10 px-6 py-7 font-body text-[#15201a] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] sm:px-9 sm:py-9"
        style={{ backgroundColor: "#f6f1e4" }}
      >
        <header className="border-b border-[#15201a]/15 pb-4">
          <h1 className="font-display text-[30px] leading-none tracking-[-0.03em] sm:text-[34px]">
            {profile.name}
          </h1>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#3d5546]">
            {profile.title}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9.5px] text-[#4a5f52]">
            <span>{profile.email}</span>
            <span>Belagavi, India</span>
            <span>github.com/{profile.githubHandle}</span>
            <span>bitboundpay.com</span>
          </div>
        </header>

        <section className="mt-4">
          <h2 className="font-label text-[9px] uppercase tracking-[0.2em] text-[#6b7f70]">
            Summary
          </h2>
          <p className="mt-1.5 text-[11px] leading-[1.7] text-[#24382c]">{profile.intro}</p>
        </section>

        <section className="mt-4">
          <h2 className="font-label text-[9px] uppercase tracking-[0.2em] text-[#6b7f70]">
            Experience
          </h2>
          <div className="mt-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-[12px] font-medium">{bbp.org}</p>
              <span className="font-mono text-[9px] text-[#4a5f52]">{bbp.period}</span>
            </div>
            <p className="font-mono text-[9.5px] text-[#4a5f52]">{bbp.role}</p>
            <ul className="mt-1.5 space-y-1">
              {bbp.points.map((point) => (
                <li key={point} className="flex gap-1.5 text-[10.5px] leading-[1.6]">
                  <span className="mt-[5px] h-1 w-1 shrink-0 bg-[#3d5546]" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-4">
          <h2 className="font-label text-[9px] uppercase tracking-[0.2em] text-[#6b7f70]">
            Education
          </h2>
          <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[12px]">
              {education[0].role} — {education[0].org}
            </p>
            <span className="font-mono text-[9px] text-[#4a5f52]">{education[0].period}</span>
          </div>
        </section>

        <section className="mt-4">
          <h2 className="font-label text-[9px] uppercase tracking-[0.2em] text-[#6b7f70]">
            Selected projects
          </h2>
          <ul className="mt-1.5 space-y-1.5">
            {projects.slice(0, 4).map((project) => (
              <li key={project.id} className="text-[10.5px] leading-[1.6]">
                <span className="font-medium">{project.title}</span>
                <span className="text-[#4a5f52]"> — {project.summary}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4">
          <h2 className="font-label text-[9px] uppercase tracking-[0.2em] text-[#6b7f70]">
            Skills
          </h2>
          <div className="mt-1.5 space-y-1">
            {skillCategories.map((category) => (
              <p key={category.id} className="text-[10.5px] leading-[1.6]">
                <span className="font-medium">{category.title}: </span>
                {category.items.map((item) => item.name).join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <h2 className="font-label text-[9px] uppercase tracking-[0.2em] text-[#6b7f70]">
              Achievements
            </h2>
            <ul className="mt-1.5 space-y-1">
              {achievements.map((item) => (
                <li key={item.id} className="text-[10px] leading-[1.55]">
                  <span className="font-medium">{item.award}</span> — {item.title}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-label text-[9px] uppercase tracking-[0.2em] text-[#6b7f70]">
              Certifications
            </h2>
            <ul className="mt-1.5 space-y-1">
              {certifications.map((item) => (
                <li key={item.id} className="text-[10px] leading-[1.55]">
                  {item.title} <span className="text-[#4a5f52]">({item.issuer})</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="mt-5 border-t border-[#15201a]/15 pt-2 font-mono text-[8.5px] leading-relaxed text-[#6b7f70]">
          References and credential documents available on request. Dates are omitted where
          they were not provided rather than estimated.
        </footer>
      </article>

      <p className="no-print mt-3 text-center font-mono text-[10px] text-cream/25">
        Replace this generated sheet with your own PDF by dropping it in{" "}
        <span className="text-cream/40">public/resume/</span> and linking it here.
      </p>
    </div>
  );
}

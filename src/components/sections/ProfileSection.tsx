"use client";

import Image from "next/image";
import { ArrowUpRight, FolderOpen, Mail } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { profile, quickFacts } from "@/data/profile";
import { useDesktop } from "@/store/desktop";
import {
  Chip,
  ExternalLink,
  Hairline,
  SectionHeader,
  StatusDot,
  buttonStyles,
} from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

export function ProfileSection() {
  const open = useDesktop((state) => state.open);

  return (
    <div className="p-5 sm:p-7">
      <SectionHeader
        code="PROFILE.exe · 01"
        title="Abdulkayyum D. Mujawar"
        lead={profile.title}
        right={
          <Chip tone="sage">
            <StatusDot />
            {profile.availability}
          </Chip>
        }
      />

      <div className="mt-6 flex flex-col gap-6 sm:flex-row">
        <div className="relative aspect-[4/5] w-full max-w-[196px] shrink-0 overflow-hidden border border-sage/25 bg-desktop">
          <Image
            src="/avatar/abdulkayyum-illustration.webp"
            alt="Original illustrated portrait of Abdulkayyum at a CRT computer."
            width={880}
            height={1184}
            sizes="196px"
            className="h-full w-full object-cover"
          />
          <div className="scanlines absolute inset-0 opacity-20" aria-hidden="true" />
          <div className="absolute bottom-0 left-0 right-0 border-t border-sage/20 bg-void/80 px-2 py-1">
            <span className="font-label text-[8px] uppercase tracking-[0.14em] text-cream/50">
              operator_01
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-[13.5px] leading-[1.8] text-cream/65">{profile.intro}</p>

          <p className="mt-3 text-[13.5px] leading-[1.8] text-cream/50">
            Second-year B.E. Artificial Intelligence &amp; Data Science student at AITM,
            Belagavi — currently building at {profile.company}.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => open("projects")}
              className={cn(buttonStyles.primary, "gap-2")}
            >
              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
              View work
            </button>
            <button
              type="button"
              onClick={() => open("about")}
              className={buttonStyles.ghost}
            >
              About me
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <ExternalLink href={`mailto:${profile.email}`} variant="quiet">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email
            </ExternalLink>
            <ExternalLink href={profile.github} variant="quiet">
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </ExternalLink>
            <ExternalLink href={profile.companyUrl} variant="quiet">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              BitBoundPay
            </ExternalLink>
          </div>
        </div>
      </div>

      <Hairline />

      <dl className="grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2">
        {quickFacts.map((fact) => (
          <div key={fact.label} className="border-t border-sage/10 py-2.5">
            <dt className="mono-label text-cream/30">{fact.label}</dt>
            <dd className="mt-1 font-mono text-[12px] text-cream/75">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5">
        <p className="mono-label text-sage/55">Focus areas</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {profile.focus.map((item) => (
            <span
              key={item}
              className="border border-sage/15 bg-sage/[0.04] px-2 py-1 font-mono text-[10.5px] text-cream/55"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import type { SectionId } from "@/lib/sections";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Terminal } from "@/components/terminal/Terminal";

export function WindowContent({ id }: { id: SectionId }) {
  if (id === "terminal") return <Terminal />;

  const section = (() => {
    switch (id) {
      case "profile":
        return <ProfileSection />;
      case "about":
        return <AboutSection />;
      case "projects":
        return <ProjectsSection />;
      case "skills":
        return <SkillsSection />;
      case "experience":
        return <ExperienceSection />;
      case "achievements":
        return <AchievementsSection />;
      case "resume":
        return <ResumeSection />;
      case "contact":
        return <ContactSection />;
      default:
        return null;
    }
  })();

  return <div className="h-full overflow-y-auto overscroll-contain">{section}</div>;
}

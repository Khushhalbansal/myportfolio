"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import type { PortfolioContent } from "@/lib/portfolio-types";

export default function PortfolioHome({
  content,
}: {
  content: PortfolioContent;
}) {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main
        className={cn("bg-slate-100 dark:bg-transparent canvas-overlay-mode")}
      >
        <HeroSection profile={content.profile} />
        <SkillsSection />
        <ExperienceSection experience={content.experience} />
        <ProjectsSection projects={content.projects} />
        <ContactSection email={content.profile.email} />
      </main>
    </SmoothScroll>
  );
}

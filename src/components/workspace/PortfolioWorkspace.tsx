"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  usePortfolioSection,
  type PortfolioSection,
} from "@/components/providers/PortfolioSectionProvider";
import { OverviewStage } from "@/components/workspace/OverviewStage";
import { AboutStage } from "@/components/workspace/AboutStage";
import { ProjectsStage } from "@/components/workspace/ProjectsStage";
import { ExperienceStage } from "@/components/workspace/ExperienceStage";
import { SkillsStage } from "@/components/workspace/SkillsStage";
import { ActivitiesStage } from "@/components/workspace/ActivitiesStage";
import { Contact } from "@/components/sections/Contact";

const sectionOrder: { id: PortfolioSection; label: string }[] = [
  { id: "home", label: "Overview" },
  { id: "about", label: "About & Education" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills & CLI" },
  { id: "activities", label: "Activities & Certs" },
  { id: "contact", label: "Contact" },
];

export function PortfolioWorkspace() {
  const { activeSection, setActiveSection } = usePortfolioSection();

  const currentIdx = sectionOrder.findIndex((s) => s.id === activeSection);
  const prevSection = currentIdx > 0 ? sectionOrder[currentIdx - 1] : null;
  const nextSection =
    currentIdx < sectionOrder.length - 1 ? sectionOrder[currentIdx + 1] : null;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeSection === "home" && <OverviewStage />}
          {activeSection === "about" && <AboutStage />}
          {activeSection === "projects" && <ProjectsStage />}
          {activeSection === "experience" && <ExperienceStage />}
          {activeSection === "skills" && <SkillsStage />}
          {activeSection === "activities" && <ActivitiesStage />}
          {activeSection === "contact" && <Contact />}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Part-Wise Pager */}
      <div className="mt-8 flex items-center justify-between border-t border-slate-200/80 pt-6">
        {prevSection ? (
          <button
            type="button"
            onClick={() => setActiveSection(prevSection.id)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-blue-300 hover:text-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{prevSection.label}</span>
          </button>
        ) : (
          <div />
        )}

        <span className="hidden font-mono text-xs text-slate-400 sm:inline">
          {currentIdx + 1} / {sectionOrder.length}
        </span>

        {nextSection ? (
          <button
            type="button"
            onClick={() => setActiveSection(nextSection.id)}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            <span>Next: {nextSection.label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setActiveSection("home")}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-700"
          >
            <span>Back to Overview</span>
          </button>
        )}
      </div>
    </div>
  );
}


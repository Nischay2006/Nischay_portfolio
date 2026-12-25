"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  X,
} from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";
import { HinglishPipelineShowcase } from "@/components/projects/HinglishPipelineShowcase";
import { ExamSphereDashboardShowcase } from "@/components/projects/ExamSphereDashboardShowcase";
import { SmartSpotMobileShowcase } from "@/components/projects/SmartSpotMobileShowcase";
import { StudentStressMLShowcase } from "@/components/projects/StudentStressMLShowcase";
import { NmissionCommerceShowcase } from "@/components/projects/NmissionCommerceShowcase";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

interface ProjectQuickModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
}

export function ProjectQuickModal({
  project,
  onClose,
  onSelectProject,
}: ProjectQuickModalProps) {
  const [mounted, setMounted] = useState(false);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [project?.slug]);

  const currentIdx = project
    ? projects.findIndex((p) => p.slug === project.slug)
    : -1;
  const prevProject =
    currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < projects.length - 1
      ? projects[currentIdx + 1]
      : null;

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && prevProject && onSelectProject) {
        onSelectProject(prevProject);
      }
      if (e.key === "ArrowRight" && nextProject && onSelectProject) {
        onSelectProject(nextProject);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose, prevProject, nextProject, onSelectProject]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[95] flex flex-col bg-[#030406]/95 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full w-full flex-col overflow-hidden"
          >
            {/* Editorial Top Navigation Strip */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#030406]/95 px-5 py-3.5 sm:px-8">
              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
                <span className="font-bold text-sky-300">
                  {String(currentIdx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
                <span className="uppercase tracking-wider text-slate-300">
                  {project.category}
                </span>
                <span className="hidden text-slate-600 sm:inline">/</span>
                <span className="hidden text-slate-400 sm:inline">{project.duration}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="group inline-flex items-center gap-1.5 border border-white/20 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:border-sky-300 hover:text-sky-200"
                >
                  <span>Full Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project preview"
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Scrollable Case Study Content */}
            <div
              ref={scrollBodyRef}
              className="relative z-10 flex-1 overflow-y-auto px-5 py-6 sm:px-8 lg:px-10"
            >
              <div className="mx-auto max-w-6xl space-y-8 pb-10">
                {/* A. Editorial Project Introduction */}
                <motion.header
                  key={`header-${project.slug}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4 border-b border-white/10 pb-6"
                >
                  <h2 className="font-tagline text-2xl font-bold tracking-tight text-white sm:text-4xl">
                    {project.title}
                  </h2>
                  <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    {project.description}
                  </p>

                  {/* Tech Stack & Repository Link */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300"
                        >
                          <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 bg-[#F4F6FB] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#030406] transition-colors hover:bg-sky-300 hover:text-[#030406]"
                      >
                        <Github className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
                        <span>View Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="border border-dashed border-white/20 px-4 py-2 font-mono text-[11px] text-slate-400">
                        {project.githubNote}
                      </span>
                    )}
                  </div>
                </motion.header>

                {/* B & C. Domain-Specific Visual Showcase & Architecture */}
                <motion.div
                  key={`body-${project.slug}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                >
                  {project.slug === "multimodal-hinglish-deepfake-generation" && (
                    <HinglishPipelineShowcase project={project} />
                  )}
                  {project.slug === "examsphere-exam-management-system" && (
                    <ExamSphereDashboardShowcase project={project} />
                  )}
                  {project.slug === "smartspot-smart-parking-app" && (
                    <SmartSpotMobileShowcase project={project} />
                  )}
                  {project.slug === "student-stress-prediction-ml" && (
                    <StudentStressMLShowcase project={project} />
                  )}
                  {project.slug === "nmission-ecommerce-platform" && (
                    <NmissionCommerceShowcase project={project} />
                  )}
                </motion.div>

                {/* D. Technical Highlights & Implemented vs Proposed */}
                <div className="grid gap-6 border-t border-white/10 pt-6 md:grid-cols-12">
                  <div
                    className={cn(
                      "space-y-3",
                      project.caseStudy.implementedVsProposed
                        ? "md:col-span-7"
                        : "md:col-span-12"
                    )}
                  >
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">
                      Key Engineering Highlights
                    </p>
                    <ul
                      className={cn(
                        "border border-white/10 bg-[#090C12]",
                        project.caseStudy.implementedVsProposed
                          ? "divide-y divide-white/[0.08]"
                          : "grid divide-y divide-white/[0.08] md:grid-cols-2 md:divide-x md:divide-y-0"
                      )}
                    >
                      {project.caseStudy.highlights.slice(0, 6).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 border-b border-white/[0.08] p-3.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.caseStudy.implementedVsProposed && (
                    <div className="space-y-3 md:col-span-5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        Scope · Implemented vs Planned
                      </p>
                      <div className="divide-y divide-white/[0.08] border border-white/10 bg-[#090C12]">
                        <div className="p-4">
                          <p className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                            Actually Implemented
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                            {project.caseStudy.implementedVsProposed.implemented.map(
                              (item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 bg-emerald-400" />
                                  <span>{item}</span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                        <div className="p-4">
                          <p className="font-mono text-[10px] font-bold uppercase text-sky-300">
                            Proposed Future Extensions
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-slate-400">
                            {project.caseStudy.implementedVsProposed.proposed.map(
                              (item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 bg-sky-300" />
                                  <span>{item}</span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* E. Previous & Next Project Navigation */}
                <nav
                  aria-label="Project navigation"
                  className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2"
                >
                  {prevProject && onSelectProject ? (
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProject)}
                      className="group flex items-center justify-between border border-white/15 bg-[#090C12] p-5 text-left transition-colors hover:border-sky-300/60"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                          Previous Project
                        </span>
                        <p className="mt-1 font-display text-sm font-semibold text-white group-hover:text-sky-200">
                          {prevProject.title}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="group flex items-center gap-2 border border-white/10 bg-[#090C12] p-5 text-left font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                      <span>Return to Projects</span>
                    </button>
                  )}

                  {nextProject && onSelectProject ? (
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      className="group flex items-center justify-end border border-white/15 bg-[#090C12] p-5 text-right transition-colors hover:border-sky-300/60"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Next Project
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                        </span>
                        <p className="mt-1 font-display text-sm font-semibold text-white group-hover:text-sky-200">
                          {nextProject.title}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="group flex items-center justify-end gap-2 border border-white/10 bg-[#090C12] p-5 text-right font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <span>Back to Gallery</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  )}
                </nav>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

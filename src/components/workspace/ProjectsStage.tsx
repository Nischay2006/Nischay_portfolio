"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Github,
  ShieldAlert,
} from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectVisualPreview } from "@/components/projects/ProjectVisualPreview";
import { ProjectPipeline } from "@/components/projects/ProjectPipeline";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { cn } from "@/lib/utils";

const detailTabs = [
  { id: "overview", label: "Overview & Metrics" },
  { id: "preview", label: "Interactive Preview" },
  { id: "architecture", label: "Architecture & Pipeline" },
] as const;

type DetailTab = (typeof detailTabs)[number]["id"];

export function ProjectsStage() {
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");

  const activeProject =
    projects.find((p) => p.slug === selectedSlug) ?? projects[0];

  return (
    <div className="space-y-8 py-8 sm:py-12">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Engineering Case Studies"
          description="Select a project below to dynamically inspect its overview, interactive UI preview, and system architecture."
        />
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-700 md:self-auto"
        >
          <span>Archive View</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Interactive Project Selector */}
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project, idx) => {
          const isSelected = project.slug === activeProject.slug;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => {
                setSelectedSlug(project.slug);
                setActiveTab("overview");
              }}
              className={cn(
                "relative rounded-2xl border p-5 text-left transition-all",
                isSelected
                  ? "border-blue-600 bg-white shadow-md ring-1 ring-blue-600/20"
                  : "border-slate-200/90 bg-white/75 hover:border-slate-300 hover:bg-white"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-blue-700">
                  0{idx + 1}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {project.duration}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                {project.shortTitle}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                {project.category}
              </p>
            </button>
          );
        })}
      </div>

      {/* Dynamic Active Project Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.slug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28 }}
          className="card-official overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          {/* Project Header */}
          <div className="flex flex-col justify-between gap-5 border-b border-slate-200/80 pb-6 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {activeProject.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="h-3.5 w-3.5" />
                  {activeProject.duration}
                </span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {activeProject.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/projects/${activeProject.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>Open Full Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              {activeProject.githubUrl ? (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-slate-400"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              ) : (
                <span
                  title={activeProject.githubNote}
                  className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-slate-300 bg-slate-50 px-4 py-2.5 text-xs text-slate-500"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Repo Pending</span>
                </span>
              )}
            </div>
          </div>

          {/* Sub-Tab Bar */}
          <div className="mt-5 flex flex-wrap gap-1.5 rounded-full border border-slate-200 bg-slate-100/80 p-1 w-fit">
            {detailTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                  activeTab === tab.id
                    ? "text-white"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="project-stage-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-blue-700"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Sub-Tab Content */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {activeProject.caseStudy.ethicalNote && (
                    <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <p>{activeProject.caseStudy.ethicalNote}</p>
                    </div>
                  )}

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        Problem Statement
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {activeProject.caseStudy.problemStatement}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        Solution Overview
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {activeProject.caseStudy.overview}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
                      <p className="text-sm font-bold text-slate-900">
                        Key Engineering Achievements
                      </p>
                      <ul className="mt-3 space-y-2">
                        {activeProject.caseStudy.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm text-slate-600"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4 lg:col-span-5">
                      <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-sm font-bold text-slate-900">
                          Key Metrics
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {activeProject.keyMetrics.map((m) => (
                            <span
                              key={m}
                              className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-900"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-sm font-bold text-slate-900">
                          Technology Stack
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {activeProject.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "preview" && (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <p className="text-xs font-medium text-slate-500">
                    {activeProject.caseStudy.previewCaption}
                  </p>
                  <ProjectVisualPreview domain={activeProject.domain} interactive />
                </motion.div>
              )}

              {activeTab === "architecture" && (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeProject.caseStudy.pipeline ? (
                    <ProjectPipeline stages={activeProject.caseStudy.pipeline} />
                  ) : activeProject.caseStudy.architectureLayers ? (
                    <ArchitectureDiagram
                      layers={activeProject.caseStudy.architectureLayers}
                      accent={activeProject.domain === "android" ? "cyan" : "blue"}
                    />
                  ) : null}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}


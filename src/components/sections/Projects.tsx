"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectQuickModal } from "@/components/projects/ProjectQuickModal";
import type { Project } from "@/types/portfolio";

export function Projects() {
  const [inspectingProject, setInspectingProject] = useState<Project | null>(
    null
  );

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300">
              Selected Engineering Work · 01 — {String(projects.length).padStart(2, "0")}
            </p>
            <h2 className="font-tagline text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Systems Built &amp; Shipped
            </h2>
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Multimodal AI pipelines, university operations architecture, native Android systems, applied machine learning, and full-stack web engineering.
            </p>
          </div>

          <Link
            href="/projects"
            data-cursor="ALL"
            className="group inline-flex items-center gap-2 self-start border border-white/20 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-sky-300 hover:text-sky-200 md:self-auto"
          >
            <span>Archive View ({String(projects.length).padStart(2, "0")})</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetric Editorial Showcase List (Flagship Featured + Alternating Split Rows) */}
        <div className="divide-y divide-white/[0.08]">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              featured={index === 0}
              invertLayout={index % 2 === 1}
              onQuickInspect={setInspectingProject}
            />
          ))}
        </div>
      </div>

      <ProjectQuickModal
        project={inspectingProject}
        onClose={() => setInspectingProject(null)}
        onSelectProject={setInspectingProject}
      />
    </section>
  );
}

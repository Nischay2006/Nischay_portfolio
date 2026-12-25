"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectQuickModal } from "@/components/projects/ProjectQuickModal";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

const filters: { id: "all" | Project["domain"]; label: string }[] = [
  { id: "all", label: `All (${projects.length})` },
  { id: "ai", label: "Generative AI" },
  { id: "ml", label: "Machine Learning" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "android", label: "Android Mobile" },
];

export function ProjectsGalleryClient() {
  const [activeFilter, setActiveFilter] = useState<"all" | Project["domain"]>(
    "all"
  );
  const [inspectingProject, setInspectingProject] = useState<Project | null>(
    null
  );

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.domain === activeFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="border-b border-white/10 pb-8">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300">
          Projects Archive
        </p>
        <h1 className="mt-3 font-tagline text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Engineering Case Studies
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Detailed explorations across multimodal Generative AI, university systems architecture, Android development, machine learning, and e-commerce.
        </p>

        {/* Architectural Underline Filter Strip */}
        <div className="mt-8 flex flex-wrap gap-1 border-b border-white/[0.08]">
          {filters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "relative px-4 py-2.5 font-mono text-xs font-medium transition-colors",
                  active ? "text-white" : "text-slate-400 hover:text-slate-200"
                )}
              >
                {filter.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-sky-300"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-white/[0.08]">
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            featured={index === 0 && activeFilter === "all"}
            invertLayout={index % 2 === 1}
            onQuickInspect={setInspectingProject}
          />
        ))}
      </div>

      <ProjectQuickModal
        project={inspectingProject}
        onClose={() => setInspectingProject(null)}
        onSelectProject={setInspectingProject}
      />
    </div>
  );
}

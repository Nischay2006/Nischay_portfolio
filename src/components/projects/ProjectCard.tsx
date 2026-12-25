"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, Play } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ProjectVisualPreview } from "@/components/projects/ProjectVisualPreview";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
  onQuickInspect?: (project: Project) => void;
  featured?: boolean;
  invertLayout?: boolean;
}

export function ProjectCard({
  project,
  index = 0,
  onQuickInspect,
  featured = false,
  invertLayout = false,
}: ProjectCardProps) {
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group grid items-start gap-8 lg:grid-cols-12 lg:gap-12",
        featured ? "py-10 sm:py-12" : "py-12 sm:py-14"
      )}
    >
      {/* Editorial Details Column */}
      <div
        className={cn(
          "flex flex-col justify-between space-y-6",
          featured ? "lg:col-span-5" : "lg:col-span-6",
          !featured && invertLayout && "lg:order-last"
        )}
      >
        <div className="space-y-4">
          {/* Index + Category + Duration Meta Row */}
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-[11px]">
            <span className="text-base font-bold tracking-tight text-sky-300">
              {indexLabel}
            </span>
            <span className="uppercase tracking-[0.16em] text-slate-300">
              {project.category.split("|")[0].trim()}
            </span>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">{project.duration}</span>
          </div>

          {/* Primary Title & Description */}
          <div className="space-y-3">
            <h3
              className={cn(
                "font-display font-semibold tracking-tight text-white transition-colors group-hover:text-sky-200",
                featured ? "text-2xl sm:text-4xl" : "text-2xl sm:text-3xl"
              )}
            >
              <Link href={`/projects/${project.slug}`} data-cursor="OPEN">
                {project.title}
              </Link>
            </h3>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.description}
            </p>
          </div>

          {/* Technical Highlights (1–2 key engineering points) */}
          <ul className="space-y-2 border-l border-white/15 pl-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {project.caseStudy.highlights.slice(0, 2).map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          {/* Compact Typographic Tech Stack (Inline icons, zero pill spam) */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
            {project.technologies.slice(0, featured ? 7 : 6).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-slate-200"
              >
                <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 opacity-85" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Architectural Rectangular Actions (Primary / Secondary / Tertiary) */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {onQuickInspect && (
            <button
              type="button"
              onClick={() => onQuickInspect(project)}
              data-cursor="PREVIEW"
              className="group/btn inline-flex items-center gap-2 bg-[#F4F6FB] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#030406] transition-colors hover:bg-sky-300 hover:text-[#030406]"
            >
              <Play className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" />
              <span>Preview Project</span>
            </button>
          )}

          <Link
            href={`/projects/${project.slug}`}
            data-cursor="EXPLORE"
            className="group/link inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-sky-300/70 hover:text-sky-200"
          >
            <span>Explore Case Study</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
          </Link>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/repo inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs font-medium text-slate-400 transition-colors hover:text-white"
            >
              <Github className="h-3.5 w-3.5 transition-transform group-hover/repo:-translate-y-0.5" />
              <span>Repository</span>
              <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5" />
            </a>
          ) : (
            <span className="font-mono text-[11px] text-slate-500">
              {project.githubNote}
            </span>
          )}
        </div>
      </div>

      {/* Custom Domain Specimen Visual Column */}
      <div
        className={cn(featured ? "lg:col-span-7" : "lg:col-span-6")}
        data-cursor="INTERACT"
      >
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <ProjectVisualPreview
            domain={project.domain}
            slug={project.slug}
            interactive
          />
        </div>
      </div>
    </motion.article>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
} from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";
import { HinglishPipelineShowcase } from "@/components/projects/HinglishPipelineShowcase";
import { ExamSphereDashboardShowcase } from "@/components/projects/ExamSphereDashboardShowcase";
import { SmartSpotMobileShowcase } from "@/components/projects/SmartSpotMobileShowcase";
import { StudentStressMLShowcase } from "@/components/projects/StudentStressMLShowcase";
import { NmissionCommerceShowcase } from "@/components/projects/NmissionCommerceShowcase";
import { TechIcon } from "@/components/ui/TechIcon";

interface ProjectDetailsProps {
  project: Project;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const { caseStudy } = project;
  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < projects.length - 1
      ? projects[currentIdx + 1]
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Projects</span>
        </Link>

        <span className="font-mono text-xs text-slate-400">
          CASE STUDY {String(currentIdx + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* Editorial Header */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-8 space-y-6 border-b border-white/10 pb-10"
      >
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
          <span className="uppercase tracking-[0.18em] text-sky-300">
            {project.category}
          </span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-400">{project.duration}</span>
        </div>

        <h1 className="font-tagline text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {project.title}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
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
            <span className="border border-dashed border-white/20 px-4 py-2 font-mono text-xs text-slate-400">
              {project.githubNote}
            </span>
          )}
        </div>
      </motion.header>

      <div className="mt-8 space-y-8">
        {/* Domain-Specific Immersive Environment */}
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

        {/* Implemented vs Proposed Extensions */}
        {caseStudy.implementedVsProposed && (
          <section className="grid divide-y divide-white/[0.08] border border-white/10 bg-[#090C12] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-6 sm:p-8">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Actually Implemented
              </p>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {caseStudy.implementedVsProposed.implemented.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                Proposed Future Extensions
              </p>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {caseStudy.implementedVsProposed.proposed.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-sky-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Engineering Highlights */}
        <section className="space-y-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">
            Key Engineering Highlights
          </p>
          <ul className="grid divide-y divide-white/[0.08] border border-white/10 bg-[#090C12] md:grid-cols-2 md:divide-x md:divide-y-0">
            {caseStudy.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-white/[0.08] p-4 text-xs leading-relaxed text-slate-300 sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Case study navigation"
          className="grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex items-center justify-between border border-white/15 bg-[#090C12] p-5 transition-colors hover:border-sky-300/60"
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
            </Link>
          ) : (
            <Link
              href="/projects"
              className="group flex items-center gap-2 border border-white/10 bg-[#090C12] p-5 font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:border-white/30 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              <span>All Case Studies</span>
            </Link>
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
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
            </Link>
          ) : (
            <Link
              href="/projects"
              className="group flex items-center justify-end gap-2 border border-white/10 bg-[#090C12] p-5 text-right font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:border-white/30 hover:text-white"
            >
              <span>All Case Studies</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}

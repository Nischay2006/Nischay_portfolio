"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceStage() {
  return (
    <div className="space-y-8 py-8 sm:py-12">
      <SectionHeading
        eyebrow="Industry Experience"
        title="Software Engineering Experience"
        description="Enterprise Android development, relational database connectivity, and applied AI tooling in an industrial environment."
      />

      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="card-official rounded-3xl p-6 sm:p-10"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{exp.type}</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {exp.role}
                </h3>
                <p className="text-base font-bold text-blue-700">
                  {exp.company}
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 text-xs font-medium text-slate-600 sm:items-end">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-blue-700" />
                  {exp.duration}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                  {exp.location}
                </span>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-slate-600">
              {exp.summary}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {exp.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-medium text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}


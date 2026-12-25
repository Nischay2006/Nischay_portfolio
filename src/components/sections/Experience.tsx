"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/interactive/TiltCard";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Industry Experience"
          description="Enterprise software engineering combining native Android development, relational database architecture, and applied AI tooling."
        />

        <div className="mt-12 space-y-8">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24, rotate: -1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <TiltCard maxTilt={3}>
                <div className="glass-blue rounded-3xl p-6 transition-colors hover:border-sky-300/45 sm:p-10">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-sky-400/15 px-3 py-1 font-mono text-[11px] font-bold text-sky-300 uppercase">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.type}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {exp.role}
                      </h3>
                      <p className="text-base font-semibold text-sky-300">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-2 font-mono text-xs text-slate-300 sm:items-end">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#030406]/80 px-3.5 py-1.5">
                        <Calendar className="h-3.5 w-3.5 text-sky-300" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#030406]/80 px-3.5 py-1.5">
                        <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-slate-300">
                    {exp.summary}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#030406]/75 p-4 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

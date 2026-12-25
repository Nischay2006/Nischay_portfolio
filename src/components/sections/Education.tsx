"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { educationList } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/interactive/AnimatedCounter";
import { TiltCard } from "@/components/interactive/TiltCard";

export function Education() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="education"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation"
          description="Undergraduate computer science studies focused on software architecture, algorithms, and intelligent systems."
        />

        <div className="mt-12 space-y-6">
          {educationList.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18, rotate: 1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <TiltCard maxTilt={3}>
                <div className="glass-blue group rounded-3xl p-6 transition-colors hover:border-sky-300/45 sm:p-8 lg:p-10">
                  <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
                    {/* Left + Middle: College Campus Photo in front of College Name */}
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                      {!imageError && (
                        <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-2xl border border-sky-300/30 bg-[#030406] shadow-[0_14px_38px_rgba(0,0,0,0.85)] sm:h-40 sm:w-60 md:h-44 md:w-72">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/api/college-photo"
                            alt={`${edu.institution} campus`}
                            onError={() => setImageError(true)}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030406]/55 via-transparent to-transparent ring-1 ring-inset ring-white/10"
                          />
                        </div>
                      )}

                      <div className="space-y-2.5">
                        <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                          <GraduationCap className="h-4 w-4" />
                          <span>Undergraduate Degree</span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                          {edu.institution}
                        </h3>
                        <p className="text-base font-medium text-slate-300">
                          {edu.degree}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-sky-300" />
                            {edu.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: CGPA Card */}
                    <div className="flex shrink-0 items-center gap-4 self-start rounded-2xl border border-sky-300/35 bg-sky-400/10 px-6 py-5 lg:self-center">
                      <Award className="h-7 w-7 text-sky-300" />
                      <div>
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-200">
                          Current CGPA
                        </p>
                        <p className="font-display text-2xl font-bold tracking-tight text-white">
                          <AnimatedCounter value={8.48} decimals={2} suffix=" / 10.0" />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Award, Building2, Calendar, GraduationCap, MapPin } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/interactive/TiltCard";

const aboutFacts = [
  {
    label: "Degree",
    value: "B.Tech Computer Science and Engineering",
    icon: GraduationCap,
    accent: "text-sky-300",
  },
  {
    label: "University",
    value: "BML Munjal University",
    icon: Building2,
    accent: "text-cyan-300",
  },
  {
    label: "Graduation",
    value: "2028",
    icon: Calendar,
    accent: "text-sky-200",
  },
  {
    label: "CGPA",
    value: "8.48 / 10.0",
    icon: Award,
    accent: "text-emerald-400",
  },
  {
    label: "Location",
    value: "Gurugram, Haryana, India",
    icon: MapPin,
    accent: "text-sky-400",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-7">
            <SectionHeading
              eyebrow="About Me"
              title="Beyond the Code."
              description="Software engineering grounded in computer science fundamentals, Generative AI systems, and practical execution."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="glass-blue space-y-5 rounded-3xl p-6 text-base leading-relaxed text-slate-300 sm:p-9 sm:text-[17px]"
            >
              {personalInfo.aboutSummary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:pt-20">
            {aboutFacts.map((fact, idx) => {
              const Icon = fact.icon;
              return (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={idx === 0 ? "sm:col-span-2" : ""}
                >
                  <TiltCard maxTilt={4} className="h-full">
                    <div className="glass-blue flex h-full items-start gap-3.5 rounded-2xl p-5 transition-colors hover:border-sky-300/45">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#030406]/85">
                        <Icon className={`h-4 w-4 ${fact.accent}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                          {fact.label}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                          {fact.value}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

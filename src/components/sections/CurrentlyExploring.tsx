"use client";

import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { exploringTopics } from "@/data/exploring";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/interactive/TiltCard";

export function CurrentlyExploring() {
  return (
    <section
      id="exploring"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Continuous Learning"
            title="What I'm Exploring."
            description="Key engineering domains and AI disciplines where I am actively deepening my architectural understanding."
          />
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-[#090C12] px-4 py-2 font-mono text-xs font-semibold text-slate-300 md:self-auto">
            <Compass className="h-3.5 w-3.5 text-sky-300" />
            <span>Ongoing Learning &amp; Research</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {exploringTopics.map((topic, idx) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.015 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 220, damping: 22, delay: idx * 0.05 }}
            >
              <TiltCard maxTilt={4} className="h-full">
                <div className="glass-blue group h-full rounded-3xl p-6 transition-all hover:border-sky-300/45">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-sky-300/35 bg-sky-400/15 px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-200">
                      {topic.focusArea}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-sky-300 transition-transform group-hover:scale-125" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {topic.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

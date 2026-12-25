"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Blocks, BrainCircuit, Code, Database } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/interactive/TiltCard";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, typeof Code> = {
  languages: Code,
  frameworks: Blocks,
  tools: Database,
  concepts: BrainCircuit,
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleCategories =
    activeTab === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Toolkit"
            title="Skills & Technologies"
            description="Languages, frameworks, databases, and computer science concepts applied across projects and industry work."
          />

          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-[#090C12]/90 p-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                activeTab === "all"
                  ? "text-[#030406]"
                  : "text-slate-300 hover:text-white"
              )}
            >
              {activeTab === "all" && (
                <motion.span
                  layoutId="skill-tab-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300"
                />
              )}
              <span className="relative z-10">All</span>
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                  activeTab === cat.id
                    ? "text-[#030406]"
                    : "text-slate-300 hover:text-white"
                )}
              >
                {activeTab === cat.id && (
                  <motion.span
                    layoutId="skill-tab-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300"
                  />
                )}
                <span className="relative z-10">{cat.title.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = categoryIcons[category.id] ?? Code;
              const tilt = idx % 2 === 0 ? -1.2 : 1.2;
              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.97, rotate: tilt * 1.3 }}
                  animate={{ opacity: 1, scale: 1, rotate: visibleCategories.length === 1 ? 0 : tilt }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  whileHover={{ rotate: 0, y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className={cn(visibleCategories.length === 1 && "md:col-span-2")}
                >
                  <TiltCard maxTilt={4} className="h-full">
                    <div className="glass-blue h-full rounded-3xl p-7 transition-all hover:border-sky-300/45">
                      <div className="flex items-start gap-3.5 border-b border-white/10 pb-5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-300/35 bg-sky-400/15 text-sky-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-white">
                            {category.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-400">
                            {category.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {category.items.map((item) => (
                          <motion.span
                            key={item}
                            whileHover={{ y: -2, scale: 1.04 }}
                            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#030406]/85 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-300 hover:text-white"
                          >
                            <TechIcon name={item} className="h-3.5 w-3.5 shrink-0" />
                            <span>{item}</span>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

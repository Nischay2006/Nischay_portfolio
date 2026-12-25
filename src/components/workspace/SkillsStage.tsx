"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Blocks, BrainCircuit, Code, Database, Terminal } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DeveloperTerminal } from "@/components/interactive/DeveloperTerminal";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, typeof Code> = {
  languages: Code,
  frameworks: Blocks,
  tools: Database,
  concepts: BrainCircuit,
};

export function SkillsStage() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [showCli, setShowCli] = useState(false);

  const visibleCategories =
    activeTab === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <div className="space-y-8 py-8 sm:py-12">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Engineering Toolkit"
          description="Programming languages, frameworks, databases, and computer science concepts applied across projects and internships."
        />

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                activeTab === "all"
                  ? "text-white"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              {activeTab === "all" && (
                <motion.span
                  layoutId="skills-stage-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-0 rounded-full bg-slate-900"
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
                  "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  activeTab === cat.id
                    ? "text-white"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                {activeTab === cat.id && (
                  <motion.span
                    layoutId="skills-stage-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-slate-900"
                  />
                )}
                <span className="relative z-10">{cat.title.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowCli((prev) => !prev)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
              showCli
                ? "border-blue-700 bg-blue-700 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
            )}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>{showCli ? "Hide CLI" : "Open Interactive CLI"}</span>
          </button>
        </div>
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((category) => {
            const Icon = categoryIcons[category.id] ?? Code;
            return (
              <motion.div
                layout
                key={category.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className={cn(
                  "card-official rounded-3xl p-6 sm:p-7",
                  visibleCategories.length === 1 && "md:col-span-2"
                )}
              >
                <div className="flex items-start gap-3.5 border-b border-slate-200/80 pb-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {showCli && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <DeveloperTerminal />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


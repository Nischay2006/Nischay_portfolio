"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  Compass,
  Trophy,
  Users,
} from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { AchievementItem } from "@/types/portfolio";

const categoryIcons: Record<AchievementItem["category"], typeof Award> = {
  Certification: Award,
  Leadership: Trophy,
  Operations: Compass,
  Research: BookOpen,
  Practice: Code2,
};

const categoryStyles: Record<AchievementItem["category"], string> = {
  Certification: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Leadership: "border-blue-200 bg-blue-50 text-blue-700",
  Operations: "border-indigo-200 bg-indigo-50 text-indigo-700",
  Research: "border-violet-200 bg-violet-50 text-violet-700",
  Practice: "border-amber-200 bg-amber-50 text-amber-700",
};

export function ActivitiesStage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const categories = [
    "All",
    "Leadership",
    "Research",
    "Operations",
    "Certification",
    "Practice",
  ];

  const filtered =
    selectedCategory === "All"
      ? achievements
      : achievements.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8 py-8 sm:py-12">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Activities & Milestones"
          title="Leadership, Extra-Curriculars & Certifications"
          description="ACM ROCS research participation, Smart India Hackathon operations, BPL Cricket captaincy (1st position), ISRO IIRS certification, and LeetCode/Kaggle practice."
        />

        <div className="flex flex-wrap gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                selectedCategory === cat
                  ? "text-white"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              {selectedCategory === cat && (
                <motion.span
                  layoutId="activities-stage-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-0 rounded-full bg-slate-900"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => {
            const Icon =
              item.id === "hostel-rep"
                ? Users
                : categoryIcons[item.category] ?? Award;
            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="card-official flex flex-col justify-between rounded-3xl p-6 transition-shadow hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl border",
                        categoryStyles[item.category]
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-blue-700">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                  >
                    <span>Open LeetCode Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}


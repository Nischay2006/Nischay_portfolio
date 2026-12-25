"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ChevronDown,
  Code2,
  Compass,
  Download,
  Eye,
  FileText,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/interactive/TiltCard";
import { cn } from "@/lib/utils";
import type { AchievementItem } from "@/types/portfolio";

const categoryIcons: Record<AchievementItem["category"], typeof Award> = {
  Certification: Award,
  Leadership: Trophy,
  Operations: Compass,
  Research: BookOpen,
  Practice: Code2,
};

const categoryColors: Record<AchievementItem["category"], string> = {
  Certification: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  Leadership: "border-sky-300/35 bg-sky-400/15 text-sky-300",
  Operations: "border-cyan-300/35 bg-cyan-400/15 text-cyan-200",
  Research: "border-sky-200/35 bg-sky-300/15 text-sky-200",
  Practice: "border-sky-400/35 bg-sky-500/15 text-sky-300",
};

const cardTilts = [-1.8, 1.5, -1.2, 1.6, -1.5, 1.8];

export function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>("bpl-captain");
  const [previewItem, setPreviewItem] = useState<AchievementItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!previewItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [previewItem]);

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
    <section
      id="achievements"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Activities & Milestones"
            title="Leadership, Extra-Curriculars & Certifications"
            description="ACM ROCS research participation, Smart India Hackathon operations, BPL Cricket captaincy (1st position), ISRO IIRS certification, and competitive coding."
          />

          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-[#090C12]/90 p-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  selectedCategory === cat
                    ? "text-[#030406]"
                    : "text-slate-300 hover:text-white"
                )}
              >
                {selectedCategory === cat && (
                  <motion.span
                    layoutId="achievement-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const Icon =
                item.id === "hostel-rep"
                  ? Users
                  : categoryIcons[item.category] ?? Award;
              const isExpanded = expandedId === item.id;
              const tiltAngle = cardTilts[idx % cardTilts.length];
              const hasWorkingImage =
                item.media?.kind === "image" && !brokenImages[item.id];

              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 18, rotate: tiltAngle * 1.4 }}
                  animate={{ opacity: 1, y: 0, rotate: isExpanded ? 0 : tiltAngle }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  data-cursor="FLIP"
                  className="cursor-pointer"
                >
                  <TiltCard maxTilt={5}>
                    <div
                      className={cn(
                        "glass-blue flex flex-col justify-between rounded-3xl p-6 transition-all",
                        isExpanded
                          ? "border-sky-300/55 bg-[#0E141E]"
                          : "hover:border-white/30"
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "flex h-10 w-10 items-center justify-center rounded-2xl border",
                              categoryColors[item.category]
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </span>

                          <div className="flex items-center gap-2">
                            <span className="rounded-full border border-white/10 bg-[#030406]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase text-slate-300">
                              {item.category}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-slate-400 transition-transform duration-300",
                                isExpanded && "rotate-180 text-sky-300"
                              )}
                            />
                          </div>
                        </div>

                        <h3 className="mt-5 font-display text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs font-semibold text-sky-300">
                          {item.organization}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {item.description}
                        </p>

                        {/* Inline Thumbnail Strip for Photo Certificates & Team Photos */}
                        {hasWorkingImage && item.media && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewItem(item);
                            }}
                            aria-label={`Preview ${item.title}`}
                            className="group/thumb relative mt-4 block h-32 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#030406]"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.media.src}
                              alt={item.title}
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [item.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                            />
                            <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#030406]/90 via-transparent to-transparent p-3">
                              <span className="font-mono text-[10px] font-semibold text-sky-300">
                                Click to expand
                              </span>
                              <Eye className="h-3.5 w-3.5 text-white" />
                            </div>
                          </button>
                        )}
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
                        {item.media && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewItem(item);
                            }}
                            data-cursor="PREVIEW"
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-cyan-200 px-4 py-1.5 text-xs font-bold text-[#030406] shadow-md transition-transform hover:scale-[1.03]"
                          >
                            {item.media.kind === "pdf" ? (
                              <FileText className="h-3.5 w-3.5" />
                            ) : (
                              <Eye className="h-3.5 w-3.5" />
                            )}
                            <span>{item.media.label}</span>
                          </button>
                        )}

                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 px-4 py-1.5 text-xs font-bold text-[#030406] transition-all hover:from-sky-300 hover:to-cyan-200"
                          >
                            <span>Open LeetCode Profile</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Achievement Photo / PDF Certificate Preview Lightbox */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {previewItem && previewItem.media && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={previewItem.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPreviewItem(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-[#030406]/95 p-4 backdrop-blur-xl sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-sky-300/30 bg-[#090C12] shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                        {previewItem.organization} · {previewItem.category}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-white sm:text-xl">
                        {previewItem.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={previewItem.media.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-300 hover:text-white"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        <span>Open Tab</span>
                      </a>

                      {previewItem.media.kind === "pdf" && (
                        <a
                          href={previewItem.media.src}
                          download={`${previewItem.id}.pdf`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-sky-300 px-3.5 py-1.5 text-xs font-bold text-[#030406] transition-colors hover:bg-sky-200"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download PDF</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setPreviewItem(null)}
                        aria-label="Close preview"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 overflow-auto bg-[#030406] p-4 sm:p-6">
                    {previewItem.media.kind === "pdf" ? (
                      <iframe
                        src={previewItem.media.src}
                        title={previewItem.title}
                        className="h-[68vh] w-full rounded-2xl border border-white/10 bg-white"
                      />
                    ) : (
                      <div className="flex justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={previewItem.media.src}
                          alt={previewItem.title}
                          className="max-h-[70vh] w-auto rounded-2xl border border-white/10 object-contain shadow-2xl"
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

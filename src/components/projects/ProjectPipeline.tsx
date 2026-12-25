"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { PipelineStage } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectPipelineProps {
  stages: PipelineStage[];
}

export function ProjectPipeline({ stages }: ProjectPipelineProps) {
  const [selectedId, setSelectedId] = useState<string>(stages[0]?.id ?? "");
  const activeStage = stages.find((s) => s.id === selectedId) ?? stages[0];

  if (!activeStage) return null;

  return (
    <div className="border border-white/10 bg-[#090C12]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-sky-300">
            Pipeline Architecture
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-white">
            End-to-End Multimodal Synthesis Flow
          </h3>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Select a stage to inspect
        </span>
      </div>

      <div className="grid divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {stages.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              className={cn(
                "group relative flex flex-col justify-between border-b border-white/[0.08] p-5 text-left transition-colors",
                isSelected
                  ? "bg-sky-400/[0.08]"
                  : "bg-transparent hover:bg-white/[0.025]"
              )}
            >
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-sky-300"
                />
              )}
              <div>
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className={isSelected ? "font-bold text-sky-300" : "text-slate-500"}>
                    {stage.step}
                  </span>
                  <span className="uppercase tracking-wider text-emerald-400/90">
                    {stage.status}
                  </span>
                </div>
                <p className="mt-2 font-display text-sm font-semibold text-white">
                  {stage.title}
                </p>
                <p className="mt-1 text-xs text-slate-400">{stage.subtitle}</p>
              </div>

              {stage.technologies && stage.technologies.length > 0 && (
                <p className="mt-4 font-mono text-[10px] text-slate-500">
                  {stage.technologies.join(" · ")}
                </p>
              )}
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeStage.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="border-t border-white/10 bg-[#030406] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-sky-300">
              [{activeStage.step}]
            </span>
            <h4 className="font-display text-base font-semibold text-white">
              {activeStage.title}
            </h4>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            {activeStage.subtitle}
          </span>
        </div>

        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-300">
          {activeStage.details}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-slate-500">
          {stages.map((s, idx) => (
            <span key={s.id} className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={cn(
                  "transition-colors hover:text-white",
                  s.id === activeStage.id && "font-bold text-sky-300"
                )}
              >
                {s.step}
              </button>
              {idx < stages.length - 1 && <ArrowRight className="h-3 w-3 opacity-35" />}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

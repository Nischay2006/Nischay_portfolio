"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  Film,
  FlaskConical,
  Pause,
  Play,
  Wrench,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface HinglishPipelineShowcaseProps {
  project: Project;
}

type DossierTab = "pipeline" | "challenge" | "models";

export function HinglishPipelineShowcase({ project }: HinglishPipelineShowcaseProps) {
  const { caseStudy } = project;
  const stages = caseStudy.pipeline ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<DossierTab>("pipeline");

  const activeStage = stages[activeIndex] ?? stages[0];

  return (
    <div className="space-y-7">
      {/* Primary Visual Showcase: Real Video Comparison + 3 Engineering Features */}
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
            <Film className="h-3.5 w-3.5" />
            Original Reference vs After LLM Output
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Reference &amp; Pipeline Output
          </span>
        </div>

        <div className="grid divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="grid gap-4 p-5 sm:grid-cols-2 lg:col-span-8">
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-sky-300">01 · ORIGINAL REFERENCE</span>
                <span className="text-slate-500">Input Clip</span>
              </div>
              <video
                src="/orignal.mp4"
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full border border-white/10 bg-black object-contain"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-emerald-400">02 · AFTER LLM (SYNTHESIZED)</span>
                <span className="text-slate-500">Devanagari + English</span>
              </div>
              <video
                src="/after_llm.mp4"
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full border border-white/10 bg-black object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between divide-y divide-white/[0.08] bg-[#05070A] lg:col-span-4">
            <div className="p-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                01 · Script Normalization
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-white">
                LLM Hinglish Refinement
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Gemini 2.5 Flash / Llama 3 converts Romanized Hindi to Devanagari while preserving English words.
              </p>
            </div>

            <div className="p-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                02 · Zero-Shot Audio + Lip Sync
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-white">
                Whisper · IndicF5 · MuseTalk
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                IndicF5 clones reference cadence reconstructed via Vocos and synced with MuseTalk.
              </p>
            </div>

            <div className="p-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                03 · UTF-8 Chunking Fix
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-white">
                ~22s → 8.46s (221-char input)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Fixed byte-vs-character length calculation for natural timing on a 10.13s clip.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Engineering Dossier */}
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#05070A] px-4">
          <div className="flex flex-wrap font-mono text-[11px]">
            {(
              [
                { id: "pipeline", label: "01. 8-Stage Pipeline" },
                { id: "challenge", label: "02. Latency Fix & Overview" },
                { id: "models", label: "03. Models & Evaluation" },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative px-4 py-3 font-medium transition-colors",
                    active ? "text-white" : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {tab.label}
                  {active && (
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-300" />
                  )}
                </button>
              );
            })}
          </div>

          {activeTab === "pipeline" && (
            <button
              type="button"
              onClick={() => {
                setAutoPlaying((prev) => !prev);
                setActiveIndex((prev) => (prev + 1) % Math.max(1, stages.length));
              }}
              className="my-1.5 inline-flex items-center gap-1.5 border border-white/20 px-3 py-1 font-mono text-[11px] text-white transition-colors hover:border-sky-300 hover:text-sky-200"
            >
              {autoPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>Step Stage</span>
            </button>
          )}
        </div>

        {activeTab === "pipeline" && (
          <div>
            <div className="grid divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {stages.map((stage, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setAutoPlaying(false);
                      setActiveIndex(idx);
                    }}
                    className={cn(
                      "relative border-b border-white/[0.08] p-4 text-left transition-colors",
                      active ? "bg-sky-400/[0.08]" : "hover:bg-white/[0.02]"
                    )}
                  >
                    {active && (
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-sky-300" />
                    )}
                    <span className={cn("font-mono text-[10px] font-bold", active ? "text-sky-300" : "text-slate-500")}>
                      STAGE {stage.step}
                    </span>
                    <p className="mt-1 font-display text-sm font-semibold text-white">
                      {stage.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">{stage.subtitle}</p>
                  </button>
                );
              })}
            </div>

            {activeStage && (
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="border-t border-white/10 bg-[#030406] px-5 py-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-sky-300">
                      [{activeStage.step}]
                    </span>
                    <h4 className="font-display text-sm font-semibold text-white sm:text-base">
                      {activeStage.title}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-emerald-400">
                    <Cpu className="h-3 w-3" />
                    {activeStage.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {activeStage.details}
                </p>
              </motion.div>
            )}
          </div>
        )}

        {activeTab === "challenge" && (
          <div className="space-y-5 p-5 sm:p-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Problem Statement
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {caseStudy.problemStatement}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  Proposed Solution
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {caseStudy.overview}
                </p>
              </div>
            </div>

            {caseStudy.technicalChallenge && (
              <div className="border border-white/10 bg-[#030406]">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <Wrench className="h-3.5 w-3.5 text-sky-300" />
                  <h4 className="font-display text-sm font-semibold text-white">
                    {caseStudy.technicalChallenge.title}
                  </h4>
                </div>
                <div className="grid divide-y divide-white/[0.08] md:grid-cols-2 md:divide-x md:divide-y-0">
                  <div className="p-4">
                    <p className="font-mono text-[10px] font-bold uppercase text-rose-300">
                      Root Cause
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {caseStudy.technicalChallenge.rootCause}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                      Implemented Fix
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                      {caseStudy.technicalChallenge.fix}
                    </p>
                  </div>
                </div>
                <div className="grid divide-y divide-white/[0.08] border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {caseStudy.technicalChallenge.metrics.map((m) => (
                    <div key={m.label} className="p-4">
                      <p className="font-mono text-[10px] text-slate-400">{m.label}</p>
                      <p className="mt-1 font-mono text-xs text-rose-300 line-through">{m.before}</p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-emerald-300">{m.after}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "models" && (
          <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-2">
            {caseStudy.modelExplanations && (
              <div className="space-y-3">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  Model Stack Breakdown
                </p>
                <div className="divide-y divide-white/[0.08] border border-white/10 bg-[#030406]">
                  {caseStudy.modelExplanations.map((model) => (
                    <div key={model.name} className="p-3.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-display text-sm font-semibold text-white">
                          {model.name}
                        </p>
                        <span className="font-mono text-[10px] text-slate-400">
                          {model.role}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {model.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {caseStudy.evaluationMethodology && (
              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Results &amp; Evaluation</span>
                </p>
                <div className="border border-white/10 bg-[#030406] p-4">
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {caseStudy.evaluationMethodology.summary}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {caseStudy.evaluationMethodology.metrics.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

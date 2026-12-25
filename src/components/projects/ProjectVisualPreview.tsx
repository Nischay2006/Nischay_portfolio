"use client";

import { useState } from "react";
import { ArrowRight, Car, Play, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

interface ProjectVisualPreviewProps {
  domain: Project["domain"];
  slug?: string;
  interactive?: boolean;
}

const initialParkingSlots = [
  { id: "A1", occupied: true },
  { id: "A2", occupied: false },
  { id: "A3", occupied: false },
  { id: "B1", occupied: true },
  { id: "B2", occupied: false },
  { id: "B3", occupied: true },
] as const;

export function ProjectVisualPreview({
  domain,
  slug,
  interactive = false,
}: ProjectVisualPreviewProps) {
  const [selectedSlot, setSelectedSlot] = useState<string>("A2");
  const [examView, setExamView] = useState<"clash" | "duty">("clash");
  const [stressIndex, setStressIndex] = useState<number>(62);

  // 1. Multi-Modal Hinglish Deepfake Generation — Dark AI Lab Film & Refinement Specimen
  if (slug === "multimodal-hinglish-deepfake-generation" || domain === "ai") {
    return (
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-2 text-slate-200">
            <Play className="h-3 w-3 text-sky-300" />
            SPECIMEN 01 · HINGLISH DUBBING PIPELINE
          </span>
          <span>12 COMPONENTS</span>
        </div>

        {/* Clean Dual-Frame Video Thumbnail Preview */}
        <div className="grid grid-cols-2 divide-x divide-white/[0.08] border-b border-white/[0.08]">
          <div className="relative bg-black p-2.5">
            <video
              src="/orignal.mp4"
              muted
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-black object-cover opacity-85"
            />
            <span className="mt-2 block font-mono text-[10px] text-slate-400">
              INPUT · Reference Clip
            </span>
          </div>
          <div className="relative bg-black p-2.5">
            <video
              src="/after_llm.mp4"
              muted
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-black object-cover"
            />
            <span className="mt-2 block font-mono text-[10px] text-sky-300">
              OUTPUT · After LLM + MuseTalk
            </span>
          </div>
        </div>

        {/* Script Refinement & Audio Bug Fix Strip */}
        <div className="grid divide-y divide-white/[0.08] sm:grid-cols-12 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              LLM Script Normalization
            </p>
            <p className="mt-1.5 font-mono text-xs text-slate-300">
              &quot;Aaj hum API scaling samjhenge&quot;
            </p>
            <p className="mt-1 font-mono text-xs text-emerald-300">
              → &quot;आज हम <span className="text-sky-300">API scaling</span> समझेंगे&quot;
            </p>
          </div>
          <div className="flex flex-col justify-center bg-[#030406] p-4 sm:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              IndicF5 UTF-8 Fix (221 Chars)
            </p>
            <p className="mt-1 font-mono text-xs text-slate-400 line-through">
              ~22.00s (2-chunk split)
            </p>
            <p className="font-mono text-sm font-semibold text-white">
              8.46s <span className="text-[11px] font-normal text-slate-400">/ 10.13s clip</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 2. ExamSphere — Minimal Monospace Operational Ledger Preview
  if (slug === "examsphere-exam-management-system") {
    return (
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[10px]">
          <span className="text-slate-200">EXAMSPHERE · ADMIN LEDGER</span>
          <span className="text-emerald-400">40 / 40 TESTS PASS</span>
        </div>

        {interactive && (
          <div className="flex border-b border-white/[0.08] font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setExamView("clash")}
              className={cn(
                "flex-1 border-r border-white/[0.08] py-2 font-medium transition-colors",
                examView === "clash"
                  ? "bg-white/[0.06] text-white"
                  : "text-slate-500 hover:text-slate-200"
              )}
            >
              Clash Guard
            </button>
            <button
              type="button"
              onClick={() => setExamView("duty")}
              className={cn(
                "flex-1 py-2 font-medium transition-colors",
                examView === "duty"
                  ? "bg-white/[0.06] text-white"
                  : "text-slate-500 hover:text-slate-200"
              )}
            >
              Duty Cap (Max 4)
            </button>
          </div>
        )}

        <div className="divide-y divide-white/[0.06] p-4 font-mono text-[11px]">
          {examView === "clash" ? (
            <>
              <div className="flex items-center justify-between pb-2.5">
                <span className="text-slate-400">Timetable Rule Engine</span>
                <span className="text-emerald-300">0 Duplicate Clashes</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-400">Functional Scope</span>
                <span className="text-white">10 Integrated Modules</span>
              </div>
              <div className="flex items-center justify-between pt-2.5">
                <span className="text-slate-400">Alerts Dispatch</span>
                <span className="text-sky-300">EmailJS + UFM Case IDs</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between pb-2.5">
                <span className="text-slate-400">Hard Duty Ceiling</span>
                <span className="text-white">Max 4 Duties / Faculty</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-400">Overlap Constraint</span>
                <span className="text-emerald-300">Double-Booking Blocked</span>
              </div>
              <div className="flex items-center justify-between pt-2.5">
                <span className="text-slate-400">Camera Verification</span>
                <span className="text-sky-300">Invigilator Attendance UI</span>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // 3. SmartSpot — Realistic Restrained Android Lot Slice
  if (slug === "smartspot-smart-parking-app" || domain === "android") {
    return (
      <div className="border border-white/10 bg-[#090C12] p-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5 text-slate-200">
            <Car className="h-3.5 w-3.5 text-sky-300" />
            SMARTSPOT ANDROID · LOT MATRIX
          </span>
          <span className="text-slate-400">JAVA · XML · MYSQL</span>
        </div>

        <div className="mx-auto my-4 max-w-[240px] rounded-[24px] border border-white/20 bg-[#0D1117] p-3.5 shadow-xl">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/15" />
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>ZONE A · LIVE</span>
            <span className="text-emerald-400">3 OPEN</span>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {initialParkingSlots.map((slot) => {
              const isSelected = selectedSlot === slot.id && !slot.occupied;
              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={!interactive || slot.occupied}
                  onClick={() => !slot.occupied && setSelectedSlot(slot.id)}
                  className={cn(
                    "border py-2 font-mono text-[11px] font-bold transition-colors",
                    slot.occupied
                      ? "cursor-not-allowed border-rose-500/35 bg-rose-500/10 text-rose-300"
                      : isSelected
                        ? "border-emerald-300 bg-emerald-400 text-[#030406]"
                        : "border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                  )}
                >
                  {slot.id}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px]">
            <span className="text-slate-300">Selected: {selectedSlot}</span>
            <span className="text-sky-300">QR Pass Ready</span>
          </div>
        </div>
      </div>
    );
  }

  // 4. Student Stress Prediction — Clean ML Score Readout
  if (slug === "student-stress-prediction-ml" || domain === "ml") {
    const band = stressIndex < 35 ? "Low" : stressIndex < 68 ? "Medium" : "High";
    return (
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[10px]">
          <span className="text-slate-200">STRESS CLASSIFICATION · STREAMLIT</span>
          <span className="text-slate-400">STRATIFIED K-FOLD</span>
        </div>

        <div className="space-y-4 p-4">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Formula Factor Score
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-white">
                {stressIndex}{" "}
                <span className="font-mono text-xs font-normal text-slate-400">
                  / 100 · {band} Stress
                </span>
              </p>
            </div>
            <span className="font-mono text-[10px] text-sky-300">
              10 Likert Inputs
            </span>
          </div>

          {interactive && (
            <input
              type="range"
              min={10}
              max={95}
              value={stressIndex}
              aria-label="Simulate stress factor score"
              onChange={(e) => setStressIndex(Number(e.target.value))}
              className="h-1 w-full cursor-pointer appearance-none bg-white/15 accent-sky-300"
            />
          )}

          <div className="grid grid-cols-2 border-t border-white/[0.08] pt-3 font-mono text-[10px] text-slate-400">
            <span>Models: LR · DT · KNN · SVM · RF</span>
            <span className="text-right text-slate-200">Criterion: Macro F1</span>
          </div>
        </div>
      </div>
    );
  }

  // 5. NMISSION — Architectural E-Commerce Request Flow Preview
  return (
    <div className="border border-white/10 bg-[#090C12]">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-slate-200">
          <Terminal className="h-3 w-3 text-sky-300" />
          NMISSION · STREETWEAR STORE
        </span>
        <span className="text-slate-400">MERN / VANILLA JS</span>
      </div>

      <div className="divide-y divide-white/[0.06] p-4 font-mono text-[11px]">
        <div className="flex items-center justify-between pb-2.5">
          <span className="text-slate-400">Client State</span>
          <span className="text-white">Frosted Cart · localStorage ID</span>
        </div>
        <div className="flex items-center justify-between py-2.5">
          <span className="text-slate-400">Checkout Flow</span>
          <span className="text-sky-300">Single-Page Multi-Step Modal</span>
        </div>
        <div className="flex items-center justify-between pt-2.5">
          <span className="text-slate-400">Order Route</span>
          <span className="inline-flex items-center gap-1 text-emerald-300">
            POST /api/orders <ArrowRight className="h-3 w-3" /> MongoDB
          </span>
        </div>
      </div>
    </div>
  );
}

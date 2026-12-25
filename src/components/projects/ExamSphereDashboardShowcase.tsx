"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Camera,
  CheckCircle2,
  Grid3X3,
  Layers,
  Mail,
  ShieldAlert,
  Users,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { cn } from "@/lib/utils";

interface ExamSphereDashboardShowcaseProps {
  project: Project;
}

type DashboardPanel =
  | "overview"
  | "scheduling"
  | "seating"
  | "workload"
  | "attendance"
  | "notifications";

type DossierTab = "architecture" | "modules" | "problem";

const panels: { id: DashboardPanel; label: string; icon: typeof CalendarCheck }[] = [
  { id: "overview", label: "Overview", icon: Layers },
  { id: "scheduling", label: "Scheduling & Clash", icon: CalendarCheck },
  { id: "seating", label: "Room Allocation", icon: Grid3X3 },
  { id: "workload", label: "Duty Cap (Max 4)", icon: Users },
  { id: "attendance", label: "Attendance & UFM", icon: ShieldAlert },
  { id: "notifications", label: "EmailJS Alerts", icon: Mail },
];

const illustrativeSeats = [
  "R101 · S01", "R101 · S02", "R101 · S03", "R101 · S04",
  "R101 · S05", "R101 · S06", "R101 · S07", "R101 · S08",
];

const illustrativeFaculty = [
  { name: "Dr. A. Sharma (Sample)", duties: 3, max: 4 },
  { name: "Prof. R. Verma (Sample)", duties: 4, max: 4 },
  { name: "Dr. K. Nair (Sample)", duties: 2, max: 4 },
];

export function ExamSphereDashboardShowcase({
  project,
}: ExamSphereDashboardShowcaseProps) {
  const { caseStudy } = project;
  const [activePanel, setActivePanel] = useState<DashboardPanel>("overview");
  const [dossierTab, setDossierTab] = useState<DossierTab>("architecture");
  const [clashTestTriggered, setClashTestTriggered] = useState(false);
  const [ufmCaseCounter, setUfmCaseCounter] = useState(1042);

  return (
    <div className="space-y-7">
      {/* Typographic Validation Record Strip */}
      {caseStudy.validationSummary && (
        <div className="grid divide-y divide-white/[0.08] border border-white/10 bg-[#090C12] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Validation Suite
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-white">
              {caseStudy.validationSummary.totalTestCases} Test Cases
            </p>
          </div>
          <div className="p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Pass Rate
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-emerald-400">
              {caseStudy.validationSummary.passRate}
            </p>
          </div>
          <div className="p-4 sm:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
              {caseStudy.validationSummary.modulesCovered} Functional Modules Validated
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {caseStudy.validationSummary.note}
            </p>
          </div>
        </div>
      )}

      {/* Operations Console Mockup */}
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#05070A] px-5 py-3">
          <span className="font-mono text-xs font-semibold text-white">
            ExamSphere Operations Workspace
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            Interactive Operations Console
          </span>
        </div>

        <div className="flex flex-wrap border-b border-white/10 bg-[#06090D] px-3">
          {panels.map((p) => {
            const Icon = p.icon;
            const active = activePanel === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePanel(p.id)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 px-3.5 py-2.5 font-mono text-[11px] font-medium transition-colors",
                  active
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-200"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5", active && "text-sky-300")} />
                <span>{p.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-300"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-6">
          <motion.div
            key={activePanel}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            {activePanel === "overview" && (
              <div className="grid divide-y divide-white/[0.08] border border-white/10 bg-[#030406] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase text-slate-500">
                    Functional Scope
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    10 Modules
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    RBAC, CSV ingestion, scheduling, seating, duty, UFM &amp; analytics
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase text-slate-500">
                    Workload Guardrail
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-sky-300">
                    Max 4 Duties
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Double-booking prevention across simultaneous exam slots
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase text-slate-500">
                    Verification Suite
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-emerald-300">
                    40 / 40 Pass
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    100% pass rate verified across all modules
                  </p>
                </div>
              </div>
            )}

            {activePanel === "scheduling" && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-semibold text-white sm:text-base">
                    Examination Timetable &amp; Clash Detection
                  </h4>
                  <button
                    type="button"
                    onClick={() => setClashTestTriggered((prev) => !prev)}
                    className="border border-white/20 px-3.5 py-1.5 font-mono text-xs text-white transition-colors hover:border-sky-300 hover:text-sky-200"
                  >
                    {clashTestTriggered ? "Reset Check" : "Simulate Student Clash"}
                  </button>
                </div>
                <div
                  className={cn(
                    "border p-3.5 font-mono text-xs",
                    clashTestTriggered
                      ? "border-rose-400/40 bg-rose-500/10 text-rose-200"
                      : "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
                  )}
                >
                  {clashTestTriggered
                    ? "BLOCKED: Overlapping student enrollment detected for identical exam window. Entry rejected."
                    : "VERIFIED CLEAR: Zero duplicate entries or student timetable clashes."}
                </div>
              </div>
            )}

            {activePanel === "seating" && (
              <div className="space-y-2.5">
                <p className="font-mono text-[10px] uppercase text-slate-400">
                  Illustrative Hall Seat Allocation Matrix
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {illustrativeSeats.map((seat) => (
                    <div
                      key={seat}
                      className="border border-white/10 bg-[#030406] p-2.5 text-center font-mono text-xs text-slate-200"
                    >
                      {seat}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activePanel === "workload" && (
              <div className="divide-y divide-white/[0.08] border border-white/10 bg-[#030406]">
                {illustrativeFaculty.map((fac) => (
                  <div
                    key={fac.name}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
                  >
                    <span className="font-medium text-white">{fac.name}</span>
                    <div className="flex items-center gap-4 font-mono">
                      <span className="text-sky-300">
                        {fac.duties} / {fac.max} Duties
                      </span>
                      <span className="text-emerald-400">
                        {fac.duties >= fac.max ? "Cap Reached" : "Available"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activePanel === "attendance" && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-semibold text-white sm:text-base">
                    Camera Attendance &amp; Unique UFM Case Records
                  </h4>
                  <button
                    type="button"
                    onClick={() => setUfmCaseCounter((c) => c + 1)}
                    className="border border-white/20 px-3.5 py-1.5 font-mono text-xs text-white transition-colors hover:border-sky-300"
                  >
                    Generate Sample Case ID
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border border-white/10 bg-[#030406] p-3.5">
                    <Camera className="h-4 w-4 text-sky-300" />
                    <p className="mt-1.5 font-display text-sm font-semibold text-white">
                      Camera-Based Attendance
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Invigilator verification mapped directly to room seating rosters.
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#030406] p-3.5">
                    <ShieldAlert className="h-4 w-4 text-sky-300" />
                    <p className="mt-1.5 font-display text-sm font-semibold text-white">
                      UFM Record Identifier
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-sky-300">
                      UFM-2026-{ufmCaseCounter}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activePanel === "notifications" && (
              <div className="border border-white/10 bg-[#030406] p-4">
                <p className="font-mono text-[10px] uppercase text-sky-300">
                  Automated Dispatch
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  EmailJS notification workflows deliver seat assignments and schedule updates to students alongside duty schedules for invigilators.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Tabbed System Dossier (Keeps scroll concise while preserving all 10 modules) */}
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex flex-wrap border-b border-white/10 bg-[#05070A] px-4 font-mono text-[11px]">
          {(
            [
              { id: "architecture", label: "01. System Architecture" },
              { id: "modules", label: "02. 10 Functional Modules" },
              { id: "problem", label: "03. Problem & Solution" },
            ] as const
          ).map((tab) => {
            const active = dossierTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDossierTab(tab.id)}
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

        {dossierTab === "architecture" && caseStudy.architectureLayers && (
          <ArchitectureDiagram
            layers={caseStudy.architectureLayers}
            accent="blue"
            title="ExamSphere Full-Stack System Architecture"
          />
        )}

        {dossierTab === "modules" && caseStudy.modules && (
          <div className="grid divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {caseStudy.modules.map((mod, idx) => (
              <div
                key={mod.id}
                className="flex items-start gap-2.5 border-b border-white/[0.08] p-4"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {String(idx + 1).padStart(2, "0")}. {mod.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                    {mod.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {dossierTab === "problem" && (
          <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-2">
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
                Technical Solution
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {caseStudy.overview}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

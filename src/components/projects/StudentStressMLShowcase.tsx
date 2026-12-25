"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, FlaskConical, SlidersHorizontal, Users } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { cn } from "@/lib/utils";

interface StudentStressMLShowcaseProps {
  project: Project;
}

type DossierTab = "architecture" | "evaluation" | "problem";

const likertFactors = [
  { id: "workload", label: "Academic Workload", defaultVal: 4 },
  { id: "deadlines", label: "Deadline Pressure", defaultVal: 4 },
  { id: "exams", label: "Examination Pressure", defaultVal: 4 },
  { id: "placement", label: "Placement & Career Pressure", defaultVal: 3 },
  { id: "sleep", label: "Sleep Difficulties", defaultVal: 3 },
  { id: "timemgmt", label: "Time-Management Difficulties", defaultVal: 3 },
  { id: "unexpected", label: "Unexpected Academic Difficulties", defaultVal: 3 },
  { id: "control", label: "Perceived Lack of Control", defaultVal: 2 },
  { id: "support", label: "Lack of Social Support", defaultVal: 2 },
  { id: "competing", label: "Competing Responsibilities", defaultVal: 3 },
] as const;

const comparedModels = [
  {
    name: "Logistic Regression",
    notes: "Multiclass baseline wrapped in scikit-learn pipeline with L2 penalty regularization and balanced class weights.",
  },
  {
    name: "Decision Tree",
    notes: "Interpretable non-linear tree splits constrained via bounded max depth to limit overfitting on 200–300 survey samples.",
  },
  {
    name: "KNN",
    notes: "Distance-based neighbor classifier tuned across neighbor counts via Stratified K-Fold grid search.",
  },
  {
    name: "SVM",
    notes: "Margin-maximizing classifier with class weighting and regularization hyperparameter tuning.",
  },
  {
    name: "Random Forest",
    notes: "Bagged tree ensemble evaluated alongside Permutation Feature Importance and Macro F1-score selection.",
  },
] as const;

export function StudentStressMLShowcase({
  project,
}: StudentStressMLShowcaseProps) {
  const { caseStudy } = project;
  const [scores, setScores] = useState<Record<string, number>>(() =>
    Object.fromEntries(likertFactors.map((f) => [f.id, f.defaultVal]))
  );
  const [activeModel, setActiveModel] = useState<string>(comparedModels[4].name);
  const [dossierTab, setDossierTab] = useState<DossierTab>("architecture");

  const stressFactorScore = useMemo(() => {
    const values = Object.values(scores);
    const sum = values.reduce((acc, v) => acc + v, 0);
    return Math.round(((sum - 10) / 40) * 100);
  }, [scores]);

  const predictedBand =
    stressFactorScore < 35 ? "Low" : stressFactorScore < 68 ? "Medium" : "High";

  const topDrivers = useMemo(() => {
    return [...likertFactors]
      .sort((a, b) => (scores[b.id] ?? 1) - (scores[a.id] ?? 1))
      .slice(0, 3);
  }, [scores]);

  const selectedModelObj =
    comparedModels.find((m) => m.name === activeModel) ?? comparedModels[0];

  return (
    <div className="space-y-7">
      {/* Interactive Streamlit ML Explorer */}
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#05070A] px-5 py-3">
          <span className="font-mono text-xs font-semibold text-white">
            Streamlit Stress Analysis &amp; 10-Factor Formula Simulation
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            10-Factor Survey Model · 200–300 Responses
          </span>
        </div>

        <div className="grid divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Likert Factor Controls */}
          <div className="p-5 lg:col-span-7">
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>10 Ordinal Survey Inputs (1 = Never · 5 = Very Often)</span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {likertFactors.map((factor) => {
                const val = scores[factor.id] ?? 3;
                return (
                  <div
                    key={factor.id}
                    className="border border-white/[0.08] bg-[#030406] px-3 py-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-200">{factor.label}</span>
                      <span className="font-mono font-bold text-sky-300">
                        {val}/5
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={val}
                      aria-label={factor.label}
                      onChange={(e) =>
                        setScores((prev) => ({
                          ...prev,
                          [factor.id]: Number(e.target.value),
                        }))
                      }
                      className="mt-1.5 h-1 w-full cursor-pointer accent-sky-300"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Readout & Model Comparison */}
          <div className="flex flex-col justify-between divide-y divide-white/[0.08] bg-[#05070A] lg:col-span-5">
            <div className="p-5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                <span className="text-slate-400">Normalized Stress Index</span>
                <span className="text-sky-300">{predictedBand} Class</span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-tagline text-3xl font-bold text-white">
                  {stressFactorScore}
                </span>
                <span className="font-mono text-sm text-slate-400">/ 100</span>
              </div>

              <div className="mt-2.5 h-1.5 w-full bg-white/10">
                <motion.div
                  animate={{ width: `${stressFactorScore}%` }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className="h-full bg-sky-300"
                />
              </div>

              <div className="mt-4 border-t border-white/[0.08] pt-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Highest Active Factors
                </p>
                <div className="mt-1.5 space-y-1 font-mono text-xs text-slate-300">
                  {topDrivers.map((d) => (
                    <div key={d.id} className="flex justify-between">
                      <span>{d.label}</span>
                      <span className="text-sky-300">{scores[d.id]}/5</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                5 Supervised Classifiers
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {comparedModels.map((m) => (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => setActiveModel(m.name)}
                    className={cn(
                      "border px-2.5 py-1 font-mono text-[11px] transition-colors",
                      activeModel === m.name
                        ? "border-sky-300 bg-sky-400/15 text-white"
                        : "border-white/10 text-slate-400 hover:text-white"
                    )}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                {selectedModelObj.notes}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Research Dossier */}
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex flex-wrap border-b border-white/10 bg-[#05070A] px-4 font-mono text-[11px]">
          {(
            [
              { id: "architecture", label: "01. ML Pipeline Architecture" },
              { id: "evaluation", label: "02. Evaluation & Group 7" },
              { id: "problem", label: "03. Problem & Approach" },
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
            accent="violet"
            title="Supervised Classification & Streamlit Pipeline"
          />
        )}

        {dossierTab === "evaluation" && (
          <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-12">
            {caseStudy.evaluationMethodology && (
              <div className="space-y-3 md:col-span-8">
                <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Evaluation Methodology</span>
                </p>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {caseStudy.evaluationMethodology.summary}
                </p>
                <ul className="space-y-2 pt-1">
                  {caseStudy.evaluationMethodology.metrics.map((metric) => (
                    <li key={metric} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {caseStudy.teamMembers && (
              <div className="border border-white/10 bg-[#030406] p-4 md:col-span-4">
                <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <Users className="h-3.5 w-3.5 text-sky-300" />
                  <span>Team Members · Group 7</span>
                </p>
                <div className="mt-3 divide-y divide-white/[0.08]">
                  {caseStudy.teamMembers.map((member) => (
                    <p key={member} className="py-1.5 text-xs font-medium text-white">
                      {member}
                    </p>
                  ))}
                </div>
              </div>
            )}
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
                Proposed ML Approach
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

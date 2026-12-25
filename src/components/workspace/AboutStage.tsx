"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Compass, GraduationCap, MapPin } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { educationList } from "@/data/experience";
import { exploringTopics } from "@/data/exploring";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { cn } from "@/lib/utils";

export function AboutStage() {
  const [selectedTopicId, setSelectedTopicId] = useState(
    exploringTopics[0]?.id ?? ""
  );
  const activeTopic =
    exploringTopics.find((t) => t.id === selectedTopicId) ?? exploringTopics[0];

  return (
    <div className="space-y-12 py-8 sm:py-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-8">
          <SectionHeading
            eyebrow="About Me"
            title="Beyond the Code."
            description="Computer Science undergraduate focused on dependable software engineering, applied Generative AI pipelines, and clean system architecture."
          />

          <div className="space-y-4 text-base leading-relaxed text-slate-600">
            {personalInfo.aboutSummary.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {personalInfo.roles.map((role) => (
              <span
                key={role}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="card-official rounded-3xl p-4">
            <ProfileAvatar size="portrait" className="h-[320px]" />
            <div className="mt-4 space-y-1 px-1">
              <p className="font-display text-base font-bold text-slate-900">
                {personalInfo.name}
              </p>
              <p className="text-xs text-slate-500">
                {personalInfo.contact.location}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Education */}
      <div className="space-y-4">
        <h3 className="font-display text-xl font-bold text-slate-900">
          Academic Background
        </h3>
        {educationList.map((edu) => (
          <div
            key={edu.id}
            className="card-official rounded-3xl p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                  <GraduationCap className="h-4 w-4" />
                  <span>Undergraduate Degree</span>
                </div>
                <h4 className="font-display text-2xl font-bold text-slate-900">
                  {edu.institution}
                </h4>
                <p className="text-base font-medium text-slate-600">
                  {edu.degree}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-blue-700" />
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {edu.location}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4 self-start rounded-2xl border border-blue-200 bg-blue-50 px-6 py-4 md:self-center">
                <Award className="h-7 w-7 text-blue-700" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                    CGPA
                  </p>
                  <p className="font-display text-2xl font-extrabold text-slate-900">
                    {edu.cgpa}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-3 border-t border-slate-200/80 pt-5 sm:grid-cols-2">
              {edu.highlights.map((h) => (
                <p
                  key={h}
                  className="rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-sm text-slate-600"
                >
                  {h}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* What I'm Exploring — Interactive Selector */}
      <div className="card-official rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-blue-700" />
            <h3 className="font-display text-xl font-bold text-slate-900">
              What I&apos;m Exploring
            </h3>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            Continuous Learning Focus
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {exploringTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                topic.id === selectedTopicId
                  ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-white"
              )}
            >
              {topic.title}
            </button>
          ))}
        </div>

        {activeTopic && (
          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
              {activeTopic.focusArea}
            </span>
            <h4 className="mt-1 text-base font-bold text-slate-900">
              {activeTopic.title}
            </h4>
            <p className="mt-1.5 text-sm text-slate-600">
              {activeTopic.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}


"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Cpu,
  Download,
  FolderGit2,
  Github,
  Linkedin,
  MapPin,
  X,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { usePortfolioSection } from "@/components/providers/PortfolioSectionProvider";

const quickNavCards = [
  {
    id: "projects" as const,
    icon: FolderGit2,
    title: "Featured Projects",
    metric: "3 Case Studies",
    desc: "Multimodal Hinglish AI, ExamSphere (40/40 tests), SmartSpot Android.",
    accent: "text-blue-700 bg-blue-50 border-blue-100",
  },
  {
    id: "experience" as const,
    icon: Briefcase,
    title: "Industry Experience",
    metric: "IOCL SDE Intern",
    desc: "Android (Java/XML), MySQL integration & AI exploration at Gujarat Refinery.",
    accent: "text-indigo-700 bg-indigo-50 border-indigo-100",
  },
  {
    id: "skills" as const,
    icon: Cpu,
    title: "Skills & CLI",
    metric: "Full Stack + AI",
    desc: "Python, Java, React, Node.js, FastAPI, PyTorch, LangGraph, MySQL, AWS.",
    accent: "text-sky-700 bg-sky-50 border-sky-100",
  },
  {
    id: "activities" as const,
    icon: Award,
    title: "Activities & Leadership",
    metric: "ACM · SIH · Cricket",
    desc: "ROCS (ACM), BPL Cricket Captain (1st), SIH Ops, ISRO IIRS, LeetCode.",
    accent: "text-emerald-700 bg-emerald-50 border-emerald-100",
  },
];

export function OverviewStage() {
  const { setActiveSection } = usePortfolioSection();
  const [photoExpanded, setPhotoExpanded] = useState(false);

  return (
    <div className="space-y-12 py-8 sm:py-12">
      {/* Main Hero Grid */}
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-800"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{personalInfo.availability.status}</span>
            <span className="text-emerald-300">|</span>
            <span className="text-emerald-700">B.Tech CSE &apos;28</span>
          </motion.div>

          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="text-sm font-semibold text-blue-700 sm:text-base"
            >
              Hello, I&apos;m {personalInfo.name}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            >
              {personalInfo.heroHeadlineLine1}{" "}
              <span className="text-blue-700">
                {personalInfo.heroHeadlineLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 sm:text-sm"
            >
              {personalInfo.heroSubtitle}
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="max-w-xl text-base leading-relaxed text-slate-600"
          >
            {personalInfo.introduction}
          </motion.p>

          {/* Primary Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setActiveSection("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href={personalInfo.resumePath}
              download="Nischay_Mehta_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-blue-600 hover:text-blue-700"
            >
              <Download className="h-4 w-4 text-blue-700" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setActiveSection("contact")}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/80"
            >
              <span>Get in Touch</span>
            </button>
          </motion.div>

          {/* Coding & Social Profiles */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-wrap items-center gap-2.5 pt-1"
          >
            <a
              href={personalInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:border-slate-400 hover:text-slate-900"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:border-blue-300 hover:text-blue-700"
            >
              <Linkedin className="h-3.5 w-3.5 text-blue-700" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.contact.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:border-amber-400 hover:text-amber-700"
            >
              <Code2 className="h-3.5 w-3.5 text-amber-600" />
              <span>LeetCode</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column — Official Profile Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="card-official overflow-hidden rounded-3xl p-4">
            <button
              type="button"
              onClick={() => setPhotoExpanded(true)}
              className="group relative block w-full overflow-hidden rounded-2xl text-left focus-visible:outline-none"
            >
              <ProfileAvatar
                size="portrait"
                className="transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 text-white">
                <p className="font-display text-lg font-bold">
                  {personalInfo.name}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-200">
                  <MapPin className="h-3.5 w-3.5 text-blue-300" />
                  BML Munjal University · CGPA 8.48/10.0
                </p>
              </div>
            </button>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setActiveSection("experience")}
                className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/60"
              >
                <p className="text-[11px] font-medium text-slate-500">
                  Internship
                </p>
                <p className="text-xs font-bold text-slate-900">
                  IOCL SDE Intern
                </p>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection("about")}
                className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/60"
              >
                <p className="text-[11px] font-medium text-slate-500">
                  Background
                </p>
                <p className="text-xs font-bold text-slate-900">
                  About &amp; Education →
                </p>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Part-Wise Explorer Cards */}
      <div className="space-y-4 border-t border-slate-200/80 pt-8">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Select a Section to Open Dynamically
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickNavCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.18 + idx * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveSection(card.id)}
                className="card-official group flex flex-col justify-between rounded-2xl p-5 text-left transition-all hover:border-blue-300 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${card.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                      {card.metric}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-base font-bold text-slate-900 group-hover:text-blue-700">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {card.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                  <span>Open Section</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Clean Executive Profile Lightbox on Portrait Click */}
      <AnimatePresence>
        {photoExpanded && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Nischay Mehta Profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhotoExpanded(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPhotoExpanded(false)}
                aria-label="Close profile dialog"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>

              <ProfileAvatar size="portrait" className="h-[340px]" />

              <div className="mt-5 space-y-2">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {personalInfo.name}
                </h3>
                <p className="text-sm text-slate-600">
                  {personalInfo.introduction}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoExpanded(false);
                      setActiveSection("about");
                    }}
                    className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Read Full About
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoExpanded(false);
                      setActiveSection("projects");
                    }}
                    className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300"
                  >
                    View Projects
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


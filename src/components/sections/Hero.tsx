"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Phone,
  Sparkles,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import { useSectionDeck } from "@/components/providers/SectionDeckProvider";
import { MagneticButton } from "@/components/interactive/MagneticButton";
import { TiltCard } from "@/components/interactive/TiltCard";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

export function Hero() {
  const { goToFrame } = useSectionDeck();

  const scrollToTarget = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    goToFrame(targetId);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-8rem)] flex-col justify-center overflow-hidden py-6 sm:py-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Profile Visual Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard maxTilt={5}>
              <div className="relative rounded-3xl border border-sky-300/25 bg-[#090C12]/80 p-3 shadow-[0_25px_75px_rgba(0,0,0,0.88)] backdrop-blur-xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-tr from-sky-400/25 via-transparent to-cyan-300/25 opacity-60"
                />
                <div className="relative overflow-hidden rounded-2xl">
                  <ProfileAvatar
                    size="portrait"
                    className="h-[360px] rounded-2xl border-0 sm:h-[420px]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030406] via-[#030406]/65 to-transparent p-5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-sky-300">
                      Computer Science Undergraduate
                    </p>
                    <p className="mt-1 font-tagline text-xl font-extrabold uppercase tracking-tight text-white">
                      {personalInfo.name}
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right: Editorial Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-sky-300/25 bg-[#090C12]/85 px-4 py-1.5 text-xs font-medium text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{personalInfo.availability.status}</span>
              <span className="text-white/20">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-300">
                <Sparkles className="h-3 w-3 text-cyan-300" />
                Computer Science Undergraduate
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-sky-300">
                NISCHAY MEHTA
              </p>
              <h1 className="font-tagline text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Building{" "}
                <span className="text-gradient-blue">Intelligent</span>{" "}
                Systems.
                <br />
                Creating{" "}
                <span className="text-gradient-blue">Digital</span>{" "}
                Experiences.
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {personalInfo.introduction}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton>
                <a
                  href="#projects"
                  onClick={(e) => scrollToTarget(e, "projects")}
                  data-cursor="PROJECTS"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-cyan-200 px-6 py-3 text-sm font-bold text-[#030406] shadow-[0_10px_28px_rgba(56,189,248,0.35)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_34px_rgba(125,211,252,0.48)]"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={personalInfo.resumePath}
                  download="Nischay_Mehta_Resume.pdf"
                  data-cursor="PDF"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#090C12] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-sky-300"
                >
                  <Download className="h-4 w-4 text-sky-300" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={personalInfo.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12]/90 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/35 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12]/90 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-300/50 hover:text-sky-200"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-300" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12]/90 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <Code2 className="h-3.5 w-3.5 text-cyan-300" />
                <span>LeetCode</span>
              </a>
              <a
                href={`tel:${personalInfo.contact.phone.replace(/-/g, "")}`}
                data-cursor="CALL"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12]/90 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span>{personalInfo.contact.phone}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 flex justify-center"
        >
          <a
            href="#about"
            onClick={(e) => scrollToTarget(e, "about")}
            className="inline-flex flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 transition-colors hover:text-sky-300"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-sky-400" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

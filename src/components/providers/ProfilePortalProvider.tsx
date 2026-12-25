"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { MagneticButton } from "@/components/interactive/MagneticButton";
import {
  ParticleGlobeCanvas,
  type GlobePhase,
} from "@/components/cinematic/ParticleGlobeCanvas";

export type ExperienceStage = "boot" | "entry" | "globe" | "intro" | "portfolio";

interface ProfilePortalContextValue {
  stage: ExperienceStage;
  isOpen: boolean;
  openPortfolio: () => void;
  reopenPortal: () => void;
}

const ProfilePortalContext = createContext<ProfilePortalContextValue>({
  stage: "portfolio",
  isOpen: true,
  openPortfolio: () => {},
  reopenPortal: () => {},
});

export function useProfilePortal() {
  return useContext(ProfilePortalContext);
}

const SESSION_KEY = "nm_cinematic_entered_v3";
const stage2Labels = [
  "Code to Systems",
  "Software Development",
  "System Design",
  "AI/ML",
  "Scalable Architecture",
];

function PixelCharacterReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const chars = Array.from(text);
  return (
    <span aria-label={text} className={className}>
      {chars.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.34,
            delay: 0.14 + idx * 0.03,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export function ProfilePortalProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<ExperienceStage>("boot");
  const [globePhase, setGlobePhase] = useState<GlobePhase>("entry");
  const [isWorldExpanding, setIsWorldExpanding] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    setMounted(true);
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (pathname !== "/" || prefersReducedMotion) {
      setStage("portfolio");
      return;
    }

    const entered = sessionStorage.getItem(SESSION_KEY);
    if (entered === "1") {
      setStage("portfolio");
      return;
    }

    const bootTimer = window.setTimeout(() => {
      setGlobePhase("entry");
      setStage("entry");
    }, 240);

    return () => window.clearTimeout(bootTimer);
  }, [mounted, pathname, prefersReducedMotion]);

  const startExperienceSequence = () => {
    clearTimers();
    if (prefersReducedMotion) {
      setStage("intro");
      return;
    }

    // 1. Large torrent of pixels pours inward from all 4 screen corners into center cluster
    setGlobePhase("corner_swarm");
    setStage("globe");

    // 2. Clustered pixel core spins fast and expands outward into spherical globe
    const toClusterSpin = window.setTimeout(() => {
      setGlobePhase("cluster_spin");
    }, 1350);

    // 3. Full luminous 3D Digital Globe spins with longitude/latitude & arcs
    const toGlobeSpin = window.setTimeout(() => {
      setGlobePhase("globe_spin");
    }, 2550);

    // 4. Globe breaks into directed left/right streams to assemble Profile Photo + Name + Description
    const toMorph = window.setTimeout(() => {
      setGlobePhase("morph_to_intro");
    }, 4550);

    // 5. Stage 2 Identity mounts smoothly
    const toIntro = window.setTimeout(() => {
      setStage("intro");
    }, 5200);

    timersRef.current = [toClusterSpin, toGlobeSpin, toMorph, toIntro];
  };

  const skipSequenceToIntro = () => {
    clearTimers();
    setStage("intro");
  };

  const openPortfolio = () => {
    clearTimers();
    if (prefersReducedMotion) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem(SESSION_KEY, "1");
      }
      setStage("portfolio");
      return;
    }

    setIsWorldExpanding(true);
    const t = window.setTimeout(() => {
      if (typeof window !== "undefined") {
        sessionStorage.setItem(SESSION_KEY, "1");
      }
      setStage("portfolio");
      setIsWorldExpanding(false);
    }, 650);
    timersRef.current = [t];
  };

  const reopenPortal = () => {
    clearTimers();
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(SESSION_KEY);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setIsWorldExpanding(false);
    setGlobePhase("entry");
    setStage("entry");
  };

  const isOpen = stage === "portfolio";

  return (
    <ProfilePortalContext.Provider
      value={{ stage, isOpen, openPortfolio, reopenPortal }}
    >
      <div
        aria-hidden={!isOpen}
        className={
          isOpen
            ? "opacity-100 transition-opacity duration-700"
            : "pointer-events-none fixed inset-0 h-screen overflow-hidden opacity-0"
        }
      >
        {children}
      </div>

      <AnimatePresence>
        {mounted && !isOpen && (
          <motion.div
            key="cinematic-gateway"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={
              stage === "intro"
                ? "fixed inset-0 z-[85] overflow-hidden bg-transparent transition-colors duration-700"
                : "fixed inset-0 z-[85] overflow-hidden bg-black transition-colors duration-700"
            }
          >
            {/* Particle canvas runs strictly during entry, corner clustering, and spinning globe */}
            {(stage === "entry" || stage === "globe") && (
              <ParticleGlobeCanvas phase={globePhase} />
            )}

            {stage === "boot" && (
              <div className="relative z-10 flex h-full w-full items-center justify-center">
                <div className="h-2.5 w-2.5 animate-ping rounded-full bg-sky-300" />
              </div>
            )}

            <AnimatePresence mode="wait">
              {stage === "entry" && (
                <motion.div
                  key="stage-1-entry"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.84, filter: "blur(10px)" }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
                >
                  <MagneticButton strength={0.28}>
                    <button
                      type="button"
                      onClick={startExperienceSequence}
                      data-cursor="ENTER"
                      className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-sky-300/45 bg-[#090C12]/85 px-9 py-4 font-mono text-xs font-bold uppercase tracking-[0.26em] text-white shadow-[0_0_50px_rgba(56,189,248,0.28)] backdrop-blur-xl transition-all duration-300 hover:border-sky-200 hover:shadow-[0_0_75px_rgba(125,211,252,0.48)] sm:px-11 sm:py-5 sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-sky-300/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      />
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_12px_#7DD3FC]"
                      />
                      <span className="relative z-10">ENTER EXPERIENCE</span>
                      <ArrowRight className="relative z-10 h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </button>
                  </MagneticButton>
                </motion.div>
              )}

              {stage === "globe" && (
                <motion.div
                  key="stage-globe-hud"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none relative z-10 flex h-full w-full items-end justify-end p-6 sm:p-10"
                >
                  <button
                    type="button"
                    onClick={skipSequenceToIntro}
                    className="pointer-events-auto font-mono text-[11px] text-slate-500 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    Skip
                  </button>
                </motion.div>
              )}

              {stage === "intro" && (
                <motion.div
                  key="stage-2-intro"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="relative z-10 flex h-full w-full items-center justify-center overflow-y-auto px-5 py-10 sm:px-8 lg:px-12"
                >
                  <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    {/* Left Side: Profile Photo Reveal */}
                    <div className="flex justify-center lg:col-span-5">
                      <motion.div
                        initial={{
                          opacity: 0,
                          clipPath: "inset(16% 16% 16% 16% round 28px)",
                          scale: 0.92,
                        }}
                        animate={{
                          opacity: 1,
                          clipPath: "inset(0% 0% 0% 0% round 28px)",
                          scale: 1,
                        }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-[340px] sm:max-w-[380px]"
                      >
                        <div
                          aria-hidden="true"
                          className="absolute -inset-3 rounded-[34px] bg-gradient-to-tr from-sky-500/30 via-cyan-400/20 to-sky-200/35 blur-2xl"
                        />
                        <div className="relative overflow-hidden rounded-[28px] border border-sky-300/35 bg-[#090C12] p-2.5 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
                          <ProfileAvatar
                            size="portrait"
                            className="h-[340px] rounded-[20px] border-0 sm:h-[420px]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-2.5 rounded-[20px] ring-1 ring-inset ring-white/15"
                          />
                        </div>
                      </motion.div>
                    </div>

                    {/* Right Side: Name, Subheading, Intro & Explore CTA */}
                    <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.08 }}
                        className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                        <span>COMPUTER SCIENCE UNDERGRADUATE</span>
                      </motion.div>

                      <div>
                        <h1 className="font-tagline text-3xl font-extrabold uppercase tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
                          <PixelCharacterReveal text="NISCHAY MEHTA" />
                        </h1>

                        <motion.h2
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.55, delay: 0.45 }}
                          className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-gradient-blue sm:text-3xl"
                        >
                          {personalInfo.heroHeadlineLine1}{" "}
                          {personalInfo.heroHeadlineLine2}
                        </motion.h2>
                      </div>

                      <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.58 }}
                        className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0"
                      >
                        I&apos;m a Computer Science undergraduate passionate about
                        building intelligent applications, exploring Generative AI,
                        developing full-stack systems and creating technology-driven
                        solutions.
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="flex flex-wrap justify-center gap-2 lg:justify-start"
                      >
                        {stage2Labels.map((label) => (
                          <span
                            key={label}
                            className="rounded-full border border-white/15 bg-[#090C12]/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-200"
                          >
                            {label}
                          </span>
                        ))}
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.82 }}
                        className="pt-2"
                      >
                        <MagneticButton strength={0.22}>
                          <button
                            type="button"
                            onClick={openPortfolio}
                            data-cursor="EXPLORE"
                            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-sky-500 via-sky-400 to-cyan-300 px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#030406] shadow-[0_14px_40px_rgba(56,189,248,0.42)] transition-all hover:scale-[1.03] hover:shadow-[0_18px_50px_rgba(125,211,252,0.55)] sm:text-sm"
                          >
                            <span>EXPLORE MY WORLD</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                          </button>
                        </MagneticButton>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {isWorldExpanding && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0.85 }}
                  animate={{ scale: 3.6, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none fixed left-1/2 top-1/2 z-50 h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#030406] via-sky-950/90 to-cyan-950/90 blur-xl"
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </ProfilePortalContext.Provider>
  );
}

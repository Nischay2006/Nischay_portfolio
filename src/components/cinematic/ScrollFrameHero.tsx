"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import { MagneticButton } from "@/components/interactive/MagneticButton";
import { TiltCard } from "@/components/interactive/TiltCard";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

const TOTAL_FRAMES = 240;

const actCallouts = [
  {
    act: "FRAME 065",
    title: "Generative & Multimodal AI",
    subtitle: "12-component Hinglish dubbing pipeline · Whisper, Gemini 2.5 Flash, IndicF5 & MuseTalk",
  },
  {
    act: "FRAME 125",
    title: "Full-Stack Web Systems",
    subtitle: "ExamSphere 10-module platform (40/40 tests) & NMISSION MERN e-commerce",
  },
  {
    act: "FRAME 185",
    title: "Android, MySQL & Applied ML",
    subtitle: "IOCL SDE Internship, SmartSpot mobile booking & Student Stress ML classifier",
  },
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function ScrollFrameHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [frameNumber, setFrameNumber] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
  });

  // Hero Act 1 (Frames 0-72): visible immediately at scroll=0, then tilts & recedes into Act 2 frames
  const heroOpacity = useTransform(smoothProgress, [0, 0.24, 0.34], [1, 1, 0]);
  const heroScale = useTransform(smoothProgress, [0, 0.34], [1, 0.86]);
  const heroY = useTransform(smoothProgress, [0, 0.34], [0, -70]);
  const heroPointerEvents = useTransform(smoothProgress, (p): "auto" | "none" =>
    p < 0.3 ? "auto" : "none"
  );

  // Act 2 Callout Cards (Frames 60-205): scroll-scrubbed sequential telemetry frames
  const callout1Opacity = useTransform(smoothProgress, [0.22, 0.32, 0.48, 0.56], [0, 1, 1, 0]);
  const callout1Y = useTransform(smoothProgress, [0.22, 0.34, 0.56], [55, 0, -45]);

  const callout2Opacity = useTransform(smoothProgress, [0.46, 0.56, 0.72, 0.8], [0, 1, 1, 0]);
  const callout2Y = useTransform(smoothProgress, [0.46, 0.58, 0.8], [55, 0, -45]);

  const callout3Opacity = useTransform(smoothProgress, [0.7, 0.8, 0.94, 1], [0, 1, 1, 0]);
  const callout3Y = useTransform(smoothProgress, [0.7, 0.82, 1], [55, 0, -35]);

  // Kinetic Horizontal Track scrubbed by vertical scroll
  const trackLeftX = useTransform(smoothProgress, [0.2, 1], ["10%", "-38%"]);
  const trackRightX = useTransform(smoothProgress, [0.2, 1], ["-28%", "16%"]);

  // High-FPS Frame-by-Frame Canvas Synthesizer driven directly by smoothProgress
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let currentP = smoothProgress.get();
    let targetP = currentP;
    let lastReportedFrame = -1;

    // Precompute deterministic 3D lattice nodes for frame morphing
    const nodeCount = 260;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);

      // Torus / gyroscope ring params
      const majorAngle = (i / nodeCount) * Math.PI * 2 * 5;
      const minorAngle = (i / nodeCount) * Math.PI * 2 * 17;

      // Grid tunnel params
      const col = (i % 16) / 15 - 0.5;
      const row = Math.floor(i / 16) / 16 - 0.5;

      return {
        sx: Math.sin(phi) * Math.cos(theta),
        sy: Math.cos(phi),
        sz: Math.sin(phi) * Math.sin(theta),
        majorAngle,
        minorAngle,
        gx: col * 2.2,
        gy: row * 1.8,
        gz: ((i * 37) % 100) / 100,
        hue: i % 3 === 0 ? "#38BDF8" : i % 3 === 1 ? "#3B82F6" : "#818CF8",
        size: i % 11 === 0 ? 3.2 : 1.9,
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const unsubscribe = smoothProgress.on("change", (latest) => {
      targetP = latest;
    });

    const rotate3D = (x: number, y: number, z: number, ry: number, rx: number) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    };

    const drawScene = () => {
      currentP += (targetP - currentP) * 0.22;
      const p = clamp01(currentP);
      const frame = Math.min(TOTAL_FRAMES, Math.round(p * TOTAL_FRAMES));
      if (frame !== lastReportedFrame) {
        lastReportedFrame = frame;
        setFrameNumber(frame);
      }

      ctx.clearRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      const baseR = Math.min(270, Math.max(130, minDim * 0.31));
      const focal = baseR * 3.4;

      // Ambient scroll-driven energy glow centered & shifting with scroll frames
      const glowRadius = baseR * (1.5 + Math.sin(p * Math.PI) * 0.9);
      const glow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        baseR * 0.08,
        width / 2,
        height / 2,
        glowRadius
      );
      glow.addColorStop(0, `rgba(56, 189, 248, ${(0.08 + p * 0.16).toFixed(3)})`);
      glow.addColorStop(0.5, `rgba(99, 102, 241, ${(0.05 + Math.sin(p * Math.PI) * 0.12).toFixed(3)})`);
      glow.addColorStop(1, "rgba(6, 9, 19, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Perspective depth horizon grid accelerating through scroll frames (Act I -> Act III)
      const gridAlpha = Math.max(0.04, 0.22 * Math.sin(p * Math.PI));
      ctx.strokeStyle = `rgba(59, 130, 246, ${gridAlpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      const ringCount = 9;
      for (let r = 0; r < ringCount; r++) {
        // Rings zoom continuously toward camera as scroll progress advances
        const rawZ = ((r / ringCount + p * 2.4) % 1);
        const radius = lerp(24, Math.max(width, height) * 0.85, rawZ * rawZ);
        ctx.globalAlpha = Math.sin(rawZ * Math.PI) * 0.35;
        ctx.beginPath();
        ctx.ellipse(
          width / 2,
          height / 2,
          radius,
          radius * 0.62,
          p * 0.6 + r * 0.08,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Scroll-driven 3D Gyroscope Rings (strongest across middle frames 0.22..0.92)
      const gyroAlpha = clamp01(Math.sin(p * Math.PI) * 1.15);
      if (gyroAlpha > 0.03) {
        const ringSegments = 64;
        const rotY = p * Math.PI * 3.4;
        const rotX = 0.35 + p * 1.4;

        for (let ringIdx = 0; ringIdx < 3; ringIdx++) {
          const rScale = 0.82 + ringIdx * 0.22;
          const tilt = ringIdx * 0.65;
          ctx.strokeStyle =
            ringIdx === 1
              ? `rgba(129, 140, 248, ${(gyroAlpha * 0.48).toFixed(3)})`
              : `rgba(56, 189, 248, ${(gyroAlpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = ringIdx === 0 ? 1.5 : 1.1;
          ctx.beginPath();
          for (let s = 0; s <= ringSegments; s++) {
            const a = (s / ringSegments) * Math.PI * 2;
            const pt = rotate3D(
              Math.cos(a) * baseR * rScale,
              Math.sin(a) * baseR * rScale * 0.42,
              Math.sin(a) * baseR * rScale,
              rotY + tilt,
              rotX + tilt * 0.5
            );
            const scale = focal / Math.max(40, focal + pt.z);
            const sx = width / 2 + pt.x * scale;
            const sy = height / 2 + pt.y * scale;
            if (s === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }
      }

      // Morph 260 3D nodes across 3 scroll geometries:
      // Stage A (0..0.38): Tunnel Lattice -> Stage B (0.38..0.72): Orbiting Neural Torus -> Stage C (0.72..1): Expanding Sphere Burst
      const rotY = p * Math.PI * 3.2;
      const rotX = 0.28 + Math.sin(p * Math.PI * 2) * 0.35;

      const stageAB = clamp01((p - 0.12) / 0.36);
      const stageBC = clamp01((p - 0.56) / 0.36);

      const rendered = nodes.map((n, idx) => {
        // Geometry A: Spatial Lattice / Tunnel
        const ax = n.gx * baseR * 1.4;
        const ay = n.gy * baseR * 1.1;
        const az = ((n.gz + p * 1.8) % 1 - 0.5) * baseR * 2.2;

        // Geometry B: Torus Gyroscope
        const R = baseR * 0.92;
        const rTube = baseR * 0.34;
        const angleM = n.majorAngle + p * Math.PI * 2;
        const bx = (R + rTube * Math.cos(n.minorAngle)) * Math.cos(angleM);
        const by = rTube * Math.sin(n.minorAngle);
        const bz = (R + rTube * Math.cos(n.minorAngle)) * Math.sin(angleM);

        // Geometry C: Expanded Fibonacci Constellation
        const expandR = baseR * (1.05 + stageBC * 0.75);
        const cx = n.sx * expandR;
        const cy = n.sy * expandR;
        const cz = n.sz * expandR;

        const mx = lerp(lerp(ax, bx, stageAB), cx, stageBC);
        const my = lerp(lerp(ay, by, stageAB), cy, stageBC);
        const mz = lerp(lerp(az, bz, stageAB), cz, stageBC);

        const pt = rotate3D(mx, my, mz, rotY, rotX);
        const sc = focal / Math.max(40, focal + pt.z);

        return {
          idx,
          x: width / 2 + pt.x * sc,
          y: height / 2 + pt.y * sc,
          z: pt.z,
          scale: sc,
          size: n.size * sc,
          hue: n.hue,
        };
      });

      // Connect nearby nodes cleanly during mid-scroll frame acts
      const connectStrength = Math.sin(p * Math.PI) * 0.25;
      if (connectStrength > 0.02) {
        ctx.lineWidth = 0.8;
        for (let i = 0; i < rendered.length; i += 2) {
          const a = rendered[i];
          const b = rendered[(i + 5) % rendered.length];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 140) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(connectStrength * (1 - dist / 140)).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      rendered.sort((a, b) => a.z - b.z);
      for (const pt of rendered) {
        const depthAlpha = clamp01((pt.z + baseR * 1.4) / (baseR * 2.4));
        ctx.globalAlpha = 0.25 + depthAlpha * 0.72;
        ctx.fillStyle = pt.hue;
        const s = Math.max(1.3, pt.size);
        ctx.fillRect(pt.x - s / 2, pt.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(drawScene);
    };

    rafId = requestAnimationFrame(drawScene);

    return () => {
      cancelAnimationFrame(rafId);
      unsubscribe();
      window.removeEventListener("resize", resize);
    };
  }, [prefersReducedMotion, smoothProgress]);

  const scrollToNextAct = () => {
    const el = containerRef.current;
    if (!el) return;
    window.scrollTo({
      top: el.offsetTop + window.innerHeight * 0.9,
      behavior: "smooth",
    });
  };

  if (prefersReducedMotion) {
    return (
      <section
        id="home"
        className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28"
      >
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-sky-400/25 bg-[#0C1222]/85 p-3">
                <ProfileAvatar size="portrait" className="h-[360px] rounded-2xl border-0 sm:h-[420px]" />
              </div>
            </div>
            <div className="space-y-6 lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-sky-400">
                NISCHAY MEHTA · COMPUTER SCIENCE UNDERGRADUATE
              </p>
              <h1 className="font-tagline text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                Building <span className="text-gradient-blue">Intelligent</span> Systems. Creating{" "}
                <span className="text-gradient-blue">Digital</span> Experiences.
              </h1>
              <p className="text-base leading-relaxed text-slate-300">
                {personalInfo.introduction}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[265vh]"
      aria-label="Interactive scroll-driven portfolio introduction"
    >
      {/* Sticky Full-Screen Frame-by-Frame Stage */}
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Scroll-Scrubbed 3D Particle/Gyroscope Frame Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        {/* Kinetic Dual-Track Background Typography Scrubbed by Vertical Scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none space-y-4 overflow-hidden opacity-[0.06]"
        >
          <motion.p
            style={{ x: trackLeftX }}
            className="whitespace-nowrap font-tagline text-6xl font-extrabold uppercase tracking-tighter text-sky-300 sm:text-8xl"
          >
            GENERATIVE AI · FULL-STACK SYSTEMS · ANDROID ENGINEERING · SYSTEM DESIGN
          </motion.p>
          <motion.p
            style={{ x: trackRightX }}
            className="whitespace-nowrap font-tagline text-6xl font-extrabold uppercase tracking-tighter text-indigo-300 sm:text-8xl"
          >
            MULTIMODAL PIPELINES · REACT &amp; NODE.JS · PYTORCH · SCIKIT-LEARN
          </motion.p>
        </div>

        {/* Live Frame Counter HUD (Top-Right under Navbar) */}
        <div className="pointer-events-none absolute right-5 top-20 z-20 hidden items-center gap-2.5 rounded-full border border-sky-400/25 bg-[#060913]/80 px-3.5 py-1.5 font-mono text-[10px] font-semibold text-sky-300 backdrop-blur-md sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          <span>
            FRAME {String(frameNumber).padStart(3, "0")} / {TOTAL_FRAMES}
          </span>
        </div>

        {/* ACT I (Frame 000 -> 072): Immediately Interactive Hero Identity */}
        <motion.div
          style={{
            opacity: heroOpacity,
            scale: heroScale,
            y: heroY,
            pointerEvents: heroPointerEvents,
          }}
          className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6 lg:px-8"
        >
          <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-12">
            {/* Left: Profile Portrait */}
            <div className="lg:col-span-5">
              <TiltCard maxTilt={5}>
                <div className="relative rounded-3xl border border-sky-400/30 bg-[#0C1222]/85 p-2.5 shadow-[0_25px_75px_rgba(2,6,23,0.9)] backdrop-blur-xl sm:p-3">
                  <div className="relative overflow-hidden rounded-2xl">
                    <ProfileAvatar
                      size="portrait"
                      className="h-[190px] rounded-2xl border-0 sm:h-[320px] lg:h-[400px]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060913] via-[#060913]/70 to-transparent p-3.5 sm:p-5">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-sky-400 sm:text-[10px]">
                        Computer Science Undergraduate
                      </p>
                      <p className="mt-0.5 font-tagline text-base font-extrabold uppercase tracking-tight text-white sm:mt-1 sm:text-xl">
                        {personalInfo.name}
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Right: Headline, Intro & Actions */}
            <div className="space-y-3.5 sm:space-y-5 lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-400/25 bg-[#0C1222]/85 px-3 py-1 text-[11px] font-medium text-slate-200 sm:gap-2.5 sm:px-4 sm:py-1.5 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{personalInfo.availability.status}</span>
                <span className="text-white/20">·</span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-sky-400 sm:text-[11px]">
                  <Sparkles className="h-3 w-3 text-indigo-400" />
                  B.Tech CSE &apos;28
                </span>
              </div>

              <div className="space-y-1.5 sm:space-y-2.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-sky-400 sm:text-xs">
                  NISCHAY MEHTA
                </p>
                <h1 className="font-tagline text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.35rem] lg:leading-[1.08]">
                  Building{" "}
                  <span className="text-gradient-blue">Intelligent</span>{" "}
                  Systems.
                  <br />
                  Creating{" "}
                  <span className="text-gradient-blue">Digital</span>{" "}
                  Experiences.
                </h1>
              </div>

              <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-base lg:text-lg">
                {personalInfo.introduction}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5 sm:gap-3 sm:pt-1">
                <MagneticButton>
                  <a
                    href="#projects"
                    data-cursor="PROJECTS"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 px-4 py-2.5 text-xs font-bold text-white shadow-[0_10px_28px_rgba(59,130,246,0.35)] transition-all hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-sm"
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
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0C1222] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-sky-400 sm:px-6 sm:py-3 sm:text-sm"
                  >
                    <Download className="h-4 w-4 text-sky-400" />
                    <span>Download Resume</span>
                  </a>
                </MagneticButton>

                <button
                  type="button"
                  onClick={scrollToNextAct}
                  className="hidden items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-3 font-mono text-xs font-semibold text-indigo-200 transition-colors hover:border-sky-400 hover:text-white sm:inline-flex"
                >
                  <span>Scrub Frames</span>
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce text-sky-400" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={personalInfo.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0C1222]/90 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/35 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0C1222]/90 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/50 hover:text-blue-300"
                >
                  <Linkedin className="h-3.5 w-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0C1222]/90 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                >
                  <Code2 className="h-3.5 w-3.5 text-sky-400" />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ACT II-IV (Frames 060 -> 240): Scroll-Scrubbed Chapter Cards */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-5">
          {[
            { data: actCallouts[0], opacity: callout1Opacity, y: callout1Y },
            { data: actCallouts[1], opacity: callout2Opacity, y: callout2Y },
            { data: actCallouts[2], opacity: callout3Opacity, y: callout3Y },
          ].map((item) => (
            <motion.div
              key={item.data.act}
              style={{ opacity: item.opacity, y: item.y }}
              className="glass-blue absolute mx-auto max-w-2xl rounded-3xl border border-sky-400/35 px-7 py-6 text-center backdrop-blur-2xl sm:px-10 sm:py-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-sky-300">
                {item.data.act}
              </span>
              <h2 className="mt-3 font-tagline text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {item.data.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {item.data.subtitle}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Scroll Cue */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#060913]/75 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 backdrop-blur-md">
            <ArrowDown className="h-3 w-3 text-sky-400" />
            <span>Scroll to Morph Frames</span>
          </div>
        </div>
      </div>
    </section>
  );
}

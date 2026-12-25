"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionFrameProps {
  id: string;
  frameNumber: string;
  frameLabel: string;
  index: number;
  isFirst?: boolean;
  isLast?: boolean;
  children: ReactNode;
}

export function SectionFrame({
  id,
  frameNumber,
  frameLabel,
  index,
  isFirst = false,
  isLast = false,
  children,
}: SectionFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [stickyTop, setStickyTop] = useState<number>(0);
  const [isDesktop, setIsDesktop] = useState(false);

  // Compute smart sticky top offset so even tall sections (Projects, Skills) never clip
  useEffect(() => {
    const updateMetrics = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (!desktop || !cardRef.current) {
        setStickyTop(0);
        return;
      }

      const vh = window.innerHeight;
      const cardH = cardRef.current.offsetHeight;
      const topGap = isFirst ? 0 : 18;

      if (cardH <= vh - topGap) {
        setStickyTop(topGap);
      } else {
        // Let tall frames scroll cleanly through every card before pinning at bottom to recede
        setStickyTop(vh - cardH - 16);
      }
    };

    updateMetrics();
    const observer = new ResizeObserver(updateMetrics);
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    window.addEventListener("resize", updateMetrics);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, [isFirst]);

  // Entrance sweep as this frame approaches the viewport
  const { scrollYProgress: enterProgress } = useScroll({
    target: outerRef,
    offset: ["start end", "start 15%"],
  });

  // Exit recede as the next frame rises over this frame
  const { scrollYProgress: exitProgress } = useScroll({
    target: outerRef,
    offset: ["end end", "end start"],
  });

  const enterY = useTransform(enterProgress, [0, 1], isFirst ? [0, 0] : [56, 0]);
  const enterScale = useTransform(enterProgress, [0, 1], isFirst ? [1, 1] : [0.965, 1]);
  const enterOpacity = useTransform(enterProgress, [0, 0.35, 1], isFirst ? [1, 1, 1] : [0.45, 0.9, 1]);

  const exitScale = useTransform(exitProgress, [0, 1], isLast ? [1, 1] : [1, 0.9]);
  const exitOpacity = useTransform(exitProgress, [0, 0.78, 1], isLast ? [1, 1, 1] : [1, 0.28, 0.1]);
  const exitY = useTransform(exitProgress, [0, 1], isLast ? [0, 0] : [0, -26]);

  if (prefersReducedMotion) {
    return (
      <div id={`frame-${id}`} className="relative">
        {children}
      </div>
    );
  }

  return (
    <div
      ref={outerRef}
      id={`frame-${id}`}
      style={{ zIndex: 10 + index }}
      className={cn(
        "relative",
        !isFirst && "mt-4 sm:mt-6 md:-mt-2",
        !isLast && "md:pb-16"
      )}
    >
      <div
        ref={cardRef}
        style={isDesktop ? { position: "sticky", top: `${stickyTop}px` } : undefined}
        className="px-2 sm:px-4 md:px-6"
      >
        <motion.div
          style={{
            scale: exitScale,
            opacity: exitOpacity,
            y: exitY,
          }}
          className="origin-top will-change-transform"
        >
          <motion.div
            style={{
              y: enterY,
              scale: enterScale,
              opacity: enterOpacity,
            }}
            className={cn(
              "relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#070B16]/88 shadow-[0_-24px_80px_rgba(2,6,23,0.92)] backdrop-blur-2xl",
              isFirst && "rounded-t-none border-t-0 bg-[#060913]/80"
            )}
          >
            {/* Glowing Kinetic Top Bezel Scanner */}
            {!isFirst && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/75 to-transparent"
              />
            )}

            {/* Subtle Frame Chapter Badge (Top-Right inside Frame) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-5 z-20 hidden items-center gap-2 rounded-full border border-white/10 bg-[#0C1222]/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 md:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>
                {frameNumber} · {frameLabel}
              </span>
            </div>

            {children}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

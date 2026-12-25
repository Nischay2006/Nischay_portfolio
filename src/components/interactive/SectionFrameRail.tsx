"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useProfilePortal } from "@/components/providers/ProfilePortalProvider";
import { cn } from "@/lib/utils";

export interface FrameNavItem {
  id: string;
  number: string;
  label: string;
}

interface SectionFrameRailProps {
  frames: FrameNavItem[];
}

export function SectionFrameRail({ frames }: SectionFrameRailProps) {
  const { isOpen } = useProfilePortal();
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(frames[0]?.id ?? "home");

  useEffect(() => {
    if (!isOpen) return;

    const handleScroll = () => {
      const marker = window.innerHeight * 0.35;
      let current = frames[0]?.id ?? "home";

      for (const frame of frames) {
        const el =
          document.getElementById(`frame-${frame.id}`) ??
          document.getElementById(frame.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = frame.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [frames, isOpen]);

  if (!isOpen || prefersReducedMotion) return null;

  const jumpToFrame = (id: string) => {
    const el =
      document.getElementById(`frame-${id}`) ?? document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Section frames navigation"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
    >
      <div className="rounded-2xl border border-white/10 bg-[#060913]/85 px-2.5 py-3 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col items-end gap-2">
          {frames.map((frame) => {
            const isActive = activeId === frame.id;
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => jumpToFrame(frame.id)}
                title={`${frame.number} — ${frame.label}`}
                className="group flex items-center gap-2 py-0.5 focus-visible:outline-none"
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-semibold uppercase tracking-wider transition-all",
                    isActive
                      ? "text-sky-300 opacity-100"
                      : "text-slate-500 opacity-0 group-hover:text-slate-200 group-hover:opacity-100"
                  )}
                >
                  {frame.label}
                </span>
                <motion.span
                  animate={{
                    width: isActive ? 22 : 8,
                    backgroundColor: isActive ? "#38BDF8" : "rgba(148, 163, 184, 0.35)",
                  }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="block h-1.5 rounded-full group-hover:bg-sky-400"
                />
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

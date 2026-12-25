"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUp, MousePointer } from "lucide-react";
import { useProfilePortal } from "@/components/providers/ProfilePortalProvider";
import { cn } from "@/lib/utils";

export function CursorAutoScroll() {
  const pathname = usePathname();
  const { isOpen } = useProfilePortal();
  const prefersReducedMotion = useReducedMotion();
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [direction, setDirection] = useState<"up" | "down" | null>(null);
  const mouseYRef = useRef<number | null>(null);
  const velocityRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;
    setSupported(true);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!supported || !enabled || prefersReducedMotion) {
      setDirection(null);
      return;
    }

    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseYRef.current = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseYRef.current = null;
      velocityRef.current = 0;
      setDirection(null);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const tick = () => {
      const y = mouseYRef.current;
      const modalOpen = Boolean(document.querySelector('[role="dialog"]'));
      const activeEl = document.activeElement?.tagName;
      const typing = activeEl === "INPUT" || activeEl === "TEXTAREA";

      if (y !== null && !modalOpen && !typing) {
        const vh = window.innerHeight;
        const downStart = vh * 0.64;
        const upEnd = vh * 0.24;

        let targetVelocity = 0;

        if (y > downStart) {
          const ratio = Math.min(1, (y - downStart) / (vh - downStart));
          targetVelocity = Math.pow(ratio, 1.2) * 12;
          setDirection("down");
        } else if (y < upEnd && window.scrollY > 8) {
          const ratio = Math.min(1, (upEnd - y) / upEnd);
          targetVelocity = -Math.pow(ratio, 1.2) * 12;
          setDirection("up");
        } else {
          setDirection(null);
        }

        velocityRef.current += (targetVelocity - velocityRef.current) * 0.16;

        if (Math.abs(velocityRef.current) > 0.2) {
          window.scrollBy({ top: velocityRef.current, behavior: "auto" });
        }
      } else {
        velocityRef.current = 0;
        setDirection(null);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [supported, enabled, prefersReducedMotion]);

  if (!supported || prefersReducedMotion || !isOpen || pathname === "/") return null;

  return (
    <>
      {enabled && direction === "down" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-20 bg-gradient-to-t from-sky-400/20 to-transparent"
        />
      )}
      {enabled && direction === "up" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-20 bg-gradient-to-b from-sky-400/20 to-transparent"
        />
      )}

      <button
        type="button"
        onClick={() => setEnabled((prev) => !prev)}
        title="Place cursor near bottom or top of screen to glide automatically"
        className={cn(
          "fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-2xl backdrop-blur-xl transition-all sm:inline-flex",
          enabled
            ? "border-sky-300/45 bg-[#090C12]/90 text-white hover:border-sky-300"
            : "border-white/15 bg-[#090C12]/75 text-slate-400 hover:text-white"
        )}
      >
        {direction === "down" ? (
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-sky-300" />
        ) : direction === "up" ? (
          <ArrowUp className="h-3.5 w-3.5 animate-bounce text-sky-300" />
        ) : (
          <MousePointer className="h-3.5 w-3.5 text-sky-300" />
        )}
        <span>
          Auto-Scroll:{" "}
          <strong className={enabled ? "text-sky-300" : "text-slate-400"}>
            {enabled ? "ON" : "OFF"}
          </strong>
        </span>
      </button>
    </>
  );
}

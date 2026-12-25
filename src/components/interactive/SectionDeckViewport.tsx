"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  PORTFOLIO_FRAMES,
  useSectionDeck,
} from "@/components/providers/SectionDeckProvider";
import { useProfilePortal } from "@/components/providers/ProfilePortalProvider";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

export interface FrameSlide {
  id: string;
  content: ReactNode;
}

interface SectionDeckViewportProps {
  slides: FrameSlide[];
}

export function SectionDeckViewport({ slides }: SectionDeckViewportProps) {
  const { isOpen } = useProfilePortal();
  const {
    activeIndex,
    activeId,
    direction,
    transitionNonce,
    goToFrame,
    nextFrame,
    prevFrame,
  } = useSectionDeck();
  const prefersReducedMotion = useReducedMotion();

  const lockUntilRef = useRef<number>(0);
  const lastInnerScrollAtRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const wheelDecayTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const getActiveScroller = (): HTMLDivElement | null => {
    if (typeof document === "undefined") return null;
    return document.querySelector<HTMLDivElement>(
      `[data-frame-scroller="${activeId}"]`
    );
  };

  useEffect(() => {
    const activeScroller = getActiveScroller();
    if (activeScroller) {
      activeScroller.scrollTop = 0;
    }
    wheelAccumRef.current = 0;
    lastInnerScrollAtRef.current = performance.now();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  useEffect(() => {
    if (!isOpen) return;

    const COOLDOWN_MS = 720;
    const BOUNDARY_DWELL_MS = 450;
    const SWITCH_THRESHOLD = 85;

    const triggerSlide = (dir: 1 | -1) => {
      const now = performance.now();
      if (now < lockUntilRef.current) return;

      if (dir > 0 && activeIndex < PORTFOLIO_FRAMES.length - 1) {
        lockUntilRef.current = now + COOLDOWN_MS;
        wheelAccumRef.current = 0;
        nextFrame();
      } else if (dir < 0 && activeIndex > 0) {
        lockUntilRef.current = now + COOLDOWN_MS;
        wheelAccumRef.current = 0;
        prevFrame();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const dialogOpen = Boolean(document.querySelector('[role="dialog"]'));
      if (dialogOpen) return;

      const now = performance.now();
      if (now < lockUntilRef.current) {
        e.preventDefault();
        return;
      }

      const deltaY = e.deltaY;
      if (Math.abs(deltaY) < 2) return;

      const scroller = getActiveScroller();
      if (scroller) {
        const overflowAmount = scroller.scrollHeight - scroller.clientHeight;
        if (overflowAmount > 4) {
          const atTop = scroller.scrollTop <= 2;
          const atBottom =
            scroller.scrollTop + scroller.clientHeight >=
            scroller.scrollHeight - 4;

          if (deltaY > 0 && !atBottom) {
            wheelAccumRef.current = 0;
            lastInnerScrollAtRef.current = now;
            return;
          }
          if (deltaY < 0 && !atTop) {
            wheelAccumRef.current = 0;
            lastInnerScrollAtRef.current = now;
            return;
          }

          // Dwell pause when reaching top/bottom of a tall frame so visitors read everything smoothly first
          if (now - lastInnerScrollAtRef.current < BOUNDARY_DWELL_MS) {
            e.preventDefault();
            wheelAccumRef.current = 0;
            return;
          }
        }
      }

      e.preventDefault();

      if (
        (wheelAccumRef.current > 0 && deltaY < 0) ||
        (wheelAccumRef.current < 0 && deltaY > 0)
      ) {
        wheelAccumRef.current = 0;
      }

      wheelAccumRef.current += deltaY;

      if (wheelDecayTimerRef.current) {
        window.clearTimeout(wheelDecayTimerRef.current);
      }
      wheelDecayTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 240);

      if (Math.abs(wheelAccumRef.current) >= SWITCH_THRESHOLD) {
        triggerSlide(wheelAccumRef.current > 0 ? 1 : -1);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const dialogOpen = Boolean(document.querySelector('[role="dialog"]'));
      if (dialogOpen) return;

      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const diff = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(diff) < 52) return;

      const scroller = getActiveScroller();
      if (scroller && scroller.scrollHeight - scroller.clientHeight > 4) {
        const atTop = scroller.scrollTop <= 2;
        const atBottom =
          scroller.scrollTop + scroller.clientHeight >=
          scroller.scrollHeight - 4;
        if (diff > 0 && !atBottom) return;
        if (diff < 0 && !atTop) return;
        if (performance.now() - lastInnerScrollAtRef.current < BOUNDARY_DWELL_MS) {
          return;
        }
      }

      triggerSlide(diff > 0 ? 1 : -1);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const dialogOpen = Boolean(document.querySelector('[role="dialog"]'));
      const activeTag = document.activeElement?.tagName;
      if (dialogOpen || activeTag === "INPUT" || activeTag === "TEXTAREA") {
        return;
      }

      const scroller = getActiveScroller();
      if (scroller && scroller.scrollHeight - scroller.clientHeight > 4) {
        const atTop = scroller.scrollTop <= 2;
        const atBottom =
          scroller.scrollTop + scroller.clientHeight >=
          scroller.scrollHeight - 4;
        if ((e.key === "ArrowDown" || e.key === "PageDown") && !atBottom) {
          return;
        }
        if ((e.key === "ArrowUp" || e.key === "PageUp") && !atTop) {
          return;
        }
      }

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        triggerSlide(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        triggerSlide(-1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (wheelDecayTimerRef.current) {
        window.clearTimeout(wheelDecayTimerRef.current);
      }
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, activeId, nextFrame, prevFrame]);

  const currentMeta = PORTFOLIO_FRAMES[activeIndex] ?? PORTFOLIO_FRAMES[0];
  const currentSlide =
    slides.find((s) => s.id === activeId) ?? slides[activeIndex] ?? slides[0];
  const isLastFrame = activeIndex === PORTFOLIO_FRAMES.length - 1;

  const frameVariants = {
    enter: (dir: 1 | -1) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            zIndex: 20,
            opacity: 0.2,
            scale: dir > 0 ? 0.94 : 1.04,
            clipPath: "circle(0% at 50% 50%)",
          },
    center: {
      zIndex: 20,
      opacity: 1,
      scale: 1,
      clipPath: "circle(150% at 50% 50%)",
    },
    exit: (dir: 1 | -1) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            zIndex: 10,
            opacity: 0,
            scale: dir > 0 ? 0.9 : 1.06,
            clipPath: "circle(0% at 50% 50%)",
            transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
          },
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Round Rotating Orbital Ring Expanding Between Layered Frames */}
      <AnimatePresence>
        {!prefersReducedMotion && transitionNonce > 0 && (
          <motion.div
            key={`orbital-ring-${transitionNonce}`}
            aria-hidden="true"
            initial={{ opacity: 0.9, scale: 0.12, rotate: direction * -90 }}
            animate={{ opacity: 0, scale: 2.5, rotate: direction * 150 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed left-1/2 top-1/2 z-30 h-[55vmax] w-[55vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
          >
            <div className="h-full w-full rounded-full border-2 border-sky-400/75 shadow-[0_0_90px_rgba(56,189,248,0.5)]" />
            <div className="absolute inset-5 rounded-full border border-dashed border-sky-200/75" />
            <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-sky-500/20 via-transparent to-cyan-300/20 blur-xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Round Iris Frame Stage (transparent so original DynamicBackgroundCanvas shines through) */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentMeta.id}
          custom={direction}
          variants={frameVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.58,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 h-screen w-full bg-transparent pt-16 will-change-transform"
        >
          {/* Frame Inner Scroller */}
          <div
            data-frame-scroller={currentMeta.id}
            onScroll={() => {
              lastInnerScrollAtRef.current = performance.now();
            }}
            className="h-full w-full overflow-y-auto overflow-x-hidden pb-20"
          >
            <div className="flex min-h-[calc(100vh-9rem)] flex-col justify-center [&>section]:!border-t-0 [&>section]:!py-8 [&>section]:sm:!py-12">
              {currentSlide.content}
            </div>

            {isLastFrame && <Footer forceShow />}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Right-Edge Circular Frame Dial */}
      {isOpen && (
        <aside
          aria-label="Frame selector"
          className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
        >
          <div className="flex flex-col items-end gap-2 rounded-2xl border border-white/10 bg-[#030406]/85 px-2.5 py-3 shadow-2xl backdrop-blur-xl">
            {PORTFOLIO_FRAMES.map((frame, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => goToFrame(idx)}
                  title={`${frame.number} · ${frame.label}`}
                  className="group flex items-center gap-2 py-0.5 focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "font-mono text-[10px] font-semibold uppercase tracking-wider transition-all",
                      active
                        ? "text-sky-300 opacity-100"
                        : "text-slate-500 opacity-0 group-hover:text-slate-200 group-hover:opacity-100"
                    )}
                  >
                    {frame.label}
                  </span>
                  <span
                    className={cn(
                      "block rounded-full transition-all duration-300",
                      active
                        ? "h-2.5 w-2.5 bg-sky-400 ring-4 ring-sky-400/25"
                        : "h-2 w-2 bg-slate-500/50 group-hover:bg-sky-300"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </aside>
      )}

      {/* Bottom Floating Frame Stepper HUD */}
      {isOpen && (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex items-center justify-center px-4">
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#030406]/90 px-3 py-1.5 font-mono text-[11px] shadow-2xl backdrop-blur-xl">
            <button
              type="button"
              onClick={prevFrame}
              disabled={activeIndex === 0}
              aria-label="Previous frame"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-sky-300 hover:text-white disabled:opacity-30"
            >
              <ChevronUp className="h-3.5 w-3.5" />
            </button>

            <span className="px-2 font-semibold text-white">
              <span className="text-sky-300">{currentMeta.number}</span>
              <span className="mx-1 text-slate-500">/</span>
              <span className="text-slate-400">
                {String(PORTFOLIO_FRAMES.length).padStart(2, "0")}
              </span>
              <span className="ml-2.5 uppercase tracking-wider text-slate-200">
                {currentMeta.label}
              </span>
            </span>

            <button
              type="button"
              onClick={nextFrame}
              disabled={activeIndex === PORTFOLIO_FRAMES.length - 1}
              aria-label="Next frame"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-sky-300 hover:text-white disabled:opacity-30"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

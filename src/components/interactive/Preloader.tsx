"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;

    const alreadyPlayed = sessionStorage.getItem("nm_preloader_done");
    if (alreadyPlayed) return;

    setShow(true);
    let frame = 0;
    const interval = setInterval(() => {
      frame += 1;
      const next = Math.min(100, frame * 6 + Math.floor(Math.random() * 4));
      setProgress(next);
      if (next >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem("nm_preloader_done", "1");
          setShow(false);
        }, 160);
      }
    }, 24);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#06070A] px-6 py-8 sm:px-12 sm:py-10"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-foreground-muted">
            <span>Nischay Mehta // Portfolio</span>
            <span className="text-accent-cyan">Initializing Systems</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-end justify-between">
              <p className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
                {String(progress).padStart(2, "0")}
                <span className="text-accent-cyan">%</span>
              </p>
              <p className="font-mono text-xs text-foreground-subtle">
                AI · FULL-STACK · ANDROID
              </p>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-white/[0.08]">
              <motion.div
                className="h-full bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


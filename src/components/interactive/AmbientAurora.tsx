"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AmbientAurora() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F6F7FB]"
    >
      {/* Subtle architectural grid */}
      <div className="bg-official-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_90%)]" />

      {/* Smooth drifting ambient sapphire & indigo silk gradients */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 45, -25, 0],
                y: [0, -30, 20, 0],
                scale: [1, 1.06, 0.96, 1],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full bg-gradient-to-br from-blue-400/18 via-indigo-400/12 to-transparent blur-3xl"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -50, 30, 0],
                y: [0, 35, -20, 0],
                scale: [1, 0.95, 1.08, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-32 top-1/4 h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-sky-400/16 via-blue-500/10 to-transparent blur-3xl"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 30, -30, 0],
                y: [0, -25, 25, 0],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-40 left-1/3 h-[480px] w-[480px] rounded-full bg-gradient-to-tr from-indigo-300/15 via-emerald-300/10 to-transparent blur-3xl"
      />
    </div>
  );
}


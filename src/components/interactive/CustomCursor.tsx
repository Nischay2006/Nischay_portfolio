"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelHost = target.closest("[data-cursor]") as HTMLElement | null;
      const interactiveHost = target.closest(
        "a, button, input, textarea, [role='button']"
      );

      setCursorLabel(labelHost?.getAttribute("data-cursor") ?? null);
      setIsInteractive(Boolean(labelHost || interactiveHost));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled || !visible || prefersReducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95]">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: cursorLabel ? 80 : isInteractive ? 42 : 26,
          height: cursorLabel ? 80 : isInteractive ? 42 : 26,
          borderColor: cursorLabel
            ? "#FF4D1C"
            : isInteractive
              ? "#2563EB"
              : "rgba(15, 23, 42, 0.35)",
          backgroundColor: cursorLabel
            ? "#0F172A"
            : isInteractive
              ? "rgba(37, 99, 235, 0.10)"
              : "transparent",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 shadow-sm"
      >
        {cursorLabel ? (
          <span className="text-[10px] font-bold tracking-wider text-white uppercase">
            {cursorLabel}
          </span>
        ) : null}
      </motion.div>

      {!cursorLabel && (
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          className="fixed left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4D1C]"
        />
      )}
    </div>
  );
}

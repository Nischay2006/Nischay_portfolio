"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function Spotlight() {
  const prefersReducedMotion = useReducedMotion();
  const [position, setPosition] = useState({ x: -1000, y: -1000 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    setEnabled(true);

    const handleMouseMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const handleMouseLeave = () => {
      setPosition({ x: -1000, y: -1000 });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${position.x}px ${position.y}px, rgba(255, 77, 28, 0.06), rgba(37, 99, 235, 0.04) 45%, transparent 72%)`,
      }}
    />
  );
}

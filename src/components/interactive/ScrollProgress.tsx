"use client";

import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { useProfilePortal } from "@/components/providers/ProfilePortalProvider";
import {
  PORTFOLIO_FRAMES,
  useSectionDeck,
} from "@/components/providers/SectionDeckProvider";

export function ScrollProgress() {
  const pathname = usePathname();
  const { isOpen } = useProfilePortal();
  const { activeIndex } = useSectionDeck();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  if (!isOpen) return null;

  if (pathname === "/") {
    const deckRatio = (activeIndex + 1) / PORTFOLIO_FRAMES.length;
    return (
      <motion.div
        aria-hidden="true"
        animate={{ scaleX: deckRatio }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-sky-500 via-sky-300 to-cyan-200"
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-sky-500 via-sky-300 to-cyan-200"
      style={{ scaleX }}
    />
  );
}

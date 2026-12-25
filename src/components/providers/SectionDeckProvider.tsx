"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

export interface DeckFrameMeta {
  id: string;
  number: string;
  label: string;
}

export const PORTFOLIO_FRAMES: DeckFrameMeta[] = [
  { id: "home", number: "01", label: "Home" },
  { id: "about", number: "02", label: "About" },
  { id: "skills", number: "03", label: "Skills" },
  { id: "experience", number: "04", label: "Experience" },
  { id: "projects", number: "05", label: "Projects" },
  { id: "education", number: "06", label: "Education" },
  { id: "achievements", number: "07", label: "Achievements" },
  { id: "exploring", number: "08", label: "Exploring" },
  { id: "terminal", number: "09", label: "Terminal" },
  { id: "contact", number: "10", label: "Contact" },
];

interface SectionDeckContextValue {
  activeIndex: number;
  activeId: string;
  direction: 1 | -1;
  transitionNonce: number;
  goToFrame: (idOrIndex: string | number) => void;
  nextFrame: () => void;
  prevFrame: () => void;
}

const SectionDeckContext = createContext<SectionDeckContextValue>({
  activeIndex: 0,
  activeId: "home",
  direction: 1,
  transitionNonce: 0,
  goToFrame: () => {},
  nextFrame: () => {},
  prevFrame: () => {},
});

export function useSectionDeck() {
  return useContext(SectionDeckContext);
}

export function SectionDeckProvider({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [transitionNonce, setTransitionNonce] = useState(0);

  const goToFrame = useCallback((idOrIndex: string | number) => {
    setActiveIndex((prev) => {
      const targetIndex =
        typeof idOrIndex === "number"
          ? Math.max(0, Math.min(PORTFOLIO_FRAMES.length - 1, idOrIndex))
          : PORTFOLIO_FRAMES.findIndex((f) => f.id === idOrIndex);

      if (targetIndex === -1 || targetIndex === prev) return prev;
      setDirection(targetIndex > prev ? 1 : -1);
      setTransitionNonce((n) => n + 1);
      return targetIndex;
    });
  }, []);

  const nextFrame = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev >= PORTFOLIO_FRAMES.length - 1) return prev;
      setDirection(1);
      setTransitionNonce((n) => n + 1);
      return prev + 1;
    });
  }, []);

  const prevFrame = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev <= 0) return prev;
      setDirection(-1);
      setTransitionNonce((n) => n + 1);
      return prev - 1;
    });
  }, []);

  const activeId = PORTFOLIO_FRAMES[activeIndex]?.id ?? "home";

  return (
    <SectionDeckContext.Provider
      value={{
        activeIndex,
        activeId,
        direction,
        transitionNonce,
        goToFrame,
        nextFrame,
        prevFrame,
      }}
    >
      {children}
    </SectionDeckContext.Provider>
  );
}

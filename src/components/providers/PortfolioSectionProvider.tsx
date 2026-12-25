"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type PortfolioSection =
  | "home"
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "activities"
  | "contact";

const VALID_SECTIONS: PortfolioSection[] = [
  "home",
  "about",
  "projects",
  "experience",
  "skills",
  "activities",
  "contact",
];

interface PortfolioSectionContextValue {
  activeSection: PortfolioSection;
  setActiveSection: (section: PortfolioSection) => void;
}

const PortfolioSectionContext = createContext<PortfolioSectionContextValue>({
  activeSection: "home",
  setActiveSection: () => {},
});

export function usePortfolioSection() {
  return useContext(PortfolioSectionContext);
}

export function PortfolioSectionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeSection, setActiveSectionState] =
    useState<PortfolioSection>("home");

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "") as PortfolioSection;
      if (VALID_SECTIONS.includes(hash)) {
        setActiveSectionState(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const setActiveSection = useCallback((section: PortfolioSection) => {
    setActiveSectionState(section);
    if (typeof window !== "undefined") {
      const targetHash = section === "home" ? "" : `#${section}`;
      window.history.replaceState(
        null,
        "",
        targetHash ? `/${targetHash}` : "/"
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <PortfolioSectionContext.Provider
      value={{ activeSection, setActiveSection }}
    >
      {children}
    </PortfolioSectionContext.Provider>
  );
}


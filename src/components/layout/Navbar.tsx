"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  Download,
  FolderGit2,
  Github,
  Globe,
  Home,
  Linkedin,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import { MagneticButton } from "@/components/interactive/MagneticButton";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { useProfilePortal } from "@/components/providers/ProfilePortalProvider";
import { useSectionDeck } from "@/components/providers/SectionDeckProvider";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/#home", id: "home", icon: Home },
  { label: "About", href: "/#about", id: "about", icon: User },
  { label: "Skills", href: "/#skills", id: "skills", icon: Cpu },
  { label: "Experience", href: "/#experience", id: "experience", icon: Briefcase },
  { label: "Projects", href: "/#projects", id: "projects", icon: FolderGit2 },
  { label: "Achievements", href: "/#achievements", id: "achievements", icon: Award },
  { label: "Contact", href: "/#contact", id: "contact", icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  const { isOpen, reopenPortal } = useProfilePortal();
  const { activeId, goToFrame } = useSectionDeck();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    if (pathname === "/") {
      setActiveSection(activeId);
      return;
    }

    if (pathname.startsWith("/projects")) setActiveSection("projects");
    else if (pathname.startsWith("/about")) setActiveSection("about");
    else if (pathname.startsWith("/contact")) setActiveSection("contact");
    else setActiveSection("");
  }, [pathname, isOpen, activeId]);

  if (!isOpen) return null;

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      goToFrame(id);
      setActiveSection(id);
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        isScrolled
          ? "border-b border-white/10 bg-[#030406]/85 backdrop-blur-xl shadow-lg"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={reopenPortal}
            data-cursor="REPLAY"
            title="Replay Cinematic Entry & Globe Experience"
            className="group relative rounded-full focus-visible:outline-none"
          >
            <ProfileAvatar
              size="sm"
              className="border-sky-300/60 transition-transform group-hover:scale-110"
            />
          </button>
          <Link
            href="/#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="hidden font-display text-sm font-bold tracking-tight text-white transition-colors hover:text-sky-300 sm:inline lg:text-base"
          >
            {personalInfo.name}
          </Link>
        </div>

        <ul className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-[#090C12]/90 p-1 backdrop-blur-md xl:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                    isActive
                      ? "text-[#030406]"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-cyan-200"
                    />
                  )}
                  <Icon className="h-3.5 w-3.5 opacity-80" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={reopenPortal}
            title="Replay 3D Globe Intro"
            className="hidden items-center gap-1.5 rounded-full border border-sky-300/25 bg-sky-400/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-200 transition-colors hover:border-sky-300/60 hover:text-white md:inline-flex"
          >
            <Globe className="h-3.5 w-3.5 text-sky-300" />
            <span>Intro</span>
          </button>

          <div className="hidden items-center gap-1.5 sm:flex">
            <a
              href={personalInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#090C12] text-slate-300 transition-all hover:scale-105 hover:border-white/35 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#090C12] text-slate-300 transition-all hover:scale-105 hover:border-sky-300/50 hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.contact.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#090C12] text-slate-300 transition-all hover:scale-105 hover:border-cyan-300/50 hover:text-cyan-300"
            >
              <Code2 className="h-4 w-4" />
            </a>
          </div>

          <MagneticButton strength={0.2}>
            <a
              href={personalInfo.resumePath}
              download="Nischay_Mehta_Resume.pdf"
              data-cursor="PDF"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#030406] shadow-md transition-all hover:bg-sky-300 hover:text-[#030406]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#090C12] text-slate-200 xl:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-white/10 bg-[#030406]/95 backdrop-blur-xl xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-gradient-to-r from-sky-400 to-cyan-300 text-[#030406]"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4 opacity-80" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  reopenPortal();
                }}
                className="mt-1 flex items-center gap-2.5 rounded-xl border border-sky-300/30 bg-sky-400/10 px-4 py-2.5 text-left text-sm font-semibold text-sky-200"
              >
                <Globe className="h-4 w-4 text-sky-300" />
                <span>Replay Cinematic Globe Intro</span>
              </button>

              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
                <a
                  href={personalInfo.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl border border-white/10 bg-[#090C12] py-2 text-center text-xs font-medium text-slate-200"
                >
                  GitHub
                </a>
                <a
                  href={personalInfo.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl border border-white/10 bg-[#090C12] py-2 text-center text-xs font-medium text-slate-200"
                >
                  LinkedIn
                </a>
                <a
                  href={personalInfo.contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl border border-white/10 bg-[#090C12] py-2 text-center text-xs font-medium text-slate-200"
                >
                  LeetCode
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

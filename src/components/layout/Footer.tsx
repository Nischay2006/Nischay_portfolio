"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { personalInfo } from "@/data/personal";

export function Footer({ forceShow = false }: { forceShow?: boolean }) {
  const pathname = usePathname();
  if (!forceShow && pathname === "/") {
    return null;
  }

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#030406]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <h2 className="font-tagline text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {personalInfo.name}
            </h2>
            <p className="text-sm text-slate-400">
              {personalInfo.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={personalInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-300/50 hover:text-sky-300"
            >
              <Linkedin className="h-3.5 w-3.5 text-sky-300" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.contact.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-300/50 hover:text-cyan-300"
            >
              <Code2 className="h-3.5 w-3.5 text-cyan-300" />
              <span>LeetCode</span>
            </a>
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-emerald-400" />
              <span>Email</span>
            </a>
            <a
              href={`tel:${personalInfo.contact.phone.replace(/-/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090C12] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-300/50 hover:text-sky-200"
            >
              <Phone className="h-3.5 w-3.5 text-sky-300" />
              <span>{personalInfo.contact.phone}</span>
            </a>
            <a
              href={personalInfo.resumePath}
              download="Nischay_Mehta_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 px-4 py-2 text-xs font-bold text-[#030406] transition-all hover:from-sky-300 hover:to-cyan-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <Link href="/about" className="transition-colors hover:text-white">
              About
            </Link>
            <Link href="/projects" className="transition-colors hover:text-white">
              Projects
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </div>

          <p className="text-xs text-slate-500">
            © {year} {personalInfo.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}

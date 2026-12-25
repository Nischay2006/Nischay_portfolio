"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { educationList, experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

const quickCommands = [
  "help",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "socials",
  "contact",
  "clear",
];

function evaluateCommand(rawCommand: string): string[] | "CLEAR" {
  const cmd = rawCommand.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return [
        "Available commands (Tab to autocomplete, Up/Down for history):",
        "  help          - List supported terminal commands",
        "  about         - View developer summary and focus areas",
        "  skills        - List languages, frameworks, tools & concepts",
        "  projects      - View featured engineering case studies",
        "  experience    - View SDE internship experience",
        "  education     - View B.Tech CSE academic record",
        "  achievements  - View certifications, leadership & extra-curriculars",
        "  socials       - Display GitHub, LinkedIn & LeetCode URLs",
        "  resume        - Show resume download route",
        "  contact       - Display email, phone & social links",
        "  clear         - Clear terminal history",
      ];
    case "about":
      return [
        `${personalInfo.name} — ${personalInfo.tagline}`,
        personalInfo.introduction,
        `Roles: ${personalInfo.roles.join(" · ")}`,
      ];
    case "skills":
      return skillCategories.map(
        (cat) => `${cat.title}: ${cat.items.join(", ")}`
      );
    case "projects":
      return projects.flatMap((proj, idx) => [
        `[${idx + 1}] ${proj.title} (${proj.duration})`,
        `    Category: ${proj.category}`,
        `    Stack: ${proj.technologies.slice(0, 6).join(", ")}`,
        `    Case Study: /projects/${proj.slug}`,
        ...(proj.githubUrl ? [`    GitHub: ${proj.githubUrl}`] : []),
      ]);
    case "experience":
      return experiences.flatMap((exp) => [
        `${exp.role} @ ${exp.company}`,
        `Duration: ${exp.duration} | Location: ${exp.location}`,
        ...exp.responsibilities.map((r) => `  • ${r}`),
      ]);
    case "education":
      return educationList.flatMap((edu) => [
        `${edu.degree} — ${edu.institution}`,
        `Duration: ${edu.duration} | Location: ${edu.location}`,
        `CGPA: ${edu.cgpa}`,
      ]);
    case "achievements":
      return achievements.map(
        (a) => `[${a.category}] ${a.title} (${a.organization})`
      );
    case "socials":
      return [
        `GitHub:   ${personalInfo.contact.github}`,
        `LinkedIn: ${personalInfo.contact.linkedin}`,
        `LeetCode: ${personalInfo.contact.leetcode}`,
      ];
    case "resume":
      return [
        `Resume PDF endpoint: ${personalInfo.resumePath}`,
        "Click the Resume button in the navigation bar or Contact section to download.",
      ];
    case "contact":
      return [
        `Email:    ${personalInfo.contact.email}`,
        `Phone:    ${personalInfo.contact.phone}`,
        `GitHub:   ${personalInfo.contact.github}`,
        `LinkedIn: ${personalInfo.contact.linkedin}`,
        `LeetCode: ${personalInfo.contact.leetcode}`,
      ];
    case "clear":
      return "CLEAR";
    case "":
      return [];
    default:
      return [
        `Command not found: "${rawCommand.trim()}".`,
        'Type "help" to see available commands.',
      ];
  }
}

export function DeveloperTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 0,
      command: "help",
      lines: [
        'Welcome! Type or click any command below (try "projects", "achievements", or "socials").',
      ],
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [history]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const output = evaluateCommand(trimmed);

    if (output === "CLEAR") {
      setHistory([]);
    } else if (trimmed.length > 0) {
      setHistory((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), command: trimmed, lines: output },
      ]);
      setCmdHistory((prev) => [trimmed, ...prev]);
    }
    setHistoryIndex(-1);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = [
        ...quickCommands,
        "achievements",
        "resume",
      ].find((c) => c.startsWith(partial));
      if (match) setInput(match);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIndex);
      setInput(cmdHistory[nextIndex] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setInput(cmdHistory[nextIndex] ?? "");
    }
  };

  return (
    <section
      id="terminal"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive CLI"
          title="Developer Terminal"
          description="Query my engineering profile, stack, projects, and links directly via an interactive command line."
        />

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-[#090C12] shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0E141E] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-200">
                <TerminalIcon className="h-3.5 w-3.5 text-sky-300" />
                nischay@portfolio
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {quickCommands.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-full border border-white/10 bg-[#030406] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:border-sky-300 hover:bg-sky-400 hover:text-[#030406]"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            className="h-80 overflow-y-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:p-6 sm:text-[13px]"
          >
            {history.length === 0 ? (
              <p className="text-slate-400">
                Terminal cleared. Type &quot;help&quot; or click a command above.
              </p>
            ) : (
              <div className="space-y-4">
                {history.map((entry) => (
                  <div key={entry.id} className="space-y-1.5">
                    <div className="flex items-center gap-2 text-sky-300">
                      <span className="text-emerald-400">$</span>
                      <span>{entry.command}</span>
                    </div>
                    <div className="space-y-1 pl-4 text-slate-300">
                      {entry.lines.map((line, i) => (
                        <p key={i} className="whitespace-pre-wrap break-words">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#030406]/80 px-5 py-3.5 font-mono text-xs sm:px-6 sm:text-[13px]"
          >
            <label htmlFor="terminal-input" className="sr-only">
              Terminal command input
            </label>
            <span className="text-emerald-400">$</span>
            <input
              id="terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='Type a command (e.g. "help", "projects", "socials")...'
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-sky-400 px-4 py-1 text-[11px] font-bold text-[#030406] transition-colors hover:bg-sky-300"
            >
              Run
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

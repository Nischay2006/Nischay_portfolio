"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import type { ArchitectureLayer } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
  accent?: "blue" | "cyan" | "violet";
  title?: string;
}

export function ArchitectureDiagram({
  layers,
  accent = "cyan",
  title = "System Architecture Stack",
}: ArchitectureDiagramProps) {
  const accentText =
    accent === "violet"
      ? "text-cyan-300"
      : accent === "blue"
        ? "text-sky-200"
        : "text-sky-300";

  return (
    <div className="border border-white/10 bg-[#090C12]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3">
        <div>
          <p className={cn("font-mono text-[10px] font-semibold uppercase tracking-[0.2em]", accentText)}>
            Architecture
          </p>
          <h3 className="mt-0.5 font-display text-base font-semibold text-white">
            {title}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-slate-500">
          {layers.length} Tiers
        </span>
      </div>

      <div className="divide-y divide-white/[0.08]">
        {layers.map((layer, index) => (
          <motion.div
            key={layer.id}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
            className="relative px-5 py-3.5 transition-colors hover:bg-white/[0.02]"
          >
            <div className="grid gap-3 md:grid-cols-12 md:items-center">
              <div className="md:col-span-2">
                <span className={cn("font-mono text-[10px] font-semibold uppercase tracking-wider", accentText)}>
                  {layer.layer}
                </span>
              </div>

              <div className="space-y-0.5 md:col-span-5">
                <h4 className="font-display text-sm font-semibold text-white">
                  {layer.title}
                </h4>
                <p className="text-xs leading-relaxed text-slate-400">
                  {layer.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-3.5 gap-y-1 md:col-span-5 md:justify-end">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300"
                  >
                    <span className="h-1 w-1 bg-sky-300/70" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {index < layers.length - 1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 left-5 z-10 flex h-4 w-4 items-center justify-center border border-white/15 bg-[#090C12] text-slate-400"
              >
                <ArrowDown className="h-2.5 w-2.5" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

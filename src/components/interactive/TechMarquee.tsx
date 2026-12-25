"use client";

const rowOne = [
  "Generative AI",
  "LangChain & LangGraph",
  "IndicF5 & MuseTalk",
  "Whisper Large-v3",
  "Gemini 2.5 Flash",
  "PyTorch & TensorFlow",
  "Next.js & React",
  "TypeScript",
];

const rowTwo = [
  "Node.js & Express",
  "FastAPI & REST APIs",
  "Java & Android Studio",
  "MySQL & PostgreSQL",
  "MongoDB & Firebase",
  "AWS Cloud",
  "Data Structures & Algorithms",
  "System Design",
];

export function TechMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-[#121216]/80 py-5 backdrop-blur-md select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0A0A0C] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0A0A0C] to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-8 hover:[animation-play-state:paused]">
        {[...rowOne, ...rowOne].map((item, idx) => (
          <span
            key={`r1-${idx}`}
            className="inline-flex items-center gap-8 font-serif text-xl italic tracking-tight text-[#EDE4D3] sm:text-2xl"
          >
            <span>{item}</span>
            <span className="h-2 w-2 rounded-full bg-[#FF5E3A]" />
          </span>
        ))}
      </div>

      <div className="mt-2.5 flex w-max animate-marquee-reverse items-center gap-8 hover:[animation-play-state:paused]">
        {[...rowTwo, ...rowTwo].map((item, idx) => (
          <span
            key={`r2-${idx}`}
            className="inline-flex items-center gap-8 font-mono text-xs font-medium tracking-wider text-slate-400 uppercase sm:text-sm"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
          </span>
        ))}
      </div>
    </div>
  );
}

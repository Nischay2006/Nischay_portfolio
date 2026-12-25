import {
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Mail,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "h-3.5 w-3.5 shrink-0" }: TechIconProps) {
  const key = name.toLowerCase();

  if (key === "python") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2c-3.2 0-3 1.4-3 1.4v2.1h6.1v.8H6.5S3 6 3 10.5c0 4.5 2.7 4.3 2.7 4.3h1.8v-2.2s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V4.5S17.4 2 12 2Zm-1.9 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
          fill="#38BDF8"
        />
        <path
          d="M12 22c3.2 0 3-1.4 3-1.4v-2.1H8.9v-.8h8.6s3.5.3 3.5-4.2c0-4.5-2.7-4.3-2.7-4.3h-1.8v2.2s.1 2.6-2.6 2.6H9.5S7 14 7 16.4v3.1S6.6 22 12 22Zm1.9-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
          fill="#FBBF24"
        />
      </svg>
    );
  }

  if (key === "c") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2Z"
          stroke="#60A5FA"
          strokeWidth="1.8"
          fill="rgba(96,165,250,0.15)"
        />
        <path
          d="M15.2 9.5a4.2 4.2 0 1 0 0 5"
          stroke="#E0F2FE"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "java") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6 14h10v2.2a4.5 4.5 0 0 1-4.5 4.5h-1A4.5 4.5 0 0 1 6 16.2V14Z"
          stroke="#60A5FA"
          strokeWidth="1.8"
        />
        <path
          d="M16 14.5h1.8a2 2 0 0 1 0 4H16M9 10.5c0-1.3 2-1.8 2-3.5M13 10.5c0-1.3 2-1.8 2-3.5"
          stroke="#38BDF8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "javascript") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#FACC15" />
        <path
          d="M10.5 11v5.2c0 1.2-.7 1.8-1.8 1.8-.7 0-1.2-.3-1.5-.8M14 16.4c.4.8 1.1 1.3 2.1 1.3 1.1 0 1.8-.6 1.8-1.4 0-.9-.7-1.3-1.9-1.8l-.6-.2c-1-.4-1.6-1-1.6-2 0-1.1.9-1.9 2.2-1.9 1 0 1.7.4 2.1 1.1"
          stroke="#0F172A"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "html") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
          stroke="#FB7185"
          strokeWidth="1.8"
          fill="rgba(251,113,133,0.14)"
        />
        <path
          d="M8.5 8h7M9 12h6l-.4 3.5-2.6.8-2.6-.8"
          stroke="#FECDD3"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "css") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
          stroke="#38BDF8"
          strokeWidth="1.8"
          fill="rgba(56,189,248,0.14)"
        />
        <path
          d="M8.5 8.5h7l-.3 3.5H9.5m5.4 0-.4 3.5-2.5.8-2.5-.8"
          stroke="#BAE6FD"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "react") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="#38BDF8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#38BDF8" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#38BDF8"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#38BDF8"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (key === "node.js" || key === "express.js") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2 3.5 7v10L12 22l8.5-5V7L12 2Z"
          stroke="#34D399"
          strokeWidth="1.8"
          fill="rgba(52,211,153,0.14)"
        />
        <circle cx="12" cy="12" r="2.2" fill="#34D399" />
      </svg>
    );
  }

  if (key === "fastapi" || key === "streamlit") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#2DD4BF" strokeWidth="1.8" fill="rgba(45,212,191,0.14)" />
        <path d="M13 6.5 8.5 13h3.5l-1 4.5 4.5-6.5H12l1-4.5Z" fill="#2DD4BF" />
      </svg>
    );
  }

  if (key === "pytorch" || key === "tensorflow" || key === "indicf5" || key === "musetalk" || key === "vocos" || key === "whisper") {
    return <Sparkles className={`${className} text-sky-300`} />;
  }

  if (key === "langchain" || key === "langgraph" || key === "ffmpeg" || key === "opencv" || key === "torchaudio") {
    return <Workflow className={`${className} text-cyan-300`} />;
  }

  if (key === "numpy" || key === "pandas" || key === "scikit-learn") {
    return <Cpu className={`${className} text-sky-300`} />;
  }

  if (key === "sql" || key === "mysql" || key === "postgresql" || key === "mongodb" || key === "mongoose") {
    return <Database className={`${className} text-sky-200`} />;
  }

  if (key === "firebase" || key === "aws" || key === "xampp") {
    return <Server className={`${className} text-sky-300`} />;
  }

  if (key === "git" || key === "github" || key === "vs code") {
    return <Terminal className={`${className} text-sky-300`} />;
  }

  if (key === "android studio" || key === "android development") {
    return <Smartphone className={`${className} text-emerald-400`} />;
  }

  if (key === "rest apis" || key === "web development" || key === "xml") {
    return <Globe className={`${className} text-cyan-300`} />;
  }

  if (key === "emailjs") {
    return <Mail className={`${className} text-sky-300`} />;
  }

  if (key.includes("ai") || key.includes("learning") || key.includes("synthetic")) {
    return <Brain className={`${className} text-cyan-300`} />;
  }

  if (key.includes("data") || key.includes("object")) {
    return <Layers className={`${className} text-sky-300`} />;
  }

  return <Code2 className={`${className} text-sky-300`} />;
}


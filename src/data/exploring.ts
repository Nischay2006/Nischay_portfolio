import type { ExploringTopic } from "@/types/portfolio";

export const exploringTopics: ExploringTopic[] = [
  {
    id: "system-design",
    title: "System Design & Architecture",
    focusArea: "Architecture",
    description:
      "Studying reliability trade-offs, caching strategies, service boundaries, and fault-tolerant distributed software design.",
  },
  {
    id: "scalable-backend",
    title: "Scalable Backend Engineering",
    focusArea: "Backend",
    description:
      "Deepening backend patterns across asynchronous job queues, connection pooling, clean API layering, and rate limiting.",
  },
  {
    id: "cloud-containers",
    title: "Cloud Infrastructure & Containerization",
    focusArea: "Cloud & DevOps",
    description:
      "Building practical familiarity with AWS cloud topologies, containerized builds with Docker, and orchestration primitives.",
  },
  {
    id: "generative-ai",
    title: "Generative & Multimodal AI",
    focusArea: "AI Systems",
    description:
      "Investigating audio-visual synthesis workflows, voice conditioning, and practical inference latency optimization.",
  },
  {
    id: "agentic-ai",
    title: "Agentic AI & Orchestration",
    focusArea: "Autonomy",
    description:
      "Experimenting with tool-calling execution loops, stateful graphs in LangGraph, and deterministic system guardrails.",
  },
  {
    id: "llm-apps",
    title: "Applied LLM Systems",
    focusArea: "Applied AI",
    description:
      "Engineering structured LLM workflows backed by domain validation, evaluation discipline, and dependable interfaces.",
  },
];

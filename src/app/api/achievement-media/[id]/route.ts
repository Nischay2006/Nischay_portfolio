import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const SUPPORTED_IDS = [
  "isro-iirs",
  "hostel-rep",
  "sih-ops",
  "rocs-acm",
  "bpl-captain",
] as const;

type AchievementMediaId = (typeof SUPPORTED_IDS)[number];

const MATCH_CONFIG: Record<
  AchievementMediaId,
  { kind: "image" | "pdf"; keywords: string[] }
> = {
  "isro-iirs": {
    kind: "pdf",
    keywords: ["geo", "isro", "iirs", "aiml", "ml"],
  },
  "hostel-rep": {
    kind: "image",
    keywords: ["hostel", "dorm", "tower", "resid", "hstl"],
  },
  "sih-ops": {
    kind: "image",
    keywords: ["sih", "smart", "hack"],
  },
  "rocs-acm": {
    kind: "image",
    keywords: ["rocs", "acm", "research"],
  },
  "bpl-captain": {
    kind: "image",
    keywords: ["cricket", "bpl", "team", "captain", "match", "champ"],
  },
};

const EXCLUDED_PREFIXES = [
  "profile",
  "resume",
  "college",
  "clg",
  "bml",
  "bmu",
  "campus",
  "university",
  "favicon",
  "icon",
  "orignal",
  "after_llm",
  "before_llm",
];

function getContentType(ext: string): string {
  switch (ext) {
    case ".pdf":
      return "application/pdf";
    case ".png":
      return "image/png";
    case ".webp":
      return "image/webp";
    case ".avif":
      return "image/avif";
    default:
      return "image/jpeg";
  }
}

export function generateStaticParams() {
  return SUPPORTED_IDS.map((id) => ({ id }));
}

async function resolveAssetPath(id: AchievementMediaId): Promise<string | null> {
  const cfg = MATCH_CONFIG[id];
  const candidateDirs = [
    path.join(process.cwd(), "public", "achievements"),
    path.join(process.cwd(), "public", "images", "achievements"),
    path.join(process.cwd(), "public", "certificates"),
    path.join(process.cwd(), "public", "images"),
    path.join(process.cwd(), "public"),
  ];

  const genericPdfFallbacks: string[] = [];

  for (const dir of candidateDirs) {
    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        const lower = entry.name.toLowerCase();
        const ext = path.extname(lower);

        if (EXCLUDED_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
          continue;
        }

        const isPdf = ext === ".pdf";
        const isImg = IMAGE_EXTENSIONS.has(ext);
        if (cfg.kind === "pdf" && !isPdf) continue;
        if (cfg.kind === "image" && !isImg) continue;

        const fullPath = path.join(dir, entry.name);
        if (cfg.keywords.some((kw) => lower.includes(kw))) {
          return fullPath;
        }

        if (cfg.kind === "pdf" && isPdf) {
          genericPdfFallbacks.push(fullPath);
        }
      }
    } catch {
      // Directory missing or unreadable
    }
  }

  return genericPdfFallbacks[0] ?? null;
}

export async function GET(
  _request: Request,
  context: { params: { id: string } }
) {
  const rawId = context.params.id;
  if (!SUPPORTED_IDS.includes(rawId as AchievementMediaId)) {
    return new NextResponse("Unsupported achievement ID", { status: 404 });
  }

  const assetPath = await resolveAssetPath(rawId as AchievementMediaId);
  if (!assetPath) {
    return new NextResponse("Achievement asset not found", { status: 404 });
  }

  try {
    const data = await fs.readFile(assetPath);
    const ext = path.extname(assetPath).toLowerCase();
    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": getContentType(ext),
        "Content-Disposition": "inline",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new NextResponse("Unable to read achievement asset", { status: 500 });
  }
}

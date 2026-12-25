import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const PRIORITY_KEYWORDS = ["college", "clg", "bml", "bmu", "campus", "university"];

function getContentType(ext: string): string {
  switch (ext) {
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

async function findCollegeImage(): Promise<string | null> {
  const dirs = [
    path.join(process.cwd(), "public", "images"),
    path.join(process.cwd(), "public"),
  ];

  const fallbackCandidates: string[] = [];

  for (const dir of dirs) {
    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        const lower = entry.name.toLowerCase();
        const ext = path.extname(lower);
        if (!IMAGE_EXTENSIONS.has(ext)) continue;
        if (lower.startsWith("profile")) continue;
        if (lower.startsWith("favicon") || lower.startsWith("icon")) continue;

        const fullPath = path.join(dir, entry.name);
        if (PRIORITY_KEYWORDS.some((kw) => lower.includes(kw))) {
          return fullPath;
        }
        fallbackCandidates.push(fullPath);
      }
    } catch {
      // Directory missing or unreadable
    }
  }

  return fallbackCandidates[0] ?? null;
}

export async function GET() {
  const foundPath = await findCollegeImage();
  if (!foundPath) {
    return new NextResponse("College image not found", { status: 404 });
  }

  try {
    const data = await fs.readFile(foundPath);
    const ext = path.extname(foundPath).toLowerCase();
    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": getContentType(ext),
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new NextResponse("Unable to read college image", { status: 500 });
  }
}

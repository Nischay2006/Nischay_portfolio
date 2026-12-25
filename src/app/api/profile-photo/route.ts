import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const CANDIDATE_PATHS = [
  path.join(process.cwd(), "public", "images", "profile.jpg"),
  path.join(process.cwd(), "public", "images", "profile.jpeg"),
  path.join(process.cwd(), "public", "images", "profile.png"),
  path.join(process.cwd(), "public", "images", "profile.jpg.jpeg"),
  "C:\\Users\\NISCHAY\\.gemini\\antigravity\\brain\\0c8d7c50-bb53-4f33-b405-73fb4698d0c0\\.user_uploaded\\media_1797443167296_f09eff76.jpg",
];

export async function GET() {
  for (const filePath of CANDIDATE_PATHS) {
    try {
      const data = await fs.readFile(filePath);
      const ext = path.extname(filePath).toLowerCase();
      const contentType = ext === ".png" ? "image/png" : "image/jpeg";
      return new NextResponse(new Uint8Array(data), {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=3600",
        },
      });
    } catch {
      // Try next candidate path
    }
  }

  return new NextResponse("Profile image not found", { status: 404 });
}


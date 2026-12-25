export const contentType = "image/svg+xml";

export default function Icon() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#030406"/>
  <circle cx="25" cy="7" r="3" fill="#38BDF8"/>
  <text x="15" y="20.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#F8FAFC">NM</text>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}

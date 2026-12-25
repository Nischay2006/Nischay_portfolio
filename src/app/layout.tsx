import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Manrope,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ProfilePortalProvider } from "@/components/providers/ProfilePortalProvider";
import { SectionDeckProvider } from "@/components/providers/SectionDeckProvider";
import { DynamicBackgroundCanvas } from "@/components/interactive/DynamicBackgroundCanvas";
import { InteractiveCursorCanvas } from "@/components/interactive/InteractiveCursorCanvas";
import { ScrollProgress } from "@/components/interactive/ScrollProgress";
import { CursorAutoScroll } from "@/components/interactive/CursorAutoScroll";
import { personalInfo } from "@/data/personal";

const taglineFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-tagline",
  display: "swap",
});

const displayFont = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nischay-mehta.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personalInfo.name} | Software Developer · Generative AI · Full Stack`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.introduction,
  keywords: [
    "Nischay Mehta",
    "Software Developer",
    "Generative AI",
    "Full-Stack Developer",
    "Android Developer",
    "Agentic AI",
    "BML Munjal University",
    "Indian Oil Corporation Limited",
    "LeetCode",
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.contact.github }],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${personalInfo.name} Portfolio`,
    title: `${personalInfo.name} | Building Intelligent Systems. Creating Digital Experiences.`,
    description: personalInfo.introduction,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | Software Developer & AI Enthusiast`,
    description: personalInfo.introduction,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${taglineFont.variable} ${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} dark`}
    >
      <body className={`${bodyFont.className} min-h-screen bg-[#030406] text-slate-50 antialiased`}>
        <MotionProvider>
          <InteractiveCursorCanvas />
          <ProfilePortalProvider>
            <SectionDeckProvider>
              <DynamicBackgroundCanvas />
              <ScrollProgress />
              <CursorAutoScroll />
              <div className="relative z-10 flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
            </SectionDeckProvider>
          </ProfilePortalProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

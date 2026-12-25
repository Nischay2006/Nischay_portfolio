import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Achievements } from "@/components/sections/Achievements";
import { CurrentlyExploring } from "@/components/sections/CurrentlyExploring";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, industry experience at Indian Oil Corporation Limited, B.Tech CSE education at BML Munjal University, and achievements of Nischay Mehta.",
};

export default function AboutPage() {
  return (
    <div className="pt-12">
      <About />
      <Experience />
      <Education />
      <Achievements />
      <CurrentlyExploring />
    </div>
  );
}

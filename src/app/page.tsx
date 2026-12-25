import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Achievements } from "@/components/sections/Achievements";
import { CurrentlyExploring } from "@/components/sections/CurrentlyExploring";
import { DeveloperTerminal } from "@/components/interactive/DeveloperTerminal";
import { Contact } from "@/components/sections/Contact";
import { SectionDeckViewport } from "@/components/interactive/SectionDeckViewport";

export default function HomePage() {
  return (
    <SectionDeckViewport
      slides={[
        { id: "home", content: <Hero /> },
        { id: "about", content: <About /> },
        { id: "skills", content: <Skills /> },
        { id: "experience", content: <Experience /> },
        { id: "projects", content: <Projects /> },
        { id: "education", content: <Education /> },
        { id: "achievements", content: <Achievements /> },
        { id: "exploring", content: <CurrentlyExploring /> },
        { id: "terminal", content: <DeveloperTerminal /> },
        { id: "contact", content: <Contact /> },
      ]}
    />
  );
}

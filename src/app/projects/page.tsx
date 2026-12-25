import type { Metadata } from "next";
import { ProjectsGalleryClient } from "@/components/projects/ProjectsGalleryClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore featured software engineering, Generative AI, full-stack, and Android development projects by Nischay Mehta.",
};

export default function ProjectsPage() {
  return <ProjectsGalleryClient />;
}


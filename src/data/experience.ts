import type { EducationItem, ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "iocl-sde-intern",
    company: "Indian Oil Corporation Limited (IOCL)",
    role: "Software Development Engineer (SDE) Intern",
    duration: "May 2026 – July 2026",
    location: "Gujarat Refinery, India",
    type: "Industry Internship",
    summary:
      "Contributed to enterprise Android application engineering and database integration at Gujarat Refinery while exploring applied Machine Learning and AI agent tools alongside software delivery.",
    responsibilities: [
      "Developed Android application features using Java and Android Studio.",
      "Designed structured, responsive application UI screens using XML.",
      "Integrated MySQL for reliable database connectivity and structured data management.",
      "Explored Machine Learning and AI agent tools alongside core application development.",
    ],
    technologies: ["Java", "Android Studio", "XML", "MySQL", "Machine Learning", "AI Agent Tools"],
  },
];

export const educationList: EducationItem[] = [
  {
    id: "bml-munjal",
    institution: "BML Munjal University",
    degree: "B.Tech in Computer Science and Engineering",
    duration: "August 2024 – May 2028",
    location: "Gurugram, Haryana, India",
    cgpa: "8.48 / 10.0",
    highlights: [
      "Focused on Software Engineering, Data Structures & Algorithms, System Design, and Applied AI.",
      "Active contributor across technical communities including ROCS (ACM) and Smart India Hackathon operations.",
    ],
  },
];


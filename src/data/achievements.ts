import type { AchievementItem } from "@/types/portfolio";

export const achievements: AchievementItem[] = [
  {
    id: "isro-iirs",
    title: "AI/ML for Geodata Analytics",
    organization: "Indian Institute of Remote Sensing (IIRS), ISRO",
    category: "Certification",
    description:
      "Completed certification exploring machine learning and artificial intelligence workflows applied to geospatial and remote-sensing datasets.",
    media: {
      kind: "pdf",
      src: "/api/achievement-media/isro-iirs",
      label: "Preview Certificate (PDF)",
    },
  },
  {
    id: "hostel-rep",
    title: "Hostel Representative",
    organization: "BML Munjal University",
    category: "Leadership",
    description:
      "Represented residential student interests, coordinating communication between hostel residents and university administration.",
    media: {
      kind: "image",
      src: "/api/achievement-media/hostel-rep",
      label: "Preview Hostel Photo",
    },
  },
  {
    id: "sih-ops",
    title: "Smart India Hackathon — Operations Team Executive",
    organization: "Smart India Hackathon",
    category: "Operations",
    description:
      "Managed logistics, team coordination, and event execution workflows as part of the operations team.",
    media: {
      kind: "image",
      src: "/api/achievement-media/sih-ops",
      label: "Preview Certificate",
    },
  },
  {
    id: "rocs-acm",
    title: "ROCS (ACM)",
    organization: "ACM Student Chapter",
    category: "Research",
    description:
      "Gained exposure to research methodologies, technical paper analysis, and structured academic problem framing.",
    media: {
      kind: "image",
      src: "/api/achievement-media/rocs-acm",
      label: "Preview Certificate",
    },
  },
  {
    id: "bpl-captain",
    title: "Team Captain — First Position",
    organization: "BPL Cricket League",
    category: "Leadership",
    description:
      "Led the squad as team captain to a first-place finish through match strategy, coordination, and team execution.",
    media: {
      kind: "image",
      src: "/api/achievement-media/bpl-captain",
      label: "Preview Team Photo",
    },
  },
  {
    id: "coding-practice",
    title: "Competitive Coding & ML Practice",
    organization: "LeetCode & Kaggle",
    category: "Practice",
    description:
      "Consistent algorithmic problem solving on LeetCode, participation in coding contests, and hands-on experimentation in Kaggle competitions.",
    url: "https://leetcode.com/u/nischay_mehta2006/",
  },
];

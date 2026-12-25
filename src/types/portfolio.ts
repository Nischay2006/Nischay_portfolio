export interface PersonalInfo {
  name: string;
  tagline: string;
  roles: string[];
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroSubtitle: string;
  introduction: string;
  aboutSummary: string[];
  availability: {
    status: string;
    label: string;
  };
  contact: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    leetcode: string;
    location: string;
  };
  resumePath: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: "blue" | "violet" | "cyan" | "slate";
  items: string[];
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  details: string;
  technologies?: string[];
  status: "implemented" | "proposed";
}

export interface ArchitectureLayer {
  id: string;
  layer: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProjectCaseStudy {
  problemStatement: string;
  overview: string;
  highlights: string[];
  pipeline?: PipelineStage[];
  architectureLayers?: ArchitectureLayer[];
  modelExplanations?: {
    name: string;
    role: string;
    detail: string;
  }[];
  textRefinementApproach?: {
    summary: string;
    exampleInput: string;
    exampleOutput: string;
    rules: string[];
  };
  technicalChallenge?: {
    title: string;
    rootCause: string;
    fix: string;
    metrics: {
      label: string;
      before: string;
      after: string;
    }[];
  };
  evaluationMethodology?: {
    summary: string;
    metrics: string[];
  };
  implementedVsProposed?: {
    implemented: string[];
    proposed: string[];
  };
  ethicalNote?: string;
  teamMembers?: string[];
  securityNote?: string;
  modules?: {
    id: string;
    title: string;
    description: string;
  }[];
  validationSummary?: {
    totalTestCases: number;
    modulesCovered: number;
    passRate: string;
    note: string;
  };
  bookingWorkflow?: {
    step: string;
    title: string;
    description: string;
  }[];
  previewCaption: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  domain: "ai" | "ml" | "fullstack" | "android";
  duration: string;
  description: string;
  technologies: string[];
  keyMetrics: string[];
  githubUrl: string | null;
  githubNote: string;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  location: string;
  cgpa: string;
  highlights: string[];
}

export interface AchievementMedia {
  kind: "image" | "pdf";
  src: string;
  label: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  category: "Certification" | "Leadership" | "Operations" | "Research" | "Practice";
  description: string;
  url?: string;
  media?: AchievementMedia;
}

export interface ExploringTopic {
  id: string;
  title: string;
  description: string;
  focusArea: string;
}


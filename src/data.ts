// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Alao Khalid Abayomi",
  shortName: "Khalid Abayomi",
  initials: "AKA",
  role: "Software Developer",
  tagline:
    "I build web applications, APIs and practical systems for real users. Based in Lagos, Nigeria — working across the stack from the interface to the database.",
  email: "alaokhalid8@gmail.com",
  availability: "Open to freelance and full-time work",
  focus: "Full-stack web, AI-assisted tools, institutional systems",
  stack: "TypeScript, React, Next.js, Node.js, PostgreSQL, Supabase",
  socials: [
    { label: "GitHub", href: "https://github.com/khalidboc" },
    { label: "X", href: "https://x.com/Khalidwite" },
  ],
};

export type Category = "Web app" | "API" | "Tool" | "Academic";

export interface Project {
  id: string;
  title: string;
  category: Category;
  year: string;
  summary: string;
  details: string[];
  stack: string[];
  live?: string;
  source?: string;
}

export const projects: Project[] = [
  {
    id: "studybloom",
    title: "StudyBloom",
    category: "Web app",
    year: "2026",
    summary:
      "AI-powered study companion for university students — courses, tasks, flashcards, quizzes, timetable and progress tracking.",
    details: [
      "Built with Next.js App Router, TypeScript and Tailwind. Authentication and data layer powered by Supabase (email/password, RLS policies, storage).",
      "Student dashboard with courses, study sessions, lecture timetable, notes, flashcards, quizzes and examination records. Protected routes and session refresh middleware keep the experience secure.",
      "Includes AI helpers for summarisation and an interactive study mode. Schema and RLS covered by a test suite (102 checks).",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "PostgreSQL"],
    source: "https://github.com/khalidboc/khalid-study",
  },
  {
    id: "iro",
    title: "IRO – Issues Reporting Outlet",
    category: "Web app",
    year: "2026",
    summary:
      "Mini web platform for AAUA students and Akungba-area residents to report community and campus issues.",
    details: [
      "Structured issue reporting with categories (security, infrastructure, utilities, academic facilities, health, transport), location and optional anonymity.",
      "Public list of submitted reports, basic live statistics and fully responsive design. Data stored in browser localStorage for the prototype.",
      "Delivered with full academic package: SRS, community questionnaire, Ishikawa diagram, use-case diagram and object listing.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    source: "https://github.com/khalidboc/iro-issues-reporting-outlet",
  },
  {
    id: "cooperative",
    title: "Cooperative Society Manager",
    category: "Web app",
    year: "2026",
    summary:
      "Secure online management system for Nigerian cooperative societies — membership, loans, accounting and role-based access.",
    details: [
      "Full-stack application covering membership registration, loan requests and approvals, contribution tracking and basic accounting modules.",
      "Designed with security and institutional requirements in mind for Nigerian cooperative societies and related organisations.",
      "Focus on clear module boundaries, audit-friendly flows and practical day-to-day operations for treasurers and administrators.",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Authentication"],
    source: "https://github.com/khalidboc",
  },
  {
    id: "leukemia-ai",
    title: "Preemptive Leukemia Diagnosis",
    category: "Academic",
    year: "2026",
    summary:
      "Hybrid AI/ML system for early leukemia risk assessment using questionnaire data with SHAP/LIME explainability.",
    details: [
      "Questionnaire-driven model that takes symptoms, demographics and medical history to support early clinical decision-making.",
      "Uses SHAP and LIME for model interpretability so clinicians can understand which factors drive a prediction.",
      "Developed as a university seminar project focused on practical, resource-aware healthcare tooling for the Nigerian context.",
    ],
    stack: ["Python", "Machine Learning", "SHAP", "LIME", "Questionnaire UI"],
    source: "https://github.com/khalidboc",
  },
];

export const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    note: "Interfaces that load quickly, respond well and work with a keyboard.",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML & CSS", "Accessibility"],
  },
  {
    id: "backend",
    label: "Backend",
    note: "APIs and data layers designed to be changed without fear.",
    items: ["Node.js", "Express", "PostgreSQL", "Supabase", "REST", "Authentication"],
  },
  {
    id: "tooling",
    label: "Tooling",
    note: "The everyday setup that keeps shipping boring and repeatable.",
    items: ["Git", "Vite", "Vercel", "GitHub Actions", "Linux", "Docker"],
  },
  {
    id: "practice",
    label: "Practice",
    note: "How I approach the work beyond writing the code itself.",
    items: ["System design", "Testing strategy", "Code review", "Technical writing", "ML explainability"],
  },
];

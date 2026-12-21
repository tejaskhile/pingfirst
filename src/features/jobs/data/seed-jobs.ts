import type { Job } from "@/types/job";

export const seedJobs: Job[] = [
  {
    id: "job-1",
    title: "Frontend Developer",
    company: "Fernwick",
    startupId: "1",
    location: "Pune",
    workMode: "hybrid",
    employmentType: "full-time",
    experience: "0–2 years",
    description:
      "Build responsive interfaces for a healthcare technology platform.",
    skills: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "job-2",
    title: "Backend Developer Intern",
    company: "Fernwick",
    startupId: "1",
    location: "Pune",
    workMode: "onsite",
    employmentType: "internship",
    experience: "Fresher",
    description:
      "Help develop APIs and backend services for healthcare workflows.",
    skills: ["Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    id: "job-3",
    title: "Software Engineer",
    company: "Sample Startup Beta",
    startupId: "2",
    location: "Bengaluru",
    workMode: "hybrid",
    employmentType: "full-time",
    experience: "1–3 years",
    description:
      "Work on scalable fintech products and backend infrastructure.",
    skills: ["JavaScript", "Node.js", "SQL"],
  },
  {
    id: "job-4",
    title: "Product Designer",
    company: "Sample Startup Gamma",
    startupId: "3",
    location: "Mumbai",
    workMode: "remote",
    employmentType: "contract",
    experience: "1–2 years",
    description:
      "Design intuitive experiences for developer productivity tools.",
    skills: ["Figma", "UI Design", "Prototyping"],
  },
  {
    id: "job-5",
    title: "React Developer Intern",
    company: "Sample Startup Gamma",
    startupId: "3",
    location: "Mumbai",
    workMode: "remote",
    employmentType: "internship",
    experience: "Fresher",
    description:
      "Build and improve frontend features for a developer tools platform.",
    skills: ["React", "Next.js", "CSS"],
  },
];
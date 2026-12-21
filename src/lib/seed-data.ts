
import type { Startup } from "@/types/startup";

export const seedStartups: Startup[] = [
  {
    id: "1",
    name: "Fernwick",
    description: "Fictional example: workflow tools for small clinics.",
    industry: "HealthTech",
    employeeRange: "1-10",
    stage: "pre-seed",
    location: "Pune, India",
    status: "Hiring",
  },
  {
    id: "2",
    name: "Sample Startup Beta",
    website: "https://example.com",
    description: "Fictional example: payments APIs for freelancers.",
    industry: "FinTech",
    employeeRange: "11-50",
    stage: "seed",
    location: "Bengaluru, India",
    status: "Hiring",
  },
  {
    id: "3",
    name: "Sample Startup Gamma",
    website: "https://example.org",
    description: "Fictional example: developer tools for early-stage teams.",
    industry: "DevTools",
    employeeRange: "1-10",
    stage: "idea",
    location: "Mumbai, India",
    status: "Not specified",
  },
];

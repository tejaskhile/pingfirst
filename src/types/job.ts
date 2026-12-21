export type WorkMode = "remote" | "hybrid" | "onsite";

export type EmploymentType =
  | "full-time"
  | "internship"
  | "contract";

export interface Job {
  id: string;
  title: string;
  company: string;
  startupId: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  experience: string;
  description: string;
  skills: string[];
}
export type StartupStage = "idea" | "pre-seed" | "seed" | "series-a";

export interface Startup {
  id: string;
  name: string;
  website?: string;
  description: string;
  industry: string;
  employeeRange: string;
  stage: StartupStage;
  location: string;
  status: string;
}
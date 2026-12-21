export type OutreachStage =
  | "not-contacted"
  | "contacted"
  | "replied"
  | "meeting"
  | "closed";

export interface OutreachLead {
  id: string;
  founderId: string;
  founderName: string;
  role: string;
  startupId: string;
  startupName: string;
  location: string;
  stage: OutreachStage;
  notes: string;
  updatedAt: string;
}
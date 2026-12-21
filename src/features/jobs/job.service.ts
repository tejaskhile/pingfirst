import { seedJobs } from "@/features/jobs/data/seed-jobs";
import type { Job } from "@/types/job";

export async function getJobs(): Promise<Job[]> {
  // Temporary mock data source.
  // Later, replace this with a Drizzle database query.
  return seedJobs;
}

export async function getJobById(
  id: string
): Promise<Job | undefined> {
  const jobs = await getJobs();
  return jobs.find((job) => job.id === id);
}
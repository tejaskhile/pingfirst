
import { seedStartups } from "@/lib/seed-data";
import type { Startup } from "@/types/startup";

export async function getStartups(): Promise<Startup[]> {
  // Temporary data source.
  // Later, replace this with a Drizzle database query.
  return seedStartups;
}

export async function getStartupById(
  id: string
): Promise<Startup | undefined> {
  const startups = await getStartups();

  return startups.find((startup) => startup.id === id);
}

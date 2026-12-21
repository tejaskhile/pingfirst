
import { seedFounders } from "@/features/founders/data/seed-founders";
import type { Founder } from "@/types/founder";

export async function getFounders(): Promise<Founder[]> {
  return seedFounders;
}

export async function getFounderById(
  id: string
): Promise<Founder | undefined> {
  const founders = await getFounders();

  return founders.find((founder) => founder.id === id);
}

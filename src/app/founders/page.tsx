
import { getFounders } from "@/features/founders/founder.service";
import FounderExplorer from "@/features/founders/components/FounderExplorer";

export default async function FoundersPage() {
    const founders = await getFounders();

    return (
        <main className="flex flex-col gap-5">
            <div>
                <p className="font-mono text-sm uppercase tracking-wider text-[#9fa09d]">
                    Founder discovery
                </p>

                <h1 className="my-4 text-5xl font-bold">
                    Find the people behind the startups.
                </h1>

                <p className="max-w-2xl text-[#9fa09d]">
                    Explore founder profiles, understand what they are building,
                    and discover relevant companies to connect with.
                </p>
            </div>

            <FounderExplorer founders={founders} />
        </main>
    );
}

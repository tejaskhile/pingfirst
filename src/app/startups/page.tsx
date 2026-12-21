import { getStartups } from "@/features/startups/startup.service";
import StartupExplorer from "@/features/startups/components/StartupExplorer";

export default async function StartupsPage() {
    const startups = await getStartups();

    return (
        <main className="flex flex-col">
            <p className="font-mono text-sm uppercase text-[#9fa09d]">
                Discover
            </p>

            <h1 className="my-5 text-5xl font-bold">
                Early startups, filtered by what matters.
            </h1>

            <p className="mb-8 max-w-2xl text-[#9fa09d]">
                Find emerging companies by industry, funding stage and location.
            </p>

            <StartupExplorer startups={startups} />
        </main>
    );
}
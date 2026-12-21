
import { notFound } from "next/navigation";
import Link from "next/link";
import { getStartupById } from "@/features/startups/startup.service";
import StartupActions from "@/features/startups/StartupActions";

export default async function StartupPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const startup = await getStartupById(id);

    if (!startup) notFound();

    return (
        <main className="flex flex-col gap-8">
            {/* Breadcrumb */}
            <Link
                href="/startups"
                className="text-sm text-[#9fa09d] hover:text-[#D4FF3A]"
            >
                ← Back to startups
            </Link>

            {/* Company heading */}
            <section className="flex flex-col gap-4">
                <p className="font-mono text-sm uppercase tracking-wider text-[#9fa09d]">
                    {startup.industry} / {startup.stage} / {startup.location}
                </p>

                <h1 className="text-5xl font-bold md:text-7xl">
                    {startup.name}
                </h1>

                <p className="max-w-3xl text-xl text-[#B4B3A8]">
                    {startup.description}
                </p>

                {startup.website && (
                    <a
                        href={startup.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-fit text-[#D4FF3A] hover:underline"
                    >
                        Visit company website ↗
                    </a>
                )}
            </section>

            {/* Company information and actions */}
            <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
                <div className="flex flex-col gap-5 mb-10">
                    {/* Company overview */}
                    <div className="custom-card flex flex-col gap-5">
                        <p className="font-mono text-sm uppercase tracking-wider text-[#9fa09d]">
                            Company overview
                        </p>

                        <div className="grid grid-cols-2 gap-5">
                            <div>
                                <p className="text-sm text-[#9fa09d]">Industry</p>
                                <p className="mt-1 font-semibold">{startup.industry}</p>
                            </div>

                            <div>
                                <p className="text-sm text-[#9fa09d]">Stage</p>
                                <p className="mt-1 font-semibold">{startup.stage}</p>
                            </div>

                            <div>
                                <p className="text-sm text-[#9fa09d]">Team size</p>
                                <p className="mt-1 font-semibold">
                                    {startup.employeeRange}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[#9fa09d]">Location</p>
                                <p className="mt-1 font-semibold">{startup.location}</p>
                            </div>

                            <div>
                                <p className="text-sm text-[#9fa09d]">Hiring status</p>
                                <p className="mt-1 font-semibold">{startup.status}</p>
                            </div>
                        </div>
                    </div>

                    {/* Founders */}
                    <div className="custom-card flex flex-col gap-3">
                        <p className="font-mono text-sm uppercase tracking-wider text-[#9fa09d]">
                            Founders
                        </p>

                        <p className="text-[#B4B3A8]">
                            Founder profiles haven't been added for this company yet.
                            Founder discovery will be available when we build the
                            founder directory.
                        </p>
                    </div>
                </div>

                {/* Outreach panel */}
                <div className="custom-card flex h-fit flex-col gap-4 border-signal">
                    <p className="font-mono text-sm uppercase tracking-wider text-[#D4FF3A]">
                        Reach out
                    </p>

                    <h2 className="text-2xl font-bold">
                        Start a conversation
                    </h2>

                    <p className="text-[#B4B3A8]">
                        Save this company or start preparing a personalized
                        outreach message.
                    </p>

                    <StartupActions startupName={startup.name} />
                </div>
            </section>
        </main>
    );
}

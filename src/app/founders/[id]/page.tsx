import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getFounderById } from "@/features/founders/founder.service";
import FounderActions from "@/features/founders/components/FounderActions";
import AIOutreachAssistant from "@/features/outreach/components/AIOutreachAssistant";

export default function FounderPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense
            fallback={
                <main className="p-8 text-signal">
                    Loading founder profile...
                </main>
            }
        >
            <FounderDetails params={params} />
        </Suspense>
    );
}

async function FounderDetails({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const founder = await getFounderById(id);

    if (!founder) notFound();

    return (
        <main className="space-y-8">
            <Link
                href="/founders"
                className="text-sm text-text-dim hover:text-signal"
            >
                ← Back to founders
            </Link>

            <section className="space-y-3">
                <p className="font-mono text-sm uppercase tracking-wider text-text-dim">
                    Founder profile
                </p>

                <h1 className="text-5xl font-bold">{founder.name}</h1>
                <p className="text-xl text-text-dim">{founder.role}</p>
                <p className="max-w-2xl text-[#B4B3A8]">{founder.bio}</p>
            </section>

            <section className="custom-card space-y-2">
                <h2 className="text-xl font-semibold">Professional details</h2>
                <p>
                    Startup:{" "}
                    <Link
                        href={`/startup/${founder.startupId}`}
                        className="text-signal hover:underline"
                    >
                        {founder.startupName}
                    </Link>
                </p>

                <p>Location: {founder.location}</p>

                {founder.linkedinUrl && (
                    <a
                        href={founder.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-signal hover:underline"
                    >
                        LinkedIn profile ↗
                    </a>
                )}
            </section>
            <div className="flex gap-3">
                <AIOutreachAssistant
                    founderName={founder.name}
                    role={founder.role}
                    startupName={founder.startupName}
                    location={founder.location}
                    founderBio={founder.bio}
                />

                <FounderActions
                    founderId={founder.id}
                    founderName={founder.name}
                    role={founder.role}
                    startupId={founder.startupId}
                    startupName={founder.startupName}
                    location={founder.location}
                />
            </div>
        </main>
    );
}
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getJobById } from "@/features/jobs/job.service";

export default function JobPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense
            fallback={
                <main className="p-8 text-signal">
                    Loading job details...
                </main>
            }
        >
            <JobDetails params={params} />
        </Suspense>
    );
}

async function JobDetails({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const job = await getJobById(id);

    if (!job) notFound();

    return (
        <main className="max-w-5xl space-y-8">
            <Link
                href="/jobs"
                className="text-sm text-text-dim hover:text-signal"
            >
                ← Back to jobs
            </Link>

            <section className="space-y-4">
                <p className="font-mono text-sm uppercase tracking-wider text-text-dim">
                    Job opportunity
                </p>

                <h1 className="text-5xl font-bold">{job.title}</h1>

                <Link
                    href={`/startup/${job.startupId}`}
                    className="text-lg text-signal hover:underline"
                >
                    {job.company} ↗
                </Link>

                <div className="flex flex-wrap gap-3 text-sm text-text-dim">
                    <span>{job.location}</span>
                    <span>·</span>
                    <span>{job.workMode}</span>
                    <span>·</span>
                    <span>{job.employmentType}</span>
                    <span>·</span>
                    <span>{job.experience}</span>
                </div>
            </section>

            <section className="custom-card space-y-4">
                <h2 className="text-2xl font-semibold">About this role</h2>

                <p className="leading-7 text-[#B4B3A8]">
                    {job.description}
                </p>

                <div className="space-y-3 pt-3">
                    <h3 className="font-semibold">Required skills</h3>

                    <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                            <span
                                key={skill}
                                className="rounded-lg bg-[#252620] px-3 py-2 text-sm"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <section className="custom-card space-y-3">
                <h2 className="text-xl font-semibold">Interested in this role?</h2>

                <p className="text-[#B4B3A8]">
                    Explore the startup and connect with its founders to learn more
                    about the opportunity.
                </p>

                <Link
                    href={`/startup/${job.startupId}`}
                    className="inline-flex rounded-xl bg-signal px-5 py-3 font-semibold text-black hover:opacity-90"
                >
                    Explore startup →
                </Link>
            </section>
        </main>
    );
}
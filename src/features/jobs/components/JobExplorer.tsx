"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Job } from "@/types/job";

interface JobExplorerProps {
    jobs: Job[];
}

export default function JobExplorer({ jobs }: JobExplorerProps) {
    const [search, setSearch] = useState("");
    const [workMode, setWorkMode] = useState("all");
    const [employmentType, setEmploymentType] = useState("all");
    const [company, setCompany] = useState("all");

    const companies = useMemo(
        () => [...new Set(jobs.map((job) => job.company))],
        [jobs]
    );

    const filteredJobs = useMemo(() => {
        return jobs.filter((job) => {
            const query = search.toLowerCase();

            const matchesSearch =
                job.title.toLowerCase().includes(query) ||
                job.company.toLowerCase().includes(query) ||
                job.location.toLowerCase().includes(query) ||
                job.skills.some((skill) =>
                    skill.toLowerCase().includes(query)
                );

            const matchesWorkMode =
                workMode === "all" || job.workMode === workMode;

            const matchesEmployment =
                employmentType === "all" ||
                job.employmentType === employmentType;

            const matchesCompany =
                company === "all" || job.company === company;

            return (
                matchesSearch &&
                matchesWorkMode &&
                matchesEmployment &&
                matchesCompany
            );
        });
    }, [jobs, search, workMode, employmentType, company]);

    function clearFilters() {
        setSearch("");
        setWorkMode("all");
        setEmploymentType("all");
        setCompany("all");
    }

    return (
        <main className="space-y-8">
            <section className="space-y-3">
                <p className="font-mono text-sm uppercase tracking-wider text-text-dim">
                    Opportunity discovery
                </p>

                <h1 className="text-5xl font-bold">Startup Jobs</h1>

                <p className="max-w-2xl text-[#B4B3A8]">
                    Discover opportunities at early-stage startups.
                    Find teams where you can make an impact.
                </p>
            </section>

            <section className="custom-card space-y-4">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search roles, companies, skills or locations..."
                    className="w-full rounded-xl border border-[#2A2B26] bg-[#151613] px-4 py-3 outline-none focus:border-signal"
                />

                <div className="grid gap-3 md:grid-cols-3">
                    <select
                        value={workMode}
                        onChange={(e) => setWorkMode(e.target.value)}
                        className="rounded-xl border border-[#2A2B26] bg-[#151613] p-3"
                    >
                        <option value="all">All work modes</option>
                        <option value="remote">Remote</option>
                        <option value="hybrid">Hybrid</option>
                        <option value="onsite">Onsite</option>
                    </select>

                    <select
                        value={employmentType}
                        onChange={(e) => setEmploymentType(e.target.value)}
                        className="rounded-xl border border-[#2A2B26] bg-[#151613] p-3"
                    >
                        <option value="all">All employment types</option>
                        <option value="full-time">Full-time</option>
                        <option value="internship">Internship</option>
                        <option value="contract">Contract</option>
                    </select>

                    <select
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="rounded-xl border border-[#2A2B26] bg-[#151613] p-3"
                    >
                        <option value="all">All companies</option>
                        {companies.map((name) => (
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-sm text-text-dim">
                        {filteredJobs.length} opportunities found
                    </p>

                    <button
                        onClick={clearFilters}
                        className="text-sm text-signal hover:underline"
                    >
                        Clear filters
                    </button>
                </div>
            </section>

            <section className="grid gap-4">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map((job) => (
                        <article
                            key={job.id}
                            className="custom-card space-y-4 transition-colors hover:border-signal"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-semibold">
                                        {job.title}
                                    </h2>

                                    <Link
                                        href={`/startup/${job.startupId}`}
                                        className="text-signal hover:underline"
                                    >
                                        {job.company}
                                    </Link>
                                </div>

                                <span className="rounded-full border border-[#44453E] px-3 py-1 text-xs">
                                    {job.employmentType}
                                </span>
                            </div>

                            <p className="text-[#B4B3A8]">
                                {job.description}
                            </p>

                            <div className="flex flex-wrap gap-2 text-sm text-text-dim">
                                <span>{job.location}</span>
                                <span>·</span>
                                <span>{job.workMode}</span>
                                <span>·</span>
                                <span>{job.experience}</span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {job.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-lg bg-[#252620] px-3 py-1 text-xs"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                            <Link
                                href={`/jobs/${job.id}`}
                                className="inline-flex text-sm font-semibold text-signal hover:underline"
                            >
                                View job details →
                            </Link>
                        </article>
                    ))
                ) : (
                    <div className="custom-card py-12 text-center">
                        <h2 className="text-xl font-semibold">
                            No jobs found
                        </h2>
                        <p className="mt-2 text-text-dim">
                            Try changing your search or filters.
                        </p>
                    </div>
                )}
            </section>
        </main>
    );
}
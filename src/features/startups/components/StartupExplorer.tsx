"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Startup, StartupStage } from "@/types/startup";

type Props = {
    startups: Startup[];
};

export default function StartupExplorer({ startups }: Props) {
    const [search, setSearch] = useState("");
    const [industry, setIndustry] = useState("all");
    const [stage, setStage] = useState("all");
    const [sort, setSort] = useState("name-asc");

    const industries = useMemo(
        () => [...new Set(startups.map((startup) => startup.industry))].sort(),
        [startups]
    );

    const filteredStartups = useMemo(() => {
        const query = search.toLowerCase().trim();

        const results = startups.filter((startup) => {
            const matchesSearch = [
                startup.name,
                startup.description,
                startup.industry,
                startup.location,
            ]
                .join(" ")
                .toLowerCase()
                .includes(query);

            const matchesIndustry =
                industry === "all" || startup.industry === industry;

            const matchesStage =
                stage === "all" || startup.stage === stage;

            return matchesSearch && matchesIndustry && matchesStage;
        });

        return [...results].sort((a, b) => {
            if (sort === "name-desc") {
                return b.name.localeCompare(a.name);
            }

            return a.name.localeCompare(b.name);
        });
    }, [startups, search, industry, stage, sort]);

    function clearFilters() {
        setSearch("");
        setIndustry("all");
        setStage("all");
        setSort("name-asc");
    }

    return (
        <div className="flex flex-col gap-6">
            {/* Search and filters */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search startups..."
                    className="rounded-xl border border-[#2A2B26] bg-[#151613] px-4 py-3 outline-none focus:border-[#D4FF3A] md:col-span-2"
                />

                <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="rounded-xl border border-[#2A2B26] bg-[#151613] px-3 py-3"
                >
                    <option value="all">All industries</option>
                    {industries.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value)}
                    className="rounded-xl border border-[#2A2B26] bg-[#151613] px-3 py-3"
                >
                    <option value="all">All stages</option>
                    {(["idea", "pre-seed", "seed", "series-a"] as StartupStage[]).map(
                        (item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        )
                    )}
                </select>
            </div>

            {/* Results toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#9fa09d]">
                    Showing <span className="text-white">{filteredStartups.length}</span>{" "}
                    of {startups.length} startups
                </p>

                <div className="flex items-center gap-3">
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="rounded-lg border border-[#2A2B26] bg-[#151613] px-3 py-2 text-sm"
                        aria-label="Sort startups"
                    >
                        <option value="name-asc">Name: A–Z</option>
                        <option value="name-desc">Name: Z–A</option>
                    </select>

                    <button
                        type="button"
                        onClick={clearFilters}
                        className="text-sm text-[#D4FF3A] hover:underline"
                    >
                        Clear filters
                    </button>
                </div>
            </div>

            {/* Startup cards */}
            {filteredStartups.length > 0 ? (
                <div className="flex flex-wrap gap-4">
                    {filteredStartups.map((startup) => (
                        <Link
                            href={`/startup/${startup.id}`}
                            key={startup.id}
                            className="custom-card flex min-h-50 w-full flex-col justify-center gap-3 hover:border-signal sm:w-90"
                        >
                            <p className="font-mono text-sm tracking-[0.08em] text-signal">
                                {startup.industry} / {startup.stage}
                            </p>

                            <h2 className="text-2xl font-bold text-[#D4FF3A]">
                                {startup.name}
                            </h2>

                            <p className="text-[#B4B3A8]">{startup.description}</p>

                            <div className="flex flex-wrap gap-3">
                                <span className="rounded-4xl border border-[#2F3029] px-2 py-1 text-sm text-[#C9C8BE]">
                                    {startup.location}
                                </span>

                                <span className="rounded-4xl border border-[#2F3029] px-2 py-1 text-sm text-[#C9C8BE]">
                                    {startup.status}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="rounded-xl border border-[#2A2B26] bg-[#151613] p-10 text-center">
                    <h2 className="text-xl font-semibold">No startups found</h2>
                    <p className="mt-2 text-sm text-[#9fa09d]">
                        Try changing your search or filters.
                    </p>
                    <button
                        onClick={clearFilters}
                        className="mt-4 text-sm text-[#D4FF3A] hover:underline"
                    >
                        Clear all filters
                    </button>
                </div>
            )}
        </div>
    );
}
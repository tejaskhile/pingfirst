"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Founder } from "@/types/founder";

export default function FounderExplorer({ founders }: { founders: Founder[] }) {
    const [search, setSearch] = useState("");
    const [company, setCompany] = useState("all");

    const companies = useMemo(
        () => [...new Set(founders.map((founder) => founder.startupName))].sort(),
        [founders],
    );

    const filteredFounders = useMemo(() => {
        const query = search.toLowerCase().trim();

        return founders.filter((founder) => {
            const matchesSearch = [
                founder.name,
                founder.role,
                founder.startupName,
                founder.location,
                founder.bio,
            ]
                .join(" ")
                .toLowerCase()
                .includes(query);

            const matchesCompany =
                company === "all" || founder.startupName === company;

            return matchesSearch && matchesCompany;
        });
    }, [founders, search, company]);

    return (
        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search founders, roles, locations..."
                    className="rounded-xl border border-[#2A2B26] bg-[#151613] px-4 py-3 outline-none focus:border-[#D4FF3A] md:col-span-2"
                />

                <select
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    className="rounded-xl border border-[#2A2B26] bg-[#151613] px-4 py-3"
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
                <p className="text-sm text-[#9fa09d]">
                    Showing {filteredFounders.length} of {founders.length} founders
                </p>

                <button
                    type="button"
                    onClick={() => {
                        setSearch("");
                        setCompany("all");
                    }}
                    className="text-sm text-[#D4FF3A] hover:underline"
                >
                    Clear filters
                </button>
            </div>

            {filteredFounders.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {filteredFounders.map((founder) => (
                        <article
                            key={founder.id}
                            className="custom-card flex flex-col gap-4"
                        >
                            <div>
                                <p className="font-mono text-xs uppercase tracking-wider text-[#D4FF3A]">
                                    {founder.role}
                                </p>

                                <h2 className="mt-2 text-2xl font-bold">{founder.name}</h2>

                                <p className="mt-1 text-sm text-[#9fa09d]">
                                    {founder.startupName}
                                </p>
                            </div>

                            <p className="text-sm leading-relaxed text-[#B4B3A8]">
                                {founder.bio}
                            </p>

                            <div className="mt-auto flex items-center justify-between border-t border-[#2A2B26] pt-3">
                                <span className="text-xs text-[#9fa09d]">
                                    {founder.location}
                                </span>
                                <div className="flex gap-4">
                                    <Link
                                        href={`/startup/${founder.startupId}`}
                                        className="text-sm text-[#D4FF3A] hover:underline"
                                    >
                                        View company →
                                    </Link>
                                    <Link
                                        href={`/founders/${founder.id}`}
                                        className="text-sm text-[#D4FF3A] hover:underline"
                                    >
                                        View profile →
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="rounded-xl border border-[#2A2B26] bg-[#151613] p-10 text-center">
                    <h2 className="text-xl font-semibold">No founders found</h2>
                    <p className="mt-2 text-sm text-[#9fa09d]">
                        Try another name or company.
                    </p>
                </div>
            )}
        </div>
    );
}

"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { seedOutreach } from "@/features/outreach/data/seed-outreach";
import type {
    OutreachLead,
    OutreachStage,
} from "@/types/outreach";

const stages: { value: OutreachStage; label: string }[] = [
    { value: "not-contacted", label: "Not Contacted" },
    { value: "contacted", label: "Contacted" },
    { value: "replied", label: "Replied" },
    { value: "meeting", label: "Meeting" },
    { value: "closed", label: "Closed" },
];

const STORAGE_KEY = "pingfirst-outreach";

export default function OutreachBoard() {
    const [leads, setLeads] = useState<OutreachLead[]>([]);
    const [search, setSearch] = useState("");
    const [isLoaded, setIsLoaded] = useState(false);

    // Load records from browser storage.
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                setLeads(JSON.parse(saved) as OutreachLead[]);
            } else {
                setLeads(seedOutreach);
            }
        } catch {
            setLeads(seedOutreach);
        }

        setIsLoaded(true);
    }, []);

    // Save changes after initial loading.
    useEffect(() => {
        if (!isLoaded) return;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    }, [leads, isLoaded]);

    const filteredLeads = useMemo(() => {
        const query = search.toLowerCase();

        return leads.filter(
            (lead) =>
                lead.founderName.toLowerCase().includes(query) ||
                lead.startupName.toLowerCase().includes(query) ||
                lead.location.toLowerCase().includes(query)
        );
    }, [leads, search]);

    function updateLead(
        id: string,
        updates: Partial<OutreachLead>
    ) {
        setLeads((current) =>
            current.map((lead) =>
                lead.id === id
                    ? {
                        ...lead,
                        ...updates,
                        updatedAt: new Date().toISOString(),
                    }
                    : lead
            )
        );
    }
    function deleteLead(id: string) {
        const confirmed = window.confirm(
            "Are you sure you want to remove this lead from your pipeline?"
        );

        if (!confirmed) return;

        setLeads((current) =>
            current.filter((lead) => lead.id !== id)
        );
    }

    if (!isLoaded) {
        return <p className="text-text-dim">Loading outreach pipeline...</p>;
    }

    return (
        <main className="space-y-8">
            <section className="space-y-3">
                <p className="font-mono text-sm uppercase tracking-wider text-text-dim">
                    Relationship management
                </p>

                <h1 className="text-5xl font-bold">Outreach Pipeline</h1>

                <p className="max-w-2xl text-[#B4B3A8]">
                    Track founders, manage conversations, and keep every
                    opportunity organized.
                </p>
            </section>

            <section className="custom-card space-y-3">
                <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search founders, startups or locations..."
                    className="w-full rounded-xl border border-[#2A2B26] bg-[#151613] px-4 py-3 outline-none focus:border-signal"
                />

                <div className="flex flex-wrap gap-5 text-sm text-text-dim">
                    <span>{leads.length} total leads</span>
                    <span>
                        {leads.filter((lead) => lead.stage === "meeting").length} meetings
                    </span>
                    <span>
                        {leads.filter((lead) => lead.stage === "replied").length} replies
                    </span>
                </div>
            </section>

            <section className="grid gap-4 xl:grid-cols-5">
                {stages.map((stage) => {
                    const stageLeads = filteredLeads.filter(
                        (lead) => lead.stage === stage.value
                    );

                    return (
                        <div
                            key={stage.value}
                            className="min-w-0 space-y-4 rounded-xl border border-[#2A2B26] bg-[#151613] p-3"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <h2 className="text-sm font-semibold">
                                    {stage.label}
                                </h2>

                                <span className="rounded-full bg-[#252620] px-2 py-1 text-xs text-text-dim">
                                    {stageLeads.length}
                                </span>
                            </div>

                            {stageLeads.length === 0 && (
                                <p className="py-5 text-center text-xs text-text-dim">
                                    No leads here
                                </p>
                            )}

                            {stageLeads.map((lead) => (
                                <article
                                    key={lead.id}
                                    className="space-y-3 rounded-xl border border-[#34352E] bg-[#1C1D19] p-3"
                                >
                                    <div className="space-y-1">
                                        <Link
                                            href={`/founders/${lead.founderId}`}
                                            className="font-semibold hover:text-signal"
                                        >
                                            {lead.founderName}
                                        </Link>

                                        <p className="text-xs text-text-dim">
                                            {lead.role}
                                        </p>

                                        <Link
                                            href={`/startup/${lead.startupId}`}
                                            className="text-sm text-signal hover:underline"
                                        >
                                            {lead.startupName}
                                        </Link>

                                        <p className="text-xs text-text-dim">
                                            {lead.location}
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs text-text-dim">
                                            Move to stage
                                        </label>

                                        <select
                                            value={lead.stage}
                                            onChange={(event) =>
                                                updateLead(lead.id, {
                                                    stage: event.target.value as OutreachStage,
                                                })
                                            }
                                            className="w-full rounded-lg border border-[#34352E] bg-[#151613] p-2 text-xs"
                                        >
                                            {stages.map((option) => (
                                                <option
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs text-text-dim">
                                            Notes
                                        </label>

                                        <textarea
                                            value={lead.notes}
                                            onChange={(event) =>
                                                updateLead(lead.id, {
                                                    notes: event.target.value,
                                                })
                                            }
                                            placeholder="Add conversation notes..."
                                            rows={3}
                                            className="w-full resize-y rounded-lg border border-[#34352E] bg-[#151613] p-2 text-xs outline-none focus:border-signal"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => deleteLead(lead.id)}
                                            className="w-full rounded-lg border border-red-900/50 px-3 py-2 text-xs text-red-400 transition-colors hover:border-red-500 hover:bg-red-500/10"
                                        >
                                            Remove from pipeline
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    );
                })}
            </section>
        </main>
    );
}
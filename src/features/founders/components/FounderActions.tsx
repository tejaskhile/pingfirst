"use client";

import { useState } from "react";

import { seedOutreach } from "@/features/outreach/data/seed-outreach";
import type { OutreachLead } from "@/types/outreach";

interface FounderActionsProps {
    founderId: string;
    founderName: string;
    role: string;
    startupId: string;
    startupName: string;
    location: string;
}

const STORAGE_KEY = "pingfirst-outreach";

export default function FounderActions({
    founderId,
    founderName,
    role,
    startupId,
    startupName,
    location,
}: FounderActionsProps) {
    const [status, setStatus] = useState("");

    function addToPipeline() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            let leads: OutreachLead[] = seedOutreach;

            if (saved) {
                try {
                    leads = JSON.parse(saved) as OutreachLead[];

                    if (!Array.isArray(leads)) {
                        leads = seedOutreach;
                    }
                } catch {
                    leads = seedOutreach;
                }
            }

            const alreadyExists = leads.some(
                (lead) => lead.founderId === founderId
            );

            if (alreadyExists) {
                setStatus("This founder is already in your pipeline.");
                return;
            }

            const newLead: OutreachLead = {
                id: `lead-${crypto.randomUUID()}`,
                founderId,
                founderName,
                role,
                startupId,
                startupName,
                location,
                stage: "not-contacted",
                notes: "",
                updatedAt: new Date().toISOString(),
            };

            const updatedLeads = [...leads, newLead];

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedLeads)
            );

            setStatus("Founder successfully added to your pipeline!");
        } catch {
            setStatus("Could not save this founder. Please try again.");
        }
    }

    return (
        <section className="custom-card max-w-2xl space-y-4 border-signal">
            <p className="font-mono text-sm uppercase tracking-wider text-signal">
                Founder outreach
            </p>

            <h2 className="text-2xl font-bold">
                Build a relationship
            </h2>

            <p className="text-[#B4B3A8]">
                Add {founderName} to your outreach pipeline to track
                conversations and follow-ups.
            </p>

            <button
                onClick={addToPipeline}
                className="w-full rounded-xl bg-signal px-5 py-3 font-semibold text-black hover:opacity-90"
            >
                Add to Pipeline →
            </button>

            {status && (
                <p aria-live="polite" className="text-sm text-text-dim">
                    {status}
                </p>
            )}
        </section>
    );
}
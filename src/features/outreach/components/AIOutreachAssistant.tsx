"use client";

import { useState } from "react";

interface AIOutreachAssistantProps {
    founderName: string;
    role: string;
    startupName: string;
    location: string;
    founderBio: string;
}

export default function AIOutreachAssistant({
    founderName,
    role,
    startupName,
    location,
    founderBio,
}: AIOutreachAssistantProps) {
    const [goal, setGoal] = useState("job-opportunity");
    const [tone, setTone] = useState("professional");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function generateMessage() {
        setLoading(true);
        setError("");
        setMessage("");

        try {
            const response = await fetch("/api/ai/outreach", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    founderName,
                    role,
                    startupName,
                    location,
                    founderBio,
                    goal,
                    tone,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Something went wrong.");
            }

            setMessage(data.message);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to generate message."
            );
        } finally {
            setLoading(false);
        }
    }

    async function copyMessage() {
        try {
            await navigator.clipboard.writeText(message);
        } catch {
            setError("Unable to copy. Please copy the message manually.");
        }
    }

    return (
        <section className="custom-card max-w-3xl space-y-5">
            <div>
                <p className="font-mono text-sm uppercase tracking-wider text-signal">
                    Pingfirst AI
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                    Outreach Assistant
                </h2>

                <p className="mt-2 text-sm text-text-dim">
                    Generate a personalized introduction to {founderName}.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <label className="text-sm text-text-dim">
                        Outreach goal
                    </label>

                    <select
                        value={goal}
                        onChange={(event) => setGoal(event.target.value)}
                        className="w-full rounded-xl border border-[#34352E] bg-[#151613] p-3"
                    >
                        <option value="job-opportunity">Explore a job opportunity</option>
                        <option value="networking">Professional networking</option>
                        <option value="product-feedback">Discuss their product</option>
                        <option value="partnership">Explore a partnership</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm text-text-dim">
                        Message tone
                    </label>

                    <select
                        value={tone}
                        onChange={(event) => setTone(event.target.value)}
                        className="w-full rounded-xl border border-[#34352E] bg-[#151613] p-3"
                    >
                        <option value="professional">Professional</option>
                        <option value="friendly">Friendly</option>
                        <option value="casual">Casual</option>
                    </select>
                </div>
            </div>

            <button
                onClick={generateMessage}
                disabled={loading}
                className="w-full rounded-xl bg-signal px-5 py-3 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-50"
            >
                {loading ? "Generating message..." : "Generate with AI →"}
            </button>

            {error && (
                <p role="alert" className="text-sm text-red-400">
                    {error}
                </p>
            )}

            {message && (
                <div className="space-y-3">
                    <label className="text-sm font-semibold">
                        Generated message — edit before sending
                    </label>

                    <textarea
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        rows={9}
                        className="w-full rounded-xl border border-[#34352E] bg-[#151613] p-4 leading-7 outline-none focus:border-signal"
                    />

                    <button
                        onClick={copyMessage}
                        className="rounded-xl border border-[#44453E] px-4 py-2 text-sm hover:border-signal"
                    >
                        Copy message
                    </button>
                </div>
            )}
        </section>
    );
}
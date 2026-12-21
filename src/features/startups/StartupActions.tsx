
"use client";

import { useState } from "react";

export default function StartupActions({
    startupName,
}: {
    startupName: string;
}) {
    const [saved, setSaved] = useState(false);
    const [showDraft, setShowDraft] = useState(false);
    const [message, setMessage] = useState("");

    return (
        <div className="flex flex-col gap-3">
            <button
                type="button"
                onClick={() => setShowDraft((current) => !current)}
                className="w-full rounded-xl bg-[#D4FF3A] py-3 font-semibold text-black hover:opacity-90"
            >
                {showDraft ? "Close draft" : "Write a note"}
            </button>

            {showDraft && (
                <div className="flex flex-col gap-2">
                    <label className="text-sm text-[#B4B3A8]">
                        Outreach draft for {startupName}
                    </label>

                    <textarea
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder={`Hi, I came across ${startupName} and wanted to connect...`}
                        rows={5}
                        className="w-full resize-y rounded-xl border border-[#2A2B26] bg-[#151613] p-3 text-sm outline-none focus:border-[#D4FF3A]"
                    />

                    <p className="text-xs text-[#9fa09d]">
                        This is a temporary draft. It isn't sent or saved to a database.
                    </p>
                </div>
            )}

            <button
                type="button"
                onClick={() => setSaved((current) => !current)}
                className="w-full rounded-xl border border-[#2A2B26] bg-[#25261F] py-3 font-semibold text-white hover:border-[#D4FF3A]"
            >
                {saved ? "✓ Saved (temporary)" : "☆ Save startup"}
            </button>

            {saved && (
                <p className="text-xs text-[#9fa09d]">
                    This selection is temporary and will reset when the page reloads.
                </p>
            )}
        </div>
    );
}

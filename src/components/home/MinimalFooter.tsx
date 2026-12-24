"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PROFILE_IDENTITY } from "@/data/profile";

export function MinimalFooter() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE_IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE_IDENTITY.email}`;
    }
  }

  return (
    <footer className="mt-20 border-t border-gray-200 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="cursor-pointer font-mono text-xs text-gray-700 transition-colors hover:text-[#0055FF]"
          >
            {PROFILE_IDENTITY.email}
          </button>
          {copied && (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#F5F6F8] px-2 py-0.5 font-mono text-[11px] text-[#0055FF]">
              <Check className="h-3 w-3" strokeWidth={1.75} />
              Copied
            </span>
          )}
        </div>
        <span className="font-mono tabular-nums">© 2026</span>
      </div>
    </footer>
  );
}

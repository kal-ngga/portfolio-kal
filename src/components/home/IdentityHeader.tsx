"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { ChevronDown, Download, FileText, Mail } from "lucide-react";
import { PROFILE_IDENTITY, ROLE_HERO_COPY } from "@/data/profile";
import {
  CV_DOCUMENTS,
  ROLE_OPTIONS,
  getRoleMeta,
  type RoleTrack,
} from "@/lib/roles";

interface IdentityHeaderProps {
  activeRole: RoleTrack;
}

export function IdentityHeader({ activeRole }: IdentityHeaderProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleMeta = getRoleMeta(activeRole);
  const heroCopy = ROLE_HERO_COPY[activeRole];

  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCvMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setCvMenuOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleRoleChange(nextRole: RoleTrack) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextRole === "all") {
      params.delete("role");
    } else {
      params.set("role", nextRole);
    }
    const query = params.toString();
    router.replace(query ? `/?${query}` : "/", { scroll: false });
  }

  function triggerCommandPalette() {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  }

  return (
    <header className="w-full pt-8 sm:pt-12">
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-4 text-xs text-gray-500">
        <span>{PROFILE_IDENTITY.location}</span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tabular-nums">
            {PROFILE_IDENTITY.updatedLabel}
          </span>
          <button
            type="button"
            onClick={triggerCommandPalette}
            aria-label="Open command palette"
            className="inline-flex h-6 cursor-pointer items-center rounded-md border border-gray-200 bg-[#F5F6F8] px-1.5 font-mono text-[11px] text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900"
          >
            ⌘K
          </button>
        </div>
      </div>

      {/* Compact Identity Hero */}
      <div className="mt-10 sm:mt-14">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="max-w-xl">
            <h1 className="heading-display text-[28px] font-semibold leading-tight text-gray-900 sm:text-[32px]">
              {PROFILE_IDENTITY.shortName}
            </h1>
            <motion.div
              key={activeRole}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mt-1.5 text-sm font-medium text-gray-700">
                {heroCopy.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {heroCopy.statement}
              </p>
            </motion.div>
          </div>

          {/* Primary Solid #0055FF Download CV Button + 3-Version Dropdown */}
          <div ref={dropdownRef} className="relative shrink-0">
            <div className="inline-flex items-center overflow-hidden rounded-lg bg-[#0055FF] text-white">
              <a
                href={roleMeta.cvPath}
                download={roleMeta.cvFilename}
                className="inline-flex h-9 items-center gap-2 px-3.5 text-xs font-medium transition-colors hover:bg-[#0044CC]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{roleMeta.cvButtonLabel}</span>
              </a>
              <button
                type="button"
                onClick={() => setCvMenuOpen((prev) => !prev)}
                aria-expanded={cvMenuOpen}
                aria-haspopup="menu"
                aria-label="Choose CV track PDF"
                className="inline-flex h-9 w-8 cursor-pointer items-center justify-center border-l border-white/20 transition-colors hover:bg-[#0044CC]"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    cvMenuOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            </div>

            {cvMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-[calc(100%+8px)] z-40 w-72 overflow-hidden rounded-xl border border-gray-200 bg-white sm:left-auto sm:right-0"
              >
                <div className="border-b border-gray-200 bg-[#F5F6F8] px-3.5 py-2 text-[11px] font-medium text-gray-600">
                  Tailored Resume Versions (PDF)
                </div>
                <div className="divide-y divide-gray-100">
                  {CV_DOCUMENTS.map((doc) => {
                    const isActive =
                      activeRole === doc.role ||
                      (activeRole === "all" && doc.role === "swe");
                    return (
                      <a
                        key={doc.role}
                        href={doc.path}
                        download={doc.filename}
                        role="menuitem"
                        onClick={() => setCvMenuOpen(false)}
                        className="flex items-start justify-between gap-3 px-3.5 py-2.5 transition-colors hover:bg-[#F5F6F8]"
                      >
                        <div className="flex items-start gap-2.5">
                          <FileText
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0055FF]"
                            strokeWidth={1.5}
                          />
                          <div className="flex flex-col">
                            <span className="text-xs font-medium text-gray-900">
                              {doc.title}
                            </span>
                            <span className="mt-0.5 font-mono text-[11px] text-gray-500">
                              {doc.filename}
                            </span>
                          </div>
                        </div>
                        {isActive && (
                          <span className="shrink-0 font-mono text-[10px] font-medium text-[#0055FF]">
                            Active
                          </span>
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Underline Navigation Tab Bar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200">
        <nav
          aria-label="Recruiter Lens"
          className="-mb-px flex items-center gap-4 overflow-x-auto sm:gap-7"
        >
          {ROLE_OPTIONS.map((option) => {
            const isActive = option.id === activeRole;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleRoleChange(option.id)}
                aria-pressed={isActive}
                className={`relative shrink-0 cursor-pointer pb-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-gray-900"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <span>{option.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="role-underline"
                    transition={{
                      duration: 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0055FF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 pb-3 text-gray-500">
          <a
            href={PROFILE_IDENTITY.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-gray-900"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href={PROFILE_IDENTITY.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-gray-900"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href={`mailto:${PROFILE_IDENTITY.email}`}
            aria-label="Email"
            className="transition-colors hover:text-gray-900"
          >
            <Mail className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </header>
  );
}

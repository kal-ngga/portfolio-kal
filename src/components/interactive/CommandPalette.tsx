"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FolderGit2,
  Layers,
  Search,
} from "lucide-react";
import { PROFILE_IDENTITY } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { CV_DOCUMENTS, ROLE_OPTIONS } from "@/lib/roles";

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }

    function onCustomOpen() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  if (!open) return null;

  function navigate(href: string) {
    setOpen(false);
    router.push(href);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE_IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } catch {
      window.location.href = `mailto:${PROFILE_IDENTITY.email}`;
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-gray-900/25 px-4 pt-[12vh]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-gray-200 bg-white"
      >
        <Command label="Portfolio Command Menu" className="w-full">
          <div className="flex items-center gap-2.5 border-b border-gray-200 px-4 py-3">
            <Search className="h-4 w-4 text-gray-400" strokeWidth={1.5} />
            <Command.Input
              autoFocus
              placeholder="Jump to project, switch track, or filter by stack (e.g. PyTorch, Laravel)..."
              className="w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
            <span className="rounded border border-gray-200 bg-[#F5F6F8] px-1.5 py-0.5 font-mono text-[10px] text-gray-500">
              ESC
            </span>
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-xs text-gray-500">
              No matching projects or actions found.
            </Command.Empty>

            {/* Recruiter Lens Switching */}
            <Command.Group
              heading="Switch Recruiter Lens"
              className="px-2 py-1.5 text-[11px] font-medium text-gray-400"
            >
              {ROLE_OPTIONS.map((role) => (
                <Command.Item
                  key={role.id}
                  value={`role ${role.label} ${role.trackName}`}
                  onSelect={() =>
                    navigate(role.id === "all" ? "/" : `/?role=${role.id}`)
                  }
                  className="mt-0.5 flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm text-gray-800 aria-selected:bg-[#F5F6F8] aria-selected:text-[#0055FF]"
                >
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-3.5 w-3.5 text-gray-400" strokeWidth={1.5} />
                    <span>{role.label}</span>
                  </div>
                  <span className="font-mono text-[11px] text-gray-400">
                    {role.id === "all" ? "/" : `/?role=${role.id}`}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* All 9 Projects (searchable by name, role & tech stack) */}
            <Command.Group
              heading="Projects (Search by Name or Stack)"
              className="mt-2 px-2 py-1.5 text-[11px] font-medium text-gray-400"
            >
              {PROJECTS.map((project) => (
                <Command.Item
                  key={project.slug}
                  value={`${project.name} ${project.trackLabel} ${project.stack.join(" ")}`}
                  onSelect={() => navigate(`/work/${project.slug}`)}
                  className="mt-0.5 flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm text-gray-800 aria-selected:bg-[#F5F6F8] aria-selected:text-[#0055FF]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{ backgroundColor: project.themeColor }}
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                    />
                    <span className="truncate font-medium">
                      {project.shortName}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-gray-400">
                    {project.shortMetric}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Quick Actions & CV Downloads */}
            <Command.Group
              heading="Quick Actions & Resumes"
              className="mt-2 px-2 py-1.5 text-[11px] font-medium text-gray-400"
            >
              <Command.Item
                value="copy email contact kalingga"
                onSelect={copyEmail}
                className="mt-0.5 flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm text-gray-800 aria-selected:bg-[#F5F6F8] aria-selected:text-[#0055FF]"
              >
                <div className="flex items-center gap-2.5">
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#0055FF]" strokeWidth={1.5} />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-gray-400" strokeWidth={1.5} />
                  )}
                  <span>{copied ? "Email Copied" : "Copy Email Address"}</span>
                </div>
                <span className="font-mono text-[11px] text-gray-400">
                  {PROFILE_IDENTITY.email}
                </span>
              </Command.Item>

              {CV_DOCUMENTS.map((doc) => (
                <Command.Item
                  key={doc.role}
                  value={`download cv resume pdf ${doc.title} ${doc.trackCode}`}
                  onSelect={() => {
                    const a = document.createElement("a");
                    a.href = doc.path;
                    a.download = doc.filename;
                    a.click();
                    setOpen(false);
                  }}
                  className="mt-0.5 flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm text-gray-800 aria-selected:bg-[#F5F6F8] aria-selected:text-[#0055FF]"
                >
                  <div className="flex items-center gap-2.5">
                    <Download className="h-3.5 w-3.5 text-gray-400" strokeWidth={1.5} />
                    <span>Download CV — {doc.trackCode}</span>
                  </div>
                  <span className="font-mono text-[11px] text-gray-400">
                    PDF
                  </span>
                </Command.Item>
              ))}

              <Command.Item
                value="github profile repositories"
                onSelect={() => {
                  window.open(PROFILE_IDENTITY.github, "_blank", "noopener,noreferrer");
                  setOpen(false);
                }}
                className="mt-0.5 flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm text-gray-800 aria-selected:bg-[#F5F6F8] aria-selected:text-[#0055FF]"
              >
                <div className="flex items-center gap-2.5">
                  <FolderGit2 className="h-3.5 w-3.5 text-gray-400" strokeWidth={1.5} />
                  <span>Open GitHub</span>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-gray-400" strokeWidth={1.5} />
              </Command.Item>

              <Command.Item
                value="linkedin profile network"
                onSelect={() => {
                  window.open(PROFILE_IDENTITY.linkedin, "_blank", "noopener,noreferrer");
                  setOpen(false);
                }}
                className="mt-0.5 flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm text-gray-800 aria-selected:bg-[#F5F6F8] aria-selected:text-[#0055FF]"
              >
                <div className="flex items-center gap-2.5">
                  <ArrowUpRight className="h-3.5 w-3.5 text-gray-400" strokeWidth={1.5} />
                  <span>Open LinkedIn</span>
                </div>
                <span className="font-mono text-[11px] text-gray-400">
                  kalinggarafif
                </span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

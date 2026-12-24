"use client";

import type { MouseEvent } from "react";
import {
  ArrowUpRight,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  ShieldCheck,
} from "lucide-react";
import { useProjectTransition } from "@/components/transitions/TransitionContext";
import type { ProjectRecord } from "@/data/projects";
import type { RoleTrack } from "@/lib/roles";

interface SupportingListProps {
  projects: readonly ProjectRecord[];
  activeRole: RoleTrack;
}

function ProjectIcon({ slug }: { slug: string }) {
  const props = { className: "h-4 w-4 text-gray-500", strokeWidth: 1.5 };
  switch (slug) {
    case "hotel-dwbi":
      return <Database {...props} />;
    case "waste-classifier":
    case "careerfit-ai":
      return <Cpu {...props} />;
    case "restaurant-pos-ha":
      return <Server {...props} />;
    case "telkom-soe-edm":
      return <ShieldCheck {...props} />;
    case "ditjenpas-togaf":
      return <Layers {...props} />;
    default:
      return <Globe {...props} />;
  }
}

export function SupportingList({
  projects,
  activeRole,
}: SupportingListProps) {
  const { startProjectTransition } = useProjectTransition();
  const roleQuery = activeRole === "all" ? "" : `?role=${activeRole}`;

  if (projects.length === 0) return null;

  function handleRowClick(
    event: MouseEvent<HTMLButtonElement>,
    project: ProjectRecord
  ) {
    const rect = event.currentTarget.getBoundingClientRect();
    startProjectTransition({
      slug: project.slug,
      name: project.name,
      wordmark: project.wordmark,
      slashMeta: project.slashMeta,
      themeColor: project.themeColor,
      roleQuery,
      rect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
    });
  }

  return (
    <section aria-label="More Projects" className="pt-16">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-900">More Work</h2>
        <span className="font-mono text-xs text-gray-500 tabular-nums">
          {projects.length} projects
        </span>
      </div>

      <div className="divide-y divide-gray-200 border-y border-gray-200">
        {projects.map((project) => (
          <button
            key={project.slug}
            type="button"
            onClick={(e) => handleRowClick(e, project)}
            className="group flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left transition-colors hover:bg-[#F5F6F8]/70 sm:px-2"
          >
            <div className="flex min-w-0 items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-[#F5F6F8]">
                <ProjectIcon slug={project.slug} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="text-sm font-medium text-gray-900 transition-colors group-hover:text-[#0055FF]">
                    {project.shortName}
                  </h3>
                  <span className="text-xs text-gray-500">{project.role}</span>
                </div>
                <p className="mt-0.5 line-clamp-1 text-xs text-gray-600">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 pt-0.5">
              <span className="hidden font-mono text-xs text-gray-600 tabular-nums sm:inline">
                {project.shortMetric}
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-gray-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0055FF]"
                strokeWidth={1.5}
              />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

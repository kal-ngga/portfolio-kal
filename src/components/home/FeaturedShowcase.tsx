"use client";

import type { MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectVisualCover } from "./ProjectVisualCover";
import { useProjectTransition } from "@/components/transitions/TransitionContext";
import type { ProjectRecord } from "@/data/projects";
import type { RoleTrack } from "@/lib/roles";

interface FeaturedShowcaseProps {
  projects: readonly ProjectRecord[];
  activeRole: RoleTrack;
}

export function FeaturedShowcase({
  projects,
  activeRole,
}: FeaturedShowcaseProps) {
  const { startProjectTransition } = useProjectTransition();
  const roleQuery = activeRole === "all" ? "" : `?role=${activeRole}`;

  function handleCardClick(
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
    <section id="projects" aria-label="Featured Projects" className="pt-10">
      <div className="space-y-8">
        {projects.map((project) => (
          <article key={project.slug} className="w-full">
            <button
              type="button"
              onClick={(e) => handleCardClick(e, project)}
              aria-label={`Open ${project.name} case study`}
              className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-[#F5F6F8] text-left focus:outline-none md:aspect-[16/8.5]"
            >
              {/* Resting State: Clean Artwork Cover */}
              <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                <ProjectVisualCover project={project} />
              </div>

              {/* Desktop Hover State: Signature Brand Color Overlay + Dot Matrix */}
              <div
                style={{ backgroundColor: project.themeColor }}
                className="bg-dot-matrix-dark pointer-events-none absolute inset-0 hidden flex-col justify-between p-8 opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100 md:flex md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.14em] text-white/90">
                    {project.wordmark}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </div>

                <div>
                  <h2 className="heading-display max-w-2xl text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    {project.name}
                  </h2>
                  <p className="mt-3 font-mono text-xs text-blue-50/85">
                    {project.slashMeta}
                  </p>
                </div>
              </div>
            </button>

            {/* Mobile / Touch Metadata Directly Below Visual Card */}
            <div className="mt-3 flex items-baseline justify-between gap-3 md:hidden">
              <div>
                <h2 className="text-base font-semibold tracking-tight text-gray-900">
                  {project.shortName}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-gray-500">
                  {project.slashMeta}
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-gray-400"
                strokeWidth={1.5}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

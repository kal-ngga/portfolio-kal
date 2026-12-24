"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { useProjectTransition } from "@/components/transitions/TransitionContext";
import type { ProjectRecord } from "@/data/projects";
import { parseRole } from "@/lib/roles";

interface CaseStudyHeroProps {
  project: ProjectRecord;
  backHref: string;
}

function BackButton({
  fallbackHref,
  themeColor,
}: {
  fallbackHref: string;
  themeColor: string;
}) {
  const searchParams = useSearchParams();
  const { startBackTransition } = useProjectTransition();
  const role = parseRole(searchParams.get("role"));
  const resolvedHref = role === "all" ? fallbackHref : `/?role=${role}`;

  return (
    <button
      type="button"
      onClick={() => startBackTransition(resolvedHref, themeColor)}
      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
    >
      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
      <span>Back</span>
    </button>
  );
}

export function CaseStudyHero({ project, backHref }: CaseStudyHeroProps) {
  function handleScrollToContent() {
    const target = document.getElementById("case-study-body");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section className="w-full">
      {/* Full-Bleed Signature Brand Hero */}
      <div
        style={{ backgroundColor: project.themeColor }}
        className="bg-dot-matrix-dark relative flex min-h-[74vh] w-full flex-col justify-between overflow-hidden px-6 py-8 text-white md:min-h-[80vh] md:py-12"
      >
        {/* Subtle Architectural Wireframe Watermark */}
        <svg
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[620px] -translate-y-1/2 opacity-[0.07]"
        >
          <rect
            x="40"
            y="40"
            width="720"
            height="420"
            rx="16"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <line x1="40" y1="120" x2="760" y2="120" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="280" y1="120" x2="280" y2="460" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="520" cy="290" r="96" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="6 6" />
          <rect x="470" y="240" width="100" height="100" rx="10" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>

        {/* Top Bar: Role-Preserving Back Button & Optional Repo Link */}
        <div className="relative z-10 mx-auto flex w-full max-w-[820px] items-center justify-between gap-4">
          <Suspense
            fallback={
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Back</span>
              </span>
            }
          >
            <BackButton
              fallbackHref={backHref}
              themeColor={project.themeColor}
            />
          </Suspense>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.14em] text-white/80">
              {project.wordmark}
            </span>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>

        {/* Center/Bottom Hero Content */}
        <div className="relative z-10 mx-auto mt-16 w-full max-w-[820px] pb-4">
          <p className="font-mono text-xs text-white/75">{project.role}</p>
          <h1 className="heading-display mt-3 max-w-3xl text-3xl font-semibold leading-[1.1] text-white sm:text-4xl md:text-5xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            {project.summary}
          </p>
          <p className="mt-6 font-mono text-xs text-blue-50/85">
            {project.slashMeta}
          </p>
        </div>
      </div>

      {/* Bottom White Trigger Strip: "Read from here! ↓" */}
      <div className="w-full border-b border-gray-200 bg-white">
        <div className="mx-auto flex w-full max-w-[820px] flex-wrap items-center justify-between gap-2 px-6 py-4">
          <button
            type="button"
            onClick={handleScrollToContent}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700 transition-colors hover:text-[#0055FF]"
          >
            <span>Read from here!</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>

          <span className="font-mono text-xs text-gray-500 tabular-nums">
            {project.stack.slice(0, 4).join(" · ")}
          </span>
        </div>
      </div>
    </section>
  );
}

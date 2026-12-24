"use client";

import type { MouseEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { WasteClassifierInspector } from "@/components/interactive/WasteClassifierInspector";
import { useProjectTransition } from "@/components/transitions/TransitionContext";
import type { ProjectRecord } from "@/data/projects";

interface SplitFeatureBlockProps {
  project: ProjectRecord;
  nextProject: ProjectRecord;
}

export function SplitFeatureBlock({
  project,
  nextProject,
}: SplitFeatureBlockProps) {
  const { startProjectTransition } = useProjectTransition();

  function handleNextClick(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    startProjectTransition({
      slug: nextProject.slug,
      name: nextProject.name,
      wordmark: nextProject.wordmark,
      slashMeta: nextProject.slashMeta,
      themeColor: nextProject.themeColor,
      rect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
    });
  }

  return (
    <div className="space-y-12">
      {/* Interactive ML Inspector for Waste Classifier */}
      {project.hasMlInspector && (
        <section className="space-y-4">
          <h2 className="heading-display text-xl font-semibold text-gray-900 sm:text-2xl">
            Model Iterations &amp; Grad-CAM Analysis
          </h2>
          <WasteClassifierInspector />
        </section>
      )}

      {/* Alternating 2-Column Split Cards: Engineering Decisions & Trade-offs */}
      <section className="space-y-5">
        <h2 className="heading-display text-xl font-semibold text-gray-900 sm:text-2xl">
          Engineering Decisions &amp; Trade-offs
        </h2>

        <div className="space-y-5">
          {project.adr.decisions.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={item.title}
                className="bg-dot-matrix grid grid-cols-1 gap-6 rounded-xl border border-gray-200 bg-[#F5F6F8] p-6 md:grid-cols-2 md:items-center md:p-7"
              >
                <div className={isEven ? "md:order-1" : "md:order-2"}>
                  <span
                    style={{ color: project.themeColor }}
                    className="font-mono text-xs font-semibold tabular-nums"
                  >
                    Decision 0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {item.decision}
                  </p>
                </div>

                <div
                  className={`rounded-lg border border-gray-200 bg-white p-5 ${
                    isEven ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <p className="font-mono text-[11px] text-gray-500">
                    Trade-off &amp; Rationale
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">
                    {item.tradeoff}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quantified Results & Deliverables */}
      <section className="grid grid-cols-1 gap-8 border-t border-gray-200 pt-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="text-base font-semibold text-gray-900">
            Quantified Results
          </h2>
          <ul className="mt-4 space-y-3">
            {project.adr.results.map((result) => (
              <li
                key={result}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-600"
              >
                <CheckCircle2
                  style={{ color: project.themeColor }}
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                />
                <span>{result}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5">
          <h2 className="text-base font-semibold text-gray-900">
            Deliverables
          </h2>
          <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
            {project.adr.deliverables.map((deliv) => (
              <li key={deliv} className="py-2.5 text-sm text-gray-600">
                {deliv}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next Case Study Expand Trigger */}
      <section className="pt-4">
        <p className="mb-3 font-mono text-xs text-gray-500">Next Case Study</p>
        <button
          type="button"
          onClick={handleNextClick}
          style={{ backgroundColor: nextProject.themeColor }}
          className="bg-dot-matrix-dark group flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl p-6 text-left text-white transition-opacity hover:opacity-95 sm:p-8"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.12em] text-white/75">
              {nextProject.wordmark}
            </span>
            <h3 className="heading-display mt-1.5 text-xl font-semibold text-white sm:text-2xl">
              {nextProject.name}
            </h3>
            <p className="mt-2 font-mono text-xs text-white/80">
              {nextProject.slashMeta}
            </p>
          </div>
          <ArrowUpRight
            className="h-6 w-6 shrink-0 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </button>
      </section>
    </div>
  );
}

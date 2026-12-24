import { ArchitectureFlow } from "@/components/interactive/ArchitectureFlow";
import { ARCHITECTURE_DIAGRAMS } from "@/data/diagrams";
import type { ProjectRecord } from "@/data/projects";

interface AnnotatedBlueprintProps {
  project: ProjectRecord;
}

export function AnnotatedBlueprint({ project }: AnnotatedBlueprintProps) {
  const diagram = project.hasArchitectureDiagram
    ? ARCHITECTURE_DIAGRAMS[project.slug]
    : undefined;

  return (
    <section className="space-y-8">
      {/* Problem Statement & Constraints */}
      <div>
        <h2 className="heading-display text-xl font-semibold text-gray-900 sm:text-2xl">
          Problem &amp; System Blueprint
        </h2>
        <p className="mt-3 text-base leading-relaxed text-gray-600">
          {project.adr.problem}
        </p>

        <ul className="mt-5 space-y-2 border-l-2 border-gray-200 pl-4 text-sm text-gray-600">
          {project.adr.constraints.map((constraint) => (
            <li key={constraint}>{constraint}</li>
          ))}
        </ul>
      </div>

      {/* Interactive React Flow Diagram (for the 4 flagship architectures) */}
      {diagram && (
        <ArchitectureFlow spec={diagram} themeColor={project.themeColor} />
      )}

      {/* Numbered 01–04 Technical Anatomy Legend */}
      <div className="divide-y divide-gray-200 border-y border-gray-200">
        {project.anatomyItems.map((item) => (
          <div
            key={item.number}
            className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[56px_220px_1fr] sm:gap-4"
          >
            <span
              style={{ color: project.themeColor }}
              className="font-mono text-xs font-semibold tabular-nums sm:pt-0.5"
            >
              {item.number}
            </span>
            <h3 className="text-sm font-medium text-gray-900">{item.label}</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

import { STACK_SUMMARY } from "@/data/profile";
import type { RoleTrack } from "@/lib/roles";

interface StackSummaryProps {
  activeRole: RoleTrack;
}

export function StackSummary({ activeRole }: StackSummaryProps) {
  const ordered =
    activeRole === "all"
      ? STACK_SUMMARY
      : [...STACK_SUMMARY].sort((a, b) =>
          a.primaryTrack === activeRole
            ? -1
            : b.primaryTrack === activeRole
              ? 1
              : 0
        );

  return (
    <section id="skills" aria-label="Technical Stack" className="pt-16">
      <h2 className="text-sm font-medium text-gray-900">Stack &amp; Methods</h2>

      <div className="mt-5 divide-y divide-gray-200 border-y border-gray-200">
        {ordered.map((row) => (
          <div
            key={row.id}
            className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[160px_1fr] sm:gap-6"
          >
            <span className="text-xs font-medium text-gray-900 sm:pt-0.5">
              {row.category}
            </span>
            <p className="text-sm leading-relaxed text-gray-600">
              {row.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

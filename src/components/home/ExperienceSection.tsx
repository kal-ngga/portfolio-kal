import { CONSOLIDATED_EXPERIENCE } from "@/data/profile";

function InstitutionLogo({ logoKey }: { logoKey: "telkom" | "ibm" }) {
  if (logoKey === "ibm") {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border border-gray-200 bg-[#0F62FE] font-mono text-[8px] font-bold tracking-tighter text-white"
      >
        IBM
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border border-gray-200 bg-[#B91C1C] font-mono text-[9px] font-bold text-white"
    >
      TU
    </span>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Experience and Education"
      className="pt-20"
    >
      <h2 className="text-sm font-medium text-gray-900">
        Experience &amp; Education
      </h2>

      <div className="mt-5 divide-y divide-gray-200 border-t border-gray-200">
        {CONSOLIDATED_EXPERIENCE.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[136px_1fr] sm:gap-6"
          >
            <div className="font-mono text-xs text-gray-500 tabular-nums sm:pt-0.5">
              {item.period}
            </div>

            <div>
              <h3 className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-medium text-gray-900">
                <span>{item.role}</span>
                <span className="font-normal text-gray-500">at</span>
                <span className="inline-flex items-center gap-1.5 text-gray-900">
                  <InstitutionLogo logoKey={item.logoKey} />
                  <span>{item.organization}</span>
                </span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                {item.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

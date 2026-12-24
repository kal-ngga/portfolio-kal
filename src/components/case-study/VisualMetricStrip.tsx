import type { VisualMetricConfig } from "@/data/projects";

interface VisualMetricStripProps {
  metric: VisualMetricConfig;
  themeColor: string;
}

export function VisualMetricStrip({
  metric,
  themeColor,
}: VisualMetricStripProps) {
  return (
    <section className="rounded-xl border border-gray-200 bg-[#F5F6F8] p-6 sm:p-8">
      <p className="font-mono text-xs text-gray-500">{metric.eyebrow}</p>
      <h2 className="heading-display mt-2 text-xl font-semibold text-gray-900 sm:text-2xl">
        {metric.headline}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
        {metric.caption}
      </p>

      {/* Proportional Block Strip ("1 in 8" / 10-segment visual style) */}
      {metric.kind === "blocks" && metric.totalBlocks && (
        <div className="mt-6 space-y-5">
          <div>
            <div className="grid grid-cols-10 gap-1.5 sm:gap-2">
              {Array.from({ length: metric.totalBlocks }).map((_, idx) => {
                const isFilled = idx < (metric.filledBlocks ?? 0);
                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: isFilled ? themeColor : "#E5E7EB",
                    }}
                    className="h-10 rounded-md transition-colors sm:h-12"
                  />
                );
              })}
            </div>
            {metric.blockLabel && (
              <p className="mt-2.5 font-mono text-xs text-gray-600 tabular-nums">
                {metric.blockLabel}
              </p>
            )}
          </div>

          {metric.progressFrom !== undefined &&
            metric.progressTo !== undefined && (
              <div className="rounded-lg border border-gray-200 bg-white p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium text-gray-800">
                    {metric.progressLabel}
                  </span>
                  <span
                    style={{ color: themeColor }}
                    className="font-mono font-semibold tabular-nums"
                  >
                    {metric.progressFrom}% → {metric.progressTo}%
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    style={{
                      width: `${metric.progressTo}%`,
                      backgroundColor: themeColor,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            )}
        </div>
      )}

      {/* Proportional 3-Column Counters */}
      {metric.kind === "counters" && metric.counters && (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {metric.counters.map((counter) => (
            <div
              key={counter.label}
              className="rounded-lg border border-gray-200 bg-white p-4"
            >
              <p
                style={{ color: themeColor }}
                className="font-mono text-2xl font-semibold tabular-nums sm:text-3xl"
              >
                {counter.value}
              </p>
              <p className="mt-1 text-xs text-gray-600">{counter.label}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

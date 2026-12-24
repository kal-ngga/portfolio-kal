"use client";

import { useState } from "react";
import { Eye, Layers } from "lucide-react";

interface IterationSpec {
  id: string;
  index: string;
  name: string;
  metricType: string;
  accuracy: number;
  trashRecall: number;
  trashF1: string;
  summary: string;
  classRecall: readonly { label: string; pct: number; highlight?: boolean }[];
}

const ITERATIONS: readonly IterationSpec[] = [
  {
    id: "iter-1",
    index: "01",
    name: "SimpleCNN Baseline",
    metricType: "Test Accuracy",
    accuracy: 62.53,
    trashRecall: 20,
    trashF1: "0.32",
    summary:
      "Custom lightweight CNN trained from scratch across 6 waste classes. Struggled on visually diverse 'trash' samples and reflective textures.",
    classRecall: [
      { label: "Cardboard", pct: 74 },
      { label: "Paper", pct: 71 },
      { label: "Plastic", pct: 64 },
      { label: "Glass", pct: 58 },
      { label: "Metal", pct: 61 },
      { label: "Trash", pct: 20, highlight: true },
    ],
  },
  {
    id: "iter-2",
    index: "02",
    name: "Frozen ResNet18",
    metricType: "Val Accuracy",
    accuracy: 78.36,
    trashRecall: 48,
    trashF1: "0.56",
    summary:
      "ImageNet-pretrained ResNet18 backbone with frozen convolutional blocks improved generalization (+15.8 pts) but remained underfit on domain-specific waste edges.",
    classRecall: [
      { label: "Cardboard", pct: 86 },
      { label: "Paper", pct: 84 },
      { label: "Plastic", pct: 79 },
      { label: "Glass", pct: 75 },
      { label: "Metal", pct: 77 },
      { label: "Trash", pct: 48, highlight: true },
    ],
  },
  {
    id: "iter-3",
    index: "03",
    name: "Fine-Tuned ResNet18 (layer3/4 + Class Weights)",
    metricType: "Test / Val Accuracy",
    accuracy: 90.79,
    trashRecall: 75,
    trashF1: "0.81",
    summary:
      "Unfroze layer3/layer4 with discriminative learning rates and inverse-frequency CrossEntropyLoss weights. Reached 90.79% test (92.35% val), cutting total errors by 53%.",
    classRecall: [
      { label: "Cardboard", pct: 95 },
      { label: "Paper", pct: 94 },
      { label: "Plastic", pct: 91 },
      { label: "Glass", pct: 88 },
      { label: "Metal", pct: 90 },
      { label: "Trash", pct: 75, highlight: true },
    ],
  },
];

type GradCamSampleId = "glass-metal" | "metal-can";

const GRADCAM_SAMPLES: Record<
  GradCamSampleId,
  {
    label: string;
    predicted: string;
    actual: string;
    activationFocus: string;
    findingTitle: string;
    findingNote: string;
    heatCx: number;
    heatCy: number;
  }
> = {
  "glass-metal": {
    label: "Reflective Glass Bottle",
    predicted: "Metal (0.54) vs Glass (0.41)",
    actual: "Glass",
    activationFocus: "Specular Glare Strip",
    findingTitle: "Why Glass & Metal Still Overlap",
    findingNote:
      "Grad-CAM saliency maps revealed that ResNet18 concentrates activation on high-contrast specular reflections rather than material opacity—explaining remaining misclassifications between glossy glass bottles and brushed aluminum cans.",
    heatCx: 144,
    heatCy: 92,
  },
  "metal-can": {
    label: "Brushed Aluminum Can",
    predicted: "Metal (0.93)",
    actual: "Metal",
    activationFocus: "Rim Geometry + Matte Sheath",
    findingTitle: "High-Confidence Structural Activation",
    findingNote:
      "When metallic rim edges and matte cylindrical gradients are unobstructed by harsh glare, layer4 focuses cleanly on structural rim cues rather than background reflection.",
    heatCx: 162,
    heatCy: 66,
  },
};

export function WasteClassifierInspector() {
  const [activeIterId, setActiveIterId] = useState<string>("iter-3");
  const [gradCamOn, setGradCamOn] = useState<boolean>(true);
  const [sampleId, setSampleId] = useState<GradCamSampleId>("glass-metal");

  const active =
    ITERATIONS.find((item) => item.id === activeIterId) ?? ITERATIONS[2];
  const sample = GRADCAM_SAMPLES[sampleId];

  return (
    <div className="space-y-6">
      {/* Iteration Benchmark Comparison */}
      <div className="bg-dot-matrix rounded-xl border border-gray-200 bg-[#F5F6F8] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#0F5C6E]" strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-gray-900">
              3-Iteration Model Benchmark
            </h3>
          </div>
          <span className="font-mono text-xs text-[#0F5C6E] tabular-nums">
            -53% Total Errors
          </span>
        </div>

        {/* Iteration Selector */}
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {ITERATIONS.map((iter) => {
            const isSelected = iter.id === active.id;
            return (
              <button
                key={iter.id}
                type="button"
                onClick={() => setActiveIterId(iter.id)}
                className={`cursor-pointer rounded-lg border p-3 text-left transition-colors ${
                  isSelected
                    ? "border-[#0F5C6E] bg-white"
                    : "border-gray-200 bg-white/70 hover:border-gray-300 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span
                    className={
                      isSelected
                        ? "font-semibold text-[#0F5C6E]"
                        : "text-gray-400"
                    }
                  >
                    {iter.index}
                  </span>
                  <span className="font-semibold text-gray-900 tabular-nums">
                    {iter.accuracy}%
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-gray-900">
                  {iter.name}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Iteration Telemetry */}
        <div className="mt-4 space-y-4 rounded-lg border border-gray-200 bg-white p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-gray-600">{active.metricType}</span>
                <span className="font-mono font-semibold text-gray-900 tabular-nums">
                  {active.accuracy}%
                  {active.id === "iter-3" ? " (92.35% val)" : ""}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  style={{ width: `${active.accuracy}%` }}
                  className="h-full rounded-full bg-[#0F5C6E] transition-all duration-300"
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-gray-600">
                  Minority &ldquo;Trash&rdquo; Recall
                </span>
                <span className="font-mono font-semibold text-[#0F5C6E] tabular-nums">
                  {active.trashRecall}% · F1 {active.trashF1}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  style={{ width: `${active.trashRecall}%` }}
                  className="h-full rounded-full bg-[#0F5C6E] transition-all duration-300"
                />
              </div>
            </div>
          </div>

          {/* 6-Class Recall Breakdown */}
          <div className="border-t border-gray-100 pt-3">
            <p className="font-mono text-[11px] text-gray-400">
              6-Class Profile (Cardboard · Paper · Plastic · Glass · Metal ·
              Trash)
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {active.classRecall.map((cls) => (
                <div
                  key={cls.label}
                  className={`rounded-md border px-2.5 py-2 ${
                    cls.highlight
                      ? "border-[#0F5C6E]/35 bg-[#0F5C6E]/5"
                      : "border-gray-100 bg-[#F5F6F8]/60"
                  }`}
                >
                  <p className="text-[11px] text-gray-600">{cls.label}</p>
                  <p
                    className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                      cls.highlight ? "text-[#0F5C6E]" : "text-gray-900"
                    }`}
                  >
                    {cls.pct}%
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-gray-600">
            {active.summary}
          </p>
        </div>
      </div>

      {/* Grad-CAM Explainability Overlay Toggle */}
      <div className="rounded-xl border border-gray-200 bg-[#F5F6F8] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-[#0F5C6E]" strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-gray-900">
              Grad-CAM Explainability — Glass vs. Metal Confusion
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {(["glass-metal", "metal-can"] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setSampleId(id)}
                className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                  sampleId === id
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:text-gray-900"
                }`}
              >
                {id === "glass-metal" ? "Glass Sample" : "Metal Sample"}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setGradCamOn((prev) => !prev)}
              aria-pressed={gradCamOn}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                gradCamOn
                  ? "border-[#0F5C6E] bg-[#0F5C6E] text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:text-gray-900"
              }`}
            >
              {gradCamOn ? "Grad-CAM: ON" : "Grad-CAM: OFF"}
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Interactive Saliency Frame */}
          <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-white p-4">
            <svg
              viewBox="0 0 320 180"
              fill="none"
              className="h-44 w-full"
              aria-label="Grad-CAM reflective surface activation visualization"
            >
              <rect width="320" height="180" rx="6" fill="#F8FAFC" />
              {/* Bottle / Can Silhouette */}
              <rect
                x="118"
                y="34"
                width="84"
                height="116"
                rx="14"
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="1.5"
              />
              {/* Specular reflection highlight strip */}
              <rect
                x="136"
                y="46"
                width="14"
                height="92"
                rx="6"
                fill="#FFFFFF"
                fillOpacity="0.9"
              />
              <rect
                x="156"
                y="56"
                width="5"
                height="74"
                rx="2.5"
                fill="#FFFFFF"
                fillOpacity="0.7"
              />

              {/* Grad-CAM Heatmap Overlay */}
              {gradCamOn && (
                <g>
                  <ellipse
                    cx={sample.heatCx}
                    cy={sample.heatCy}
                    rx="46"
                    ry="50"
                    fill="#F59E0B"
                    fillOpacity="0.22"
                  />
                  <ellipse
                    cx={sample.heatCx}
                    cy={sample.heatCy}
                    rx="28"
                    ry="34"
                    fill="#EF4444"
                    fillOpacity="0.34"
                  />
                  <ellipse
                    cx={sample.heatCx}
                    cy={sample.heatCy}
                    rx="12"
                    ry="20"
                    fill="#DC2626"
                    fillOpacity="0.48"
                  />
                </g>
              )}
            </svg>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-gray-500">
              <span>{sample.label}</span>
              <span>
                {gradCamOn ? sample.activationFocus : "Raw Input"}
              </span>
            </div>
          </div>

          {/* Diagnostic Note */}
          <div className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-4">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#0F5C6E]">
                  Actual: {sample.actual}
                </span>
                <span className="text-gray-500">Pred: {sample.predicted}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-gray-900">
                {sample.findingTitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                {sample.findingNote}
              </p>
            </div>

            <div className="mt-4 border-t border-gray-100 pt-3 font-mono text-[11px] text-gray-500">
              Next Mitigation: Color-jitter + specular glare augmentation
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

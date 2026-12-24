"use client";

import { useMemo, useState } from "react";
import {
  Background,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type {
  ArchitectureDiagramSpec,
  DiagramNodeSpec,
} from "@/data/diagrams";

type ArchNodeData = {
  label: string;
  sublabel: string;
  layer: string;
  themeColor: string;
  selected: boolean;
};

type ArchNode = Node<ArchNodeData, "archNode">;

function ArchitectureNode({ data }: NodeProps<ArchNode>) {
  return (
    <div
      style={{
        borderColor: data.selected ? data.themeColor : "#E5E7EB",
        backgroundColor: data.selected ? "#FFFFFF" : "#FFFFFF",
      }}
      className="w-[220px] rounded-xl border bg-white px-3.5 py-3 transition-colors"
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-none !bg-gray-400"
      />
      <div className="flex items-center justify-between gap-2">
        <span
          style={{ color: data.selected ? data.themeColor : "#6B7280" }}
          className="font-mono text-[10px] font-medium tracking-[0.06em]"
        >
          {data.layer}
        </span>
        {data.selected && (
          <span
            style={{ backgroundColor: data.themeColor }}
            className="h-1.5 w-1.5 rounded-full"
          />
        )}
      </div>
      <p className="mt-1 text-xs font-semibold text-gray-900">{data.label}</p>
      <p className="mt-0.5 text-[11px] leading-snug text-gray-500">
        {data.sublabel}
      </p>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border-none !bg-gray-400"
      />
    </div>
  );
}

const nodeTypes = {
  archNode: ArchitectureNode,
};

interface ArchitectureFlowProps {
  spec: ArchitectureDiagramSpec;
  themeColor: string;
}

export function ArchitectureFlow({ spec, themeColor }: ArchitectureFlowProps) {
  const [selectedId, setSelectedId] = useState<string>(spec.nodes[0]?.id ?? "");

  const selectedSpec: DiagramNodeSpec | undefined =
    spec.nodes.find((n) => n.id === selectedId) ?? spec.nodes[0];

  const nodes: ArchNode[] = useMemo(
    () =>
      spec.nodes.map((node) => ({
        id: node.id,
        type: "archNode",
        position: { x: node.x, y: node.y },
        data: {
          label: node.label,
          sublabel: node.sublabel,
          layer: node.layer,
          themeColor,
          selected: node.id === selectedId,
        },
      })),
    [spec.nodes, selectedId, themeColor]
  );

  const edges: Edge[] = useMemo(
    () =>
      spec.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        animated: edge.animated,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: "#9CA3AF",
          width: 16,
          height: 16,
        },
        style: { stroke: "#9CA3AF", strokeWidth: 1.4 },
        labelStyle: {
          fontSize: 10,
          fill: "#6B7280",
          fontFamily: "var(--font-mono)",
        },
        labelBgStyle: { fill: "#F5F6F8", fillOpacity: 0.9 },
      })),
    [spec.edges]
  );

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-[#F5F6F8]">
      {/* Canvas Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-3">
        <div>
          <p className="text-xs font-semibold text-gray-900">{spec.title}</p>
          <p className="text-[11px] text-gray-500">{spec.subtitle}</p>
        </div>
        <span className="font-mono text-[11px] text-gray-500">
          Interactive Canvas
        </span>
      </div>

      {/* React Flow Viewport */}
      <div className="h-[340px] w-full bg-[#F5F6F8]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.45}
          maxZoom={1.35}
          nodesDraggable={false}
          nodesConnectable={false}
          proOptions={{ hideAttribution: true }}
          onNodeClick={(_, node) => setSelectedId(node.id)}
        >
          <Background color="rgba(15, 23, 42, 0.12)" gap={18} size={1} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>

      {/* Quick Node Stepper Strip (accessible on touch & keyboard) */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-gray-200 bg-[#F5F6F8] px-4 py-2.5">
        {spec.nodes.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={isSelected}
              style={
                isSelected
                  ? { borderColor: themeColor, color: themeColor }
                  : undefined
              }
              className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                isSelected
                  ? "bg-white font-medium"
                  : "border-gray-200 bg-white/70 text-gray-600 hover:border-gray-300 hover:text-gray-900"
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Clickable Node Architecture Decision Note */}
      {selectedSpec && (
        <div className="border-t border-gray-200 bg-white px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              style={{ color: themeColor }}
              className="font-mono text-[11px] font-medium"
            >
              {selectedSpec.layer} · {selectedSpec.label}
            </span>
            <span className="font-mono text-[11px] text-gray-400">
              Architecture Decision Note
            </span>
          </div>
          <p className="mt-1.5 text-sm font-semibold text-gray-900">
            {selectedSpec.decisionTitle}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-gray-600">
            {selectedSpec.decisionNote}
          </p>
        </div>
      )}
    </div>
  );
}

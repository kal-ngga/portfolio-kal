import type { ProjectRecord } from "@/data/projects";

interface ProjectVisualCoverProps {
  project: ProjectRecord;
}

export function ProjectVisualCover({ project }: ProjectVisualCoverProps) {
  const accent = project.themeColor;

  return (
    <div className="bg-dot-matrix relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F5F6F8] p-6 sm:p-10">
      {project.slug === "voluntree" && (
        <svg
          viewBox="0 0 640 340"
          fill="none"
          className="h-full w-full max-w-[580px]"
          aria-hidden="true"
        >
          {/* App Window Frame */}
          <rect
            x="24"
            y="24"
            width="380"
            height="292"
            rx="10"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1.2"
          />
          <line x1="24" y1="62" x2="404" y2="62" stroke="#E5E7EB" />
          <circle cx="44" cy="43" r="4" fill="#E5E7EB" />
          <circle cx="58" cy="43" r="4" fill="#E5E7EB" />
          <circle cx="72" cy="43" r="4" fill="#E5E7EB" />
          <rect x="96" y="37" width="84" height="12" rx="3" fill="#F5F6F8" />
          {/* 3 RBAC Role Tabs */}
          <rect x="44" y="82" width="82" height="24" rx="6" fill={accent} />
          <rect x="136" y="82" width="96" height="24" rx="6" fill="#F5F6F8" stroke="#E5E7EB" />
          <rect x="242" y="82" width="84" height="24" rx="6" fill="#F5F6F8" stroke="#E5E7EB" />
          {/* Applicant Rows */}
          {[126, 178, 230].map((y, idx) => (
            <g key={y}>
              <rect
                x="44"
                y={y}
                width="340"
                height="40"
                rx="6"
                fill={idx === 0 ? "#F8FAFF" : "#FFFFFF"}
                stroke={idx === 0 ? accent : "#E5E7EB"}
                strokeOpacity={idx === 0 ? 0.35 : 1}
              />
              <circle cx="66" cy={y + 20} r="9" fill="#E5E7EB" />
              <rect x="86" y={y + 12} width="110" height="7" rx="3" fill="#111827" fillOpacity="0.8" />
              <rect x="86" y={y + 24} width="72" height="5" rx="2.5" fill="#9CA3AF" />
              <rect
                x="312"
                y={y + 12}
                width="56"
                height="16"
                rx="8"
                fill={idx < 2 ? accent : "#E5E7EB"}
                fillOpacity={idx < 2 ? 0.14 : 1}
              />
            </g>
          ))}
          {/* Midtrans Webhook Settlement Card */}
          <rect
            x="426"
            y="68"
            width="190"
            height="204"
            rx="10"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1.2"
          />
          <rect x="446" y="90" width="40" height="40" rx="8" fill={accent} fillOpacity="0.1" />
          <path
            d="M458 110L464 116L476 104"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="446" y="146" width="118" height="10" rx="3" fill="#111827" fillOpacity="0.85" />
          <rect x="446" y="166" width="146" height="6" rx="3" fill="#9CA3AF" />
          <rect x="446" y="180" width="120" height="6" rx="3" fill="#D1D5DB" />
          <line x1="446" y1="208" x2="596" y2="208" stroke="#E5E7EB" />
          <rect x="446" y="224" width="64" height="24" rx="6" fill="#F5F6F8" stroke="#E5E7EB" />
          <rect x="518" y="224" width="78" height="24" rx="6" fill={accent} />
          {/* Connector */}
          <path d="M404 146H426" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      )}

      {project.slug === "hotel-dwbi" && (
        <svg
          viewBox="0 0 640 340"
          fill="none"
          className="h-full w-full max-w-[580px]"
          aria-hidden="true"
        >
          {/* Left 4 Source APIs */}
          {[46, 114, 182, 250].map((y) => (
            <g key={y}>
              <rect
                x="24"
                y={y}
                width="116"
                height="44"
                rx="8"
                fill="#FFFFFF"
                stroke="#E5E7EB"
              />
              <rect x="38" y={y + 13} width="54" height="7" rx="3" fill="#111827" fillOpacity="0.8" />
              <rect x="38" y={y + 25} width="82" height="5" rx="2.5" fill="#9CA3AF" />
              <path
                d={`M140 ${y + 22} C 185 ${y + 22}, 190 170, 240 170`}
                stroke="#CBD5E1"
                strokeWidth="1.4"
              />
            </g>
          ))}
          {/* Center Star Schema Fact Table */}
          <rect
            x="240"
            y="112"
            width="156"
            height="116"
            rx="10"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="1.6"
          />
          <rect x="240" y="112" width="156" height="30" rx="10" fill={accent} />
          <rect x="256" y="123" width="84" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="256" y="158" width="124" height="8" rx="3" fill="#111827" fillOpacity="0.8" />
          <rect x="256" y="176" width="96" height="6" rx="3" fill="#9CA3AF" />
          <rect x="256" y="192" width="110" height="6" rx="3" fill="#D1D5DB" />
          {/* Right Looker Studio Chart */}
          <path d="M396 170H444" stroke={accent} strokeWidth="1.5" />
          <rect
            x="444"
            y="54"
            width="172"
            height="232"
            rx="10"
            fill="#FFFFFF"
            stroke="#E5E7EB"
          />
          <rect x="462" y="74" width="88" height="8" rx="3" fill="#111827" fillOpacity="0.8" />
          {/* Bars */}
          {[
            { x: 468, h: 64, active: false },
            { x: 494, h: 96, active: false },
            { x: 520, h: 126, active: true },
            { x: 546, h: 82, active: false },
            { x: 572, h: 108, active: true },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={236 - b.h}
              width="18"
              height={b.h}
              rx="4"
              fill={b.active ? accent : "#E5E7EB"}
            />
          ))}
          <line x1="462" y1="244" x2="598" y2="244" stroke="#E5E7EB" />
          <rect x="462" y="256" width="136" height="10" rx="3" fill="#F5F6F8" />
        </svg>
      )}

      {project.slug === "waste-classifier" && (
        <svg
          viewBox="0 0 640 340"
          fill="none"
          className="h-full w-full max-w-[580px]"
          aria-hidden="true"
        >
          {/* Vision Sample + Grad-CAM Ring */}
          <rect
            x="32"
            y="40"
            width="236"
            height="260"
            rx="10"
            fill="#FFFFFF"
            stroke="#E5E7EB"
          />
          <rect x="52" y="60" width="196" height="164" rx="8" fill="#F5F6F8" stroke="#E5E7EB" />
          {/* Subtle Grad-CAM Heat Target */}
          <circle cx="150" cy="142" r="56" fill={accent} fillOpacity="0.1" />
          <circle cx="150" cy="142" r="36" fill={accent} fillOpacity="0.2" />
          <circle cx="150" cy="142" r="18" fill={accent} fillOpacity="0.45" />
          <rect x="92" y="88" width="116" height="108" rx="6" stroke={accent} strokeWidth="1.4" strokeDasharray="4 4" />
          <rect x="52" y="242" width="110" height="8" rx="3" fill="#111827" fillOpacity="0.85" />
          <rect x="52" y="258" width="160" height="6" rx="3" fill="#9CA3AF" />

          {/* 3-Iteration Accuracy Progression */}
          <rect
            x="292"
            y="40"
            width="316"
            height="260"
            rx="10"
            fill="#FFFFFF"
            stroke="#E5E7EB"
          />
          <rect x="316" y="64" width="128" height="9" rx="3" fill="#111827" fillOpacity="0.85" />
          {/* 3 horizontal progress tracks */}
          {[
            { y: 108, w: 162, op: 0.25 },
            { y: 164, w: 212, op: 0.55 },
            { y: 220, w: 256, op: 1 },
          ].map((bar) => (
            <g key={bar.y}>
              <rect x="316" y={bar.y - 16} width="86" height="6" rx="3" fill="#9CA3AF" />
              <rect x="316" y={bar.y} width="268" height="20" rx="6" fill="#F5F6F8" />
              <rect
                x="316"
                y={bar.y}
                width={bar.w}
                height="20"
                rx="6"
                fill={accent}
                fillOpacity={bar.op}
              />
            </g>
          ))}
        </svg>
      )}

      {project.slug === "ditjenpas-togaf" && (
        <svg
          viewBox="0 0 640 340"
          fill="none"
          className="h-full w-full max-w-[580px]"
          aria-hidden="true"
        >
          {/* 3T Regional Nodes */}
          {[56, 148, 240].map((y) => (
            <g key={y}>
              <rect x="32" y={y} width="132" height="48" rx="8" fill="#FFFFFF" stroke="#E5E7EB" />
              <circle cx="54" cy={y + 24} r="6" fill={accent} fillOpacity="0.25" />
              <rect x="70" y={y + 16} width="76" height="6" rx="3" fill="#111827" fillOpacity="0.8" />
              <rect x="70" y={y + 28} width="54" height="5" rx="2.5" fill="#9CA3AF" />
              <path d={`M164 ${y + 24} C 216 ${y + 24}, 216 172, 268 172`} stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
            </g>
          ))}
          {/* Sync Bridge */}
          <rect x="268" y="128" width="120" height="88" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="1.5" />
          <rect x="288" y="154" width="80" height="8" rx="3" fill={accent} />
          <rect x="288" y="172" width="64" height="6" rx="3" fill="#9CA3AF" />
          <rect x="288" y="186" width="76" height="6" rx="3" fill="#D1D5DB" />
          <path d="M388 172H448" stroke={accent} strokeWidth="1.6" />
          {/* Central Pusdatin Server */}
          <rect x="448" y="88" width="160" height="168" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
          <rect x="468" y="112" width="120" height="32" rx="6" fill={accent} />
          <rect x="468" y="156" width="120" height="32" rx="6" fill="#F5F6F8" stroke="#E5E7EB" />
          <rect x="468" y="200" width="120" height="32" rx="6" fill="#F5F6F8" stroke="#E5E7EB" />
        </svg>
      )}

      {project.slug === "restaurant-pos-ha" && (
        <svg
          viewBox="0 0 640 340"
          fill="none"
          className="h-full w-full max-w-[580px]"
          aria-hidden="true"
        >
          {/* Azure Load Balancer */}
          <rect x="36" y="124" width="136" height="92" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="1.5" />
          <rect x="56" y="150" width="96" height="10" rx="3" fill={accent} />
          <rect x="56" y="170" width="72" height="6" rx="3" fill="#9CA3AF" />
          <rect x="56" y="184" width="84" height="6" rx="3" fill="#D1D5DB" />

          {/* Dual Ubuntu VMs */}
          <path d="M172 170 C 216 170, 216 106, 256 106" stroke={accent} strokeWidth="1.5" />
          <path d="M172 170 C 216 170, 216 234, 256 234" stroke={accent} strokeWidth="1.5" />
          {[62, 190].map((y) => (
            <g key={y}>
              <rect x="256" y={y} width="168" height="88" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
              <circle cx="278" cy={y + 24} r="5" fill="#10B981" />
              <rect x="292" y={y + 20} width="90" height="8" rx="3" fill="#111827" fillOpacity="0.85" />
              <rect x="276" y={y + 44} width="128" height="6" rx="3" fill="#9CA3AF" />
              <rect x="276" y={y + 58} width="102" height="6" rx="3" fill="#D1D5DB" />
            </g>
          ))}
          <path d="M424 106 C 460 106, 460 170, 488 170" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M424 234 C 460 234, 460 170, 488 170" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* TiDB Cloud */}
          <rect x="488" y="112" width="116" height="116" rx="10" fill={accent} />
          <ellipse cx="546" cy="148" rx="32" ry="10" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M514 148V192C514 197.5 528.3 202 546 202C563.7 202 578 197.5 578 192V148" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      )}

      {!["voluntree", "hotel-dwbi", "waste-classifier", "ditjenpas-togaf", "restaurant-pos-ha"].includes(
        project.slug
      ) && (
        <svg
          viewBox="0 0 640 340"
          fill="none"
          className="h-full w-full max-w-[580px]"
          aria-hidden="true"
        >
          <rect x="40" y="36" width="560" height="268" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
          <line x1="40" y1="76" x2="600" y2="76" stroke="#E5E7EB" />
          <rect x="64" y="51" width="96" height="10" rx="3" fill={accent} />
          <rect x="64" y="104" width="220" height="14" rx="4" fill="#111827" fillOpacity="0.85" />
          <rect x="64" y="130" width="320" height="8" rx="3" fill="#9CA3AF" />
          <rect x="64" y="148" width="280" height="8" rx="3" fill="#D1D5DB" />
          <rect x="64" y="184" width="160" height="92" rx="8" fill="#F5F6F8" stroke="#E5E7EB" />
          <rect x="240" y="184" width="160" height="92" rx="8" fill="#F5F6F8" stroke="#E5E7EB" />
          <rect x="416" y="184" width="160" height="92" rx="8" fill={accent} fillOpacity="0.1" stroke={accent} strokeOpacity="0.3" />
        </svg>
      )}
    </div>
  );
}

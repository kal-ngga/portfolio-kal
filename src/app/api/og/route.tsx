import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { PROFILE_IDENTITY, ROLE_HERO_COPY } from "@/data/profile";
import { getProjectBySlug } from "@/data/projects";
import { getRoleMeta, parseRole } from "@/lib/roles";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const roleParam = searchParams.get("role");

  const project = slug ? getProjectBySlug(slug) : undefined;
  const role = parseRole(roleParam);
  const roleMeta = getRoleMeta(role);
  const heroCopy = ROLE_HERO_COPY[role];

  const accentColor = project ? project.themeColor : "#0055FF";
  const topTag = project
    ? `${project.wordmark}  /  ${project.trackLabel.toUpperCase()}`
    : `PORTFOLIO  /  ${roleMeta.trackName.toUpperCase()}`;
  const headline = project ? project.name : PROFILE_IDENTITY.fullName;
  const subline = project ? project.keyMetric : heroCopy.subtitle;
  const footerLeft = project
    ? project.slashMeta
    : `${PROFILE_IDENTITY.institution} · ${PROFILE_IDENTITY.location}`;
  const footerRight = project ? project.role : "9 Shipped Systems · 2026";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          borderTop: `10px solid ${accentColor}`,
        }}
      >
        {/* Top Metadata Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: accentColor,
              }}
            />
            <span
              style={{
                fontSize: "18px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: accentColor,
              }}
            >
              {topTag}
            </span>
          </div>

          <span
            style={{
              fontSize: "18px",
              color: "#6B7280",
            }}
          >
            Kalingga Rafif
          </span>
        </div>

        {/* Center Headline & Metric */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1020px",
          }}
        >
          <div
            style={{
              fontSize: project ? "52px" : "60px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#111827",
            }}
          >
            {headline}
          </div>

          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#4B5563",
            }}
          >
            {subline}
          </div>
        </div>

        {/* Bottom Hairline Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E7EB",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              color: "#6B7280",
            }}
          >
            {footerLeft}
          </span>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#111827",
            }}
          >
            {footerRight}
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

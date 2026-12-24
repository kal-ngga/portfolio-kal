import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { VisualMetricStrip } from "@/components/case-study/VisualMetricStrip";
import { AnnotatedBlueprint } from "@/components/case-study/AnnotatedBlueprint";
import { SplitFeatureBlock } from "@/components/case-study/SplitFeatureBlock";
import { MinimalFooter } from "@/components/home/MinimalFooter";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.shortName,
    description: project.summary,
    openGraph: {
      title: `${project.name} | Kalingga Rafif`,
      description: project.keyMetric,
      type: "article",
      images: [
        {
          url: `/api/og?slug=${project.slug}`,
          width: 1200,
          height: 630,
          alt: project.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Kalingga Rafif`,
      description: project.keyMetric,
      images: [`/api/og?slug=${project.slug}`],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <article className="min-h-screen w-full bg-white">
      <CaseStudyHero project={project} backHref="/" />

      {/* Main Storytelling Body */}
      <div
        id="case-study-body"
        className="mx-auto w-full max-w-[820px] space-y-14 px-6 pt-14 md:pt-20"
      >
        {/* Impact Quote / Core Engineering Decision Callout */}
        <section
          style={{ backgroundColor: project.themeColor }}
          className="bg-dot-matrix-dark rounded-xl p-6 text-white sm:p-8"
        >
          <p className="text-lg font-medium leading-relaxed text-white sm:text-xl">
            &ldquo;{project.impactQuote}&rdquo;
          </p>
          <p className="mt-4 font-mono text-xs text-white/80">
            {project.role} · {project.timeline}
          </p>
        </section>

        {/* Visual Metric Strip */}
        <VisualMetricStrip
          metric={project.visualMetric}
          themeColor={project.themeColor}
        />

        {/* Problem Statement & Annotated Blueprint */}
        <AnnotatedBlueprint project={project} />

        {/* Iterations, Alternating Split Decisions & Next Case Study */}
        <SplitFeatureBlock project={project} nextProject={nextProject} />

        <MinimalFooter />
      </div>
    </article>
  );
}

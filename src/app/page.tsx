import { Suspense } from "react";
import { IdentityHeader } from "@/components/home/IdentityHeader";
import { FeaturedShowcase } from "@/components/home/FeaturedShowcase";
import { SupportingList } from "@/components/home/SupportingList";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { StackSummary } from "@/components/home/StackSummary";
import { MinimalFooter } from "@/components/home/MinimalFooter";
import { getFeaturedAndSupportingProjects } from "@/data/projects";
import { parseRole } from "@/lib/roles";

async function HomeContent({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  const params = await searchParams;
  const activeRole = parseRole(params.role);
  const { featured, supporting } = getFeaturedAndSupportingProjects(activeRole);

  return (
    <div className="mx-auto w-full max-w-[820px] px-6">
      <IdentityHeader activeRole={activeRole} />
      <FeaturedShowcase projects={featured} activeRole={activeRole} />
      <SupportingList projects={supporting} activeRole={activeRole} />
      <ExperienceSection />
      <StackSummary activeRole={activeRole} />
      <MinimalFooter />
    </div>
  );
}

function HomeFallback() {
  return (
    <div className="mx-auto w-full max-w-[820px] px-6 pt-12">
      <div className="h-4 w-32 rounded bg-[#F5F6F8]" />
      <div className="mt-10 h-9 w-56 rounded bg-[#F5F6F8]" />
      <div className="mt-3 h-12 max-w-lg rounded bg-[#F5F6F8]" />
      <div className="mt-12 aspect-[16/8.5] w-full rounded-xl bg-[#F5F6F8]" />
    </div>
  );
}

export default function HomePage({ searchParams }: PageProps<"/">) {
  return (
    <Suspense fallback={<HomeFallback />}>
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}

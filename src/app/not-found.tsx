import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[820px] flex-col justify-center px-6 py-24">
      <p className="font-mono text-xs text-[#0055FF]">404 · Not Found</p>
      <h1 className="heading-display mt-3 text-3xl font-semibold text-gray-900 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-600">
        The case study or route you requested does not exist. Return to the main
        portfolio or press <span className="font-mono text-xs">⌘K</span> to jump
        to any project.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0055FF] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0044CC]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}

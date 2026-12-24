import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { TransitionProvider } from "@/components/transitions/TransitionContext";
import { ProjectTransitionCurtain } from "@/components/transitions/ProjectTransitionCurtain";
import { CommandPalette } from "@/components/interactive/CommandPalette";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Kalingga Rafif — Software, Data & Enterprise Systems",
    template: "%s | Kalingga Rafif",
  },
  description:
    "Information Systems undergraduate at Telkom University Jakarta. Full-stack web platforms, PostgreSQL Star Schema data warehouses, PyTorch vision models, and TOGAF enterprise architectures.",
  openGraph: {
    title: "Kalingga Rafif — Software, Data & Enterprise Systems",
    description:
      "9 shipped systems across Software Engineering, Data/BI & AI, and Enterprise Architecture.",
    type: "website",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Kalingga Rafif Technical Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalingga Rafif — Software, Data & Enterprise Systems",
    description:
      "9 shipped systems across Software Engineering, Data/BI & AI, and Enterprise Architecture.",
    images: ["/api/og"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-gray-900">
        <TransitionProvider>
          <ProjectTransitionCurtain />
          <CommandPalette />
          <main className="min-h-screen">{children}</main>
        </TransitionProvider>
      </body>
    </html>
  );
}

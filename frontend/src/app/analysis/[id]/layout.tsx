import type { Metadata } from "next";
import type { ReactNode } from "react";

export function generateMetadata(): Metadata {
  return {
    title: "Raport analizy umowy",
    robots: { index: false, follow: false },
  };
}

export default function AnalysisLayout({ children }: { children: ReactNode }) {
  return children;
}

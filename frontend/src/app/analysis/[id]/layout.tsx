import type { Metadata } from "next";
import type { ReactNode } from "react";

type Props = { params: { id: string }; children: ReactNode };

export function generateMetadata({ params }: Props): Metadata {
  return {
    title: "Raport analizy umowy",
    alternates: { canonical: `/analysis/${params.id}` },
  };
}

export default function AnalysisLayout({ children }: Props) {
  return children;
}

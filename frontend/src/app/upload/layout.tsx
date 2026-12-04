import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Prześlij umowę do analizy",
  alternates: { canonical: "/upload" },
};

export default function UploadLayout({ children }: { children: ReactNode }) {
  return children;
}

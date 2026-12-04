"use client";

import Script from "next/script";

declare global {
  interface Window {
    umami?: { track: (event: string) => void };
  }
}

// Umami is privacy-focused: no cookies, no PII — pageviews plus the
// non-personal "Analyze document" event sent from the upload page.
export function Analytics() {
  return (
    <Script
      src="https://stats.uzzy.cloud/script.js"
      data-website-id="fcdf43ad-697f-4db2-abbe-39b5a2a68398"
      strategy="afterInteractive"
    />
  );
}

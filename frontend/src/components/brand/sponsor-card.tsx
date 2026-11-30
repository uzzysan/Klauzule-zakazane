// Konfiguracja sponsora projektu — maksymalnie jeden sponsor, bez rotacji.
// null = pusty stan publiczny (zaproszenie „Zostań sponsorem”).
// Po pozyskaniu sponsora ustaw obiekt:
//   { name: "Nazwa sponsora", logo: "/sponsors/nazwa.svg", url: "https://…" }
// Nazwa firmy jest też tekstem alternatywnym logo.
export const SPONSOR: { name: string; logo: string; url: string } | null = null;

/**
 * Karta sponsora w stopce: pod opisem FairPact (desktop),
 * po danych kontaktowych (telefon). Rozwinięcie „O współpracy”
 * to <details> — Enter/Spacja natywnie, fokus zostaje na przycisku.
 */
export function SponsorCard() {
  return (
    <div className="rounded-md border bg-card p-4">
      <p className="eyebrow mb-2 font-sans">Sponsor projektu</p>
      {SPONSOR ? (
        <a
          href={SPONSOR.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors duration-base hover:text-primary"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SPONSOR.logo}
            alt={SPONSOR.name}
            width={22}
            height={22}
            className="rounded-sm"
          />
          {SPONSOR.name}
        </a>
      ) : (
        <p className="text-sm font-semibold text-foreground">Zostań sponsorem</p>
      )}
      <details className="group mt-2">
        <summary className="-mx-1 flex min-h-11 items-center gap-1 rounded-sm px-1 text-sm text-primary outline-offset-2 transition-colors duration-base hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
          O współpracy
          <span aria-hidden className="transition-transform duration-base group-open:rotate-90">
            ›
          </span>
        </summary>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Projekt jest darmowy. Zostań sponsorem, aby wesprzeć jego rozwój.
        </p>
      </details>
    </div>
  );
}

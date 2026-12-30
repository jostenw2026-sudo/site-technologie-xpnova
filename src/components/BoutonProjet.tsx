import { URL_SITES } from "@/lib/sites";

// La prise de contact reste gratuite, indépendamment de la division.
export const LIBELLE_PROJET = { fr: "Soumettre mon projet", en: "Submit my project" } as const;

export function lienProjet(en: boolean, division?: string): string {
  const params = new URLSearchParams({ origine: "technologie", division: division || "technologie", langue: en ? "en" : "fr" });
  return URL_SITES.portail.replace(/\/$/, "") + "/soumettre?" + params;
}

export function BoutonProjet({ en = false, division }: { en?: boolean; division?: string }) {
  return (
    <a
      href={lienProjet(en, division)}
      className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#D4A017] px-2 py-0.5 text-[11px] font-extrabold text-[#0D1F5C] no-underline hover:no-underline hover:bg-[#E9C25A] min-[640px]:px-2.5 min-[640px]:text-xs"
    >
      {en ? LIBELLE_PROJET.en : LIBELLE_PROJET.fr}
    </a>
  );
}

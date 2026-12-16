import { URL_SITES } from "@/lib/sites";

/**
 * « Soumettre mon projet » — bouton permanent de la barre du groupe (décision du DG du 16/12/2026), à la
 * place d'AGROBOUSSOLE, comme sur AGROVITA : pastille or, visible à toutes les largeurs.
 * Il mène au guichet AGROVITA, qui encaisse les frais d'ouverture de dossier pour toutes les divisions
 * (décision D7 du 15/12/2026) : `/commander/FOD-01?division=<code>` — la commande porte la division.
 * Libellés repris de `CTA_PRINCIPAL.court` d'AGROVITA (lib/strategie.ts).
 */
export const LIBELLE_PROJET = { fr: "Soumettre mon projet", en: "Submit my project" } as const;

export function lienProjet(en: boolean, division?: string): string {
  const base = `${URL_SITES.agrovita}${en ? "/en" : ""}/commander/FOD-01`;
  return division ? `${base}?division=${encodeURIComponent(division)}` : base;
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

import { URL_SITES } from "@/lib/sites";

/**
 * AGROBOUSSOLE — produit d'appel du groupe, mis en évidence sur les cinq sites
 * (décision DG du 20/10/2026, option A) : bouton dans la barre du groupe et
 * encadré en tête du pied de page. Depuis le 16/12/2026, le bouton de la barre du groupe est
 * « Soumettre mon projet » (components/BoutonProjet.tsx) ; l'encadré du pied de page reste. Textes repris de la page AGROBOUSSOLE
 * d'AGROVITA (/ressources/agroboussole), sans formulation nouvelle.
 * Champ couvert (décision Q9 du DG, 22/10/2026) : sur les sites hors AGROVITA, le
 * bouton et l'encadré disent pour quels projets l'outil est fait. Dans la barre du
 * groupe, faute de place, la mention est portée par l'infobulle et le nom accessible ;
 * elle est visible dans le menu mobile et dans l'encadré.
 * Couleurs fixes, indépendantes des jetons de chaque site : or #D4A017 avec
 * texte navy (6,46:1), or clair #E9C25A sur navy profond (≥ 9:1).
 */
const lien = (en: boolean) => `${URL_SITES.agrovita}${en ? "/en" : ""}/ressources/agroboussole`;

/** Champ couvert par AGROBOUSSOLE (Q9, validé par le DG le 22/10/2026). */
export const CHAMP_AGROBOUSSOLE = {
  fr: "pour les projets agricoles, d'élevage et agro-industriels",
  en: "for farming, livestock and agri-business projects",
} as const;

/** Encadré en tête du pied de page. */
export function EncartAgroboussole({ en = false }: { en?: boolean }) {
  return (
    <div className="bg-[#0A1748] border-b border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:justify-between">
        <div className="border-l-4 border-[#D4A017] pl-4">
          <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#E9C25A]">
            {en ? "AGROBOUSSOLE · an XP-NOVA service" : "AGROBOUSSOLE · un service XP-NOVA"}
          </p>
          <p className="m-0 mt-1 text-lg font-semibold text-white">
            {en ? "Is your agricultural idea ready to become a project?" : "Votre idée agricole est-elle prête à devenir un projet ?"}
          </p>
          <p className="m-0 mt-1 text-sm text-white/80">
            {en ? "Free mini-assessment " : "Mini-évaluation gratuite "}
            {en ? CHAMP_AGROBOUSSOLE.en : CHAMP_AGROBOUSSOLE.fr}.
          </p>
        </div>
        <a
          href={lien(en)}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md bg-[#D4A017] px-5 font-bold text-[#0D1F5C] no-underline hover:no-underline hover:bg-[#E9C25A]"
        >
          {en ? "Start — free mini-assessment" : "Commencer — mini-évaluation gratuite"}
        </a>
      </div>
    </div>
  );
}

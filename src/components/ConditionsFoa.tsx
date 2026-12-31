import { FOA } from "@/content/foa";
import { URL_SITES } from "@/lib/sites";
import { LIBELLE_PROJET, lienProjet } from "./BoutonProjet";

export default function ConditionsFoa({ lang }: { lang: "fr" | "en" }) {
  const en = lang === "en";
  const contenu = FOA[lang];
  const paiement = URL_SITES.portail.replace(/\/$/, "") + "/portail/paiement";

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <header className="mb-8">
        <p className="mb-3 text-sm font-semibold tracking-wider text-[#805B00]">XP-NOVA · FOA V1.3</p>
        <h1 className="text-3xl font-bold leading-tight text-[#0D1F5C] sm:text-4xl">{contenu.titre}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[#36465C]">{contenu.intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a className="rounded bg-[#D4A017] px-5 py-3 font-semibold text-[#0D1F5C] no-underline hover:bg-[#E9C25A]" href={lienProjet(en)}>
            {LIBELLE_PROJET[lang]}
          </a>
          <a className="font-semibold text-[#0D1F5C] underline underline-offset-4" href={en ? "/en/faq" : "/faq"}>FAQ</a>
        </div>
      </header>

      {contenu.sections.map(({ titre, resume, texte, reglement }) => (
        <section key={titre} className="border-t border-[#DCE1EB] py-7 sm:grid sm:grid-cols-3 sm:gap-8">
          <h2 className="mb-3 text-xl font-bold leading-snug text-[#0D1F5C]">{titre}</h2>
          <div className="space-y-3 leading-7 text-[#36465C] sm:col-span-2">
            {resume && <p>{resume}</p>}
            <p>{texte}</p>
            {reglement && (
              <a className="inline-block font-semibold text-[#0D1F5C] underline underline-offset-4" href={paiement}>
                {contenu.payer}
              </a>
            )}
          </div>
        </section>
      ))}
    </article>
  );
}

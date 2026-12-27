import type { MetadataRoute } from "next";
import { URL_PRODUCTION } from "@/lib/indexation";
import { getFilieres, getSousFonctions } from "@/lib/referentiel";
import { languesPour } from "@/lib/alternates";

// Plan du site — référencé par robots.txt (il répondait 404 jusqu'ici).
// Liste à tenir à jour quand une page est ajoutée ou retirée.
// Chaque entrée porte ses liens hreflang fr / en / x-default (xhtml:link), les mêmes
// que le <head> de la page (src/lib/alternates.ts : fiches appariées par code).
const ROUTES = [
    "/",
    "/a-propos",
    "/contact",
    "/cycle-de-vie",
    "/domaines",
    "/faq",
    "/carrieres",
    // "/references" et "/en/references" : hors sitemap tant qu'elles sont vides (noindex).
    "/referentiel",
    "/filieres",
    "/services",
    "/en",
    "/en/a-propos",
    "/en/contact",
    "/en/cycle-de-vie",
    "/en/domaines",
    "/en/faq",
    "/en/carrieres",
    "/en/referentiel",
    "/en/filieres",
    "/en/services",
];

// Fiches du référentiel RT-TECH (50 sous-fonctions × 2 langues), générées depuis src/content.
const FICHES = [
    ...getSousFonctions("fr").map((sf) => `/referentiel/${sf.slug}`),
    ...getSousFonctions("en").map((sf) => `/en/referentiel/${sf.slug}`),
    ...getFilieres("fr").map((f) => `/filieres/${f.slug}`),
    ...getFilieres("en").map((f) => `/en/filieres/${f.slug}`),
];

// Date de la dernière révision publiée du site (<lastmod>), fixe : un `new Date()` au
// build ferait changer toutes les dates à chaque déploiement, même sans modification.
// À avancer quand le contenu des pages change.
const DATE_REVISION = "2026-10-25";

// Révision éditoriale ciblée du catalogue de services (FR/EN), le 23/12/2026.
const DATE_REVISION_PAGES: Record<string, string> = {
  "/": "2026-12-25",
  "/en": "2026-12-25",
  "/domaines": "2026-12-25",
  "/en/domaines": "2026-12-25",
  "/services": "2026-12-25",
  "/en/services": "2026-12-25",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [...ROUTES, ...FICHES].map((route) => {
    const langues = languesPour(route);
    return {
      url: `${URL_PRODUCTION}${route === "/" ? "" : route}`,
      lastModified: DATE_REVISION_PAGES[route] ?? DATE_REVISION,
      changeFrequency: "monthly",
      priority: route === "/" ? 1 : route === "/en" ? 0.8 : route.includes("/referentiel/") || route.includes("/filieres/") ? 0.5 : 0.6,
      ...(langues ? { alternates: { languages: langues } } : {}),
    };
  });
}

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { pageEquivalente, type Paire } from '@/lib/pages-miroir';
import { URL_SITES } from "@/lib/sites";
import BoutonWhatsApp from "@/components/BoutonWhatsApp";
import { BoutonProjet } from "@/components/BoutonProjet";

export interface Division {
  key: string;
  name: string;
  url: string;
  accentColor: string;
}

export interface UtilityBarProps {
  divisions: Division[];
  siteUrl?: string;
  showEmail?: boolean;
  showPortal?: boolean;
  showLanguageToggle?: boolean;
  currentLang?: 'fr' | 'en';
  onLanguageChange?: (lang: 'fr' | 'en') => void;
  className?: string;
  /** Clé de la division courante : rendue en badge non-cliquable. */
  currentKey?: string;
  /**
   * Fiches appariées FR ↔ EN par code (src/lib/alternates.ts, fournies par le layout) :
   * le bouton FR/EN mène à la fiche équivalente, comme les liens hreflang.
   */
  fiches?: readonly Paire[];
}

/**
 * Barre du groupe — charte A (lot 6 de la recette, 19/10/2026), commune aux cinq sites.
 * - Navy du groupe ; XP-NOVA (lien vers le portail), « Nos divisions », quatre badges
 *   aux accents de division de la charte (texte blanc ≥ 5,13:1) ; la division courante
 *   est un badge non cliquable (aria-current) à anneau blanc.
 * - Sous 768 px : une seule ligne, les badges passent dans « Nos divisions ▾ ».
 * - Collante avec la navigation, dans un même bloc (demande du DG, 20/10/2026) ; une seule ligne en mobile.
 * - « Soumettre mon projet » à la place d'AGROBOUSSOLE, toujours visible (décision du DG du 16/12/2026).
 */
export const UtilityBar: React.FC<UtilityBarProps> = ({
  divisions,
  siteUrl = URL_SITES.portail,
  showEmail = true,
  showLanguageToggle = true,
  currentLang = 'fr',
  onLanguageChange,
  className = '',
  currentKey,
  fiches = [],
}) => {
  const fr = currentLang === 'fr';
  // Bouton FR/EN : page équivalente dans l'autre langue (même table que les hreflang),
  // à défaut l'accueil de cette langue.
  const autreLangue = pageEquivalente(usePathname(), fr ? 'en' : 'fr', fiches);
  const libelleDivisions = fr ? 'Nos divisions' : 'Our divisions';

  const badge = (division: Division, grand = false) => {
    const classe = `inline-flex items-center gap-1 rounded-full font-extrabold text-white no-underline hover:no-underline ${
      grand ? 'rounded-md px-3.5 py-2.5 text-sm' : 'px-2.5 py-0.5 text-xs'
    }`;
    if (division.key === currentKey) {
      return (
        <strong key={division.key} aria-current="true" className={classe} style={{ background: division.accentColor, boxShadow: '0 0 0 2px #fff inset' }}>
          {division.name}
        </strong>
      );
    }
    return (
      <a key={division.key} href={division.url} target="_blank" rel="noopener" className={classe} style={{ background: division.accentColor }}>
        {division.name} <span aria-hidden>↗</span>
      </a>
    );
  };

  return (
    <div className={`bg-[#0D1F5C] text-white text-[13px] ${className}`}>
      <div className="max-w-6xl mx-auto flex items-center gap-2 min-h-10 px-3 max-[439px]:flex-wrap max-[439px]:py-1 min-[640px]:gap-3 min-[640px]:px-6">
        <a href={siteUrl} className="shrink-0 rounded px-1 py-0.5 font-extrabold min-[640px]:px-2 tracking-wide text-white no-underline hover:no-underline" aria-label={fr ? 'XP-NOVA — site principal' : 'XP-NOVA — main website'}>
          XP-NOVA
        </a>
        <nav className="flex items-center gap-2" aria-label={fr ? 'Sites des divisions' : 'Division websites'}>
          <span className="hidden lg:inline font-semibold">{libelleDivisions}</span>
          <span className="hidden lg:flex flex-wrap items-center gap-1.5">{divisions.map((d) => badge(d))}</span>
          <details className="relative lg:hidden">
            <summary className="flex min-h-10 cursor-pointer list-none items-center gap-1 whitespace-nowrap font-bold [&::-webkit-details-marker]:hidden">
              {libelleDivisions} <span aria-hidden>▾</span>
            </summary>
            <div className="absolute left-0 top-full z-[60] grid min-w-[230px] gap-2 rounded-b-md bg-[#0D1F5C] p-3 shadow-lg">
              {divisions.map((d) => badge(d, true))}
            </div>
          </details>
        </nav>
        <div className="ml-auto flex items-center gap-2 min-[640px]:gap-3">
          <BoutonWhatsApp lang={fr ? "fr" : "en"} />
          <BoutonProjet en={!fr} division={currentKey} />
          {showEmail && (
            <a href="mailto:hello@xp-nova.com" className="hidden text-white/90 hover:text-white xl:inline font-medium no-underline">
              hello@xp-nova.com
            </a>
          )}
          {showLanguageToggle && (
            onLanguageChange ? (
              <button
                onClick={() => onLanguageChange(fr ? 'en' : 'fr')}
                className="rounded border border-white/50 px-2 py-0.5 text-xs font-bold text-white hover:border-[#E9C25A] hover:text-[#E9C25A]"
                aria-label={fr ? 'EN — version anglaise' : 'FR — French version'}
              >
                {fr ? 'EN' : 'FR'}
              </button>
            ) : (
              <Link
                href={autreLangue}
                className="rounded border border-white/50 px-2 py-0.5 text-xs font-bold text-white no-underline hover:border-[#E9C25A] hover:text-[#E9C25A]"
                aria-label={fr ? 'EN — version anglaise' : 'FR — French version'}
              >
                {fr ? 'EN' : 'FR'}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
};

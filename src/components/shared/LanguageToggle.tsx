'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { pageEquivalente, type Paire } from '@/lib/pages-miroir';

export default function LanguageToggle({ currentLang, fiches }: { currentLang: 'fr' | 'en'; fiches: readonly Paire[] }) {
  const pathname = usePathname() || '/';
  const target = pageEquivalente(pathname, currentLang === 'fr' ? 'en' : 'fr', fiches);
  return (
    <Link
      href={target}
      className="rounded border border-white/50 px-2 py-0.5 text-xs font-bold text-white no-underline hover:border-[#E9C25A] hover:text-[#E9C25A]"
      aria-label={currentLang === 'fr' ? 'EN — version anglaise' : 'FR — French version'}
    >
      {currentLang === 'fr' ? 'EN' : 'FR'}
    </Link>
  );
}

'use client';

import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  external?: boolean;
}

export interface SharedNavigationProps {
  items: NavItem[];
  mobileBreakpoint?: number;
  className?: string;
  logoSrc?: string;
  logoAlt?: string;
  logoHref?: string;
}

/**
 * Navigation partagée - Style XP-NOVA
 * Compatible Next.js 14 et 16
 */
export const SharedNavigation: React.FC<SharedNavigationProps> = ({
  items,
  mobileBreakpoint = 1024,
  className = '',
  logoSrc = '/brand/logo_xpnova_color.png',
  logoAlt = 'XP-NOVA',
  logoHref = '/',
}) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(href);
  };

  return (
    <header className={`bg-white/95 backdrop-blur border-b border-[#E2E5EC] ${className}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between min-h-[60px] lg:min-h-[72px] px-6">
        {/* Logo */}
        <a href={logoHref} className="flex items-center" aria-label="XP-NOVA">
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={175}
            height={40}
            loading="eager"
            className="h-8 w-auto lg:h-10"
          />
        </a>

        {/* Menu desktop */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-5" aria-label="Navigation principale">
          {items.map((item) => {
            const active = item.active !== undefined ? item.active : isActive(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-current={active ? 'page' : undefined}
                className={`text-[0.88rem] xl:text-[0.95rem] font-semibold whitespace-nowrap no-underline ${
                  active
                    ? 'text-[#D4A017]'
                    : 'text-[#1A1A2E] hover:text-[#00289A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Bouton menu mobile */}
        <details className="lg:hidden">
          <summary className="inline-flex min-h-10 cursor-pointer list-none flex-col justify-center gap-1.5 p-2 [&::-webkit-details-marker]:hidden" aria-label="Ouvrir ou fermer le menu">
            <span className="block h-0.5 w-6 bg-[#0D1F5C]" />
            <span className="block h-0.5 w-6 bg-[#0D1F5C]" />
            <span className="block h-0.5 w-6 bg-[#0D1F5C]" />
          </summary>
          <nav className="absolute left-0 right-0 z-50 border-t border-[#E2E5EC] bg-white shadow-lg" aria-label="Navigation mobile">
            <div className="max-w-6xl mx-auto py-3 px-6 flex flex-col">
              {items.map((item) => {
                const active = item.active !== undefined ? item.active : isActive(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-current={active ? 'page' : undefined}
                    className={`py-2.5 font-semibold border-b border-[#E2E5EC] no-underline ${
                      active ? 'text-[#D4A017]' : 'text-[#1A1A2E]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        </details>
      </div>

    </header>
  );
};

export default SharedNavigation;

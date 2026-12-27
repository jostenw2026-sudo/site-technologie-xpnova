'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  external?: boolean;
}

export default function NavigationLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/' || href === '/en') {
      return pathname === href;
    }
    return pathname?.startsWith(href);
  };

  return (
    <>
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
                active ? 'text-[#D4A017]' : 'text-[#1A1A2E] hover:text-[#00289A]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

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
    </>
  );
}

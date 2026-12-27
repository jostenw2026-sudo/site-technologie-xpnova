import React from 'react';
import Image from 'next/image';
import NavigationLinks, { type NavItem } from '@/components/shared/NavigationLinks';

export type { NavItem } from '@/components/shared/NavigationLinks';

export interface SharedNavigationProps {
  items: NavItem[];
  mobileBreakpoint?: number;
  className?: string;
  logoSrc?: string;
  logoAlt?: string;
  logoHref?: string;
}

/** Navigation partagée XP-NOVA : structure et logo rendus côté serveur. */
export const SharedNavigation: React.FC<SharedNavigationProps> = ({
  items,
  mobileBreakpoint = 1024,
  className = '',
  logoSrc = '/brand/logo_xpnova_color.png',
  logoAlt = 'XP-NOVA',
  logoHref = '/',
}) => (
  <header className={`bg-white/95 backdrop-blur border-b border-[#E2E5EC] ${className}`}>
    <div className="max-w-6xl mx-auto flex items-center justify-between min-h-[60px] lg:min-h-[72px] px-6">
      <a href={logoHref} className="flex items-center" aria-label={logoAlt}>
        <Image
          src={logoSrc}
          alt={logoAlt}
          width={175}
          height={40}
          loading="eager"
          className="h-8 w-auto lg:h-10"
        />
      </a>
      <NavigationLinks items={items} />
    </div>
  </header>
);

export default SharedNavigation;

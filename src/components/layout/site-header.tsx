import { useTranslations } from 'next-intl';

import { DesktopNav } from './desktop-nav';
import { HeaderBar } from './header-bar';
import { HeaderLogo } from './header-logo';
import { MobileMenu } from './mobile-menu';

export function SiteHeader() {
  const translate = useTranslations('nav');

  return (
    <HeaderBar>
      <a
        href="#content"
        className="bg-card pointer-events-auto sr-only rounded-full px-4 py-2 focus:not-sr-only focus:absolute focus:top-1 focus:left-4"
      >
        {translate('skip')}
      </a>
      <div className="wrap">
        {/* Named, so page transitions leave the navbar where it is. */}
        <div
          style={{ viewTransitionName: 'site-header' }}
          className="glass group-data-scrolled/header:bg-ink/60 backdrop-saturate-150 group-data-scrolled/header:shadow-lg group-data-scrolled/header:backdrop-blur-2xl pointer-events-auto flex h-16 items-center justify-between gap-4 rounded-full pr-2.5 pl-5 transition-[background-color,box-shadow] duration-300"
        >
          <HeaderLogo />
          <DesktopNav />
          <MobileMenu />
        </div>
      </div>
    </HeaderBar>
  );
}

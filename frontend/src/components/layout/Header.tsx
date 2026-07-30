'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { Navbar } from './Navbar';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

/**
 * Transparent over the hero, then settles into a solid sand bar once the page
 * scrolls. `overlay` is false on pages that open with a light banner.
 */
export function Header({ overlay = true }: { overlay?: boolean }) {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || !overlay;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-700',
        solid
          ? 'bg-sand-50/95 py-4 shadow-[0_1px_0_0_rgb(31_27_21/0.08)] backdrop-blur-md'
          : 'bg-gradient-to-b from-ink-950/60 to-transparent py-7',
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 sm:px-8">
        <Logo tone={solid ? 'dark' : 'light'} />

        <Navbar tone={solid ? 'dark' : 'light'} className="hidden lg:flex" />

        <div className="flex items-center gap-4">
          <LanguageSwitcher tone={solid ? 'dark' : 'light'} className="hidden sm:block" />
          <Button
            href="/reservation"
            variant={solid ? 'primary' : 'light'}
            className="hidden px-6 py-3 sm:inline-flex"
          >
            {t('reserve')}
          </Button>
          <MobileMenu tone={solid ? 'dark' : 'light'} />
        </div>
      </div>
    </header>
  );
}

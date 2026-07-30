'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

import { LanguageSwitcher } from './LanguageSwitcher';
import { SocialLinks } from './SocialLinks';
import { Link, usePathname } from '@/lib/i18n/navigation';
import { mainNav } from '@/lib/constants/navigation';
import { cn } from '@/lib/utils/cn';

export function MobileMenu({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close on route change.
  useEffect(() => setOpen(false), [pathname]);

  // Lock the page behind the overlay and allow Escape to dismiss.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t('openMenu')}
        aria-expanded={open}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
      >
        <span
          className={cn('h-px w-6 transition-colors', tone === 'light' ? 'bg-white' : 'bg-ink-900')}
        />
        <span
          className={cn('h-px w-6 transition-colors', tone === 'light' ? 'bg-white' : 'bg-ink-900')}
        />
      </button>

      <div
        className={cn(
          'fixed inset-0 z-[60] bg-ink-950 transition-opacity duration-500 lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex h-full flex-col px-8 py-8">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl tracking-[0.18em] text-white">LYNATEL</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t('closeMenu')}
              className="text-3xl leading-none font-extralight text-white"
            >
              &times;
            </button>
          </div>

          <nav className="mt-16 flex flex-col gap-7">
            {mainNav.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="font-display text-3xl text-sand-100 transition-colors duration-500 hover:text-gold-400"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-8">
            <LanguageSwitcher tone="light" />
            <SocialLinks tone="light" />
          </div>
        </div>
      </div>
    </>
  );
}

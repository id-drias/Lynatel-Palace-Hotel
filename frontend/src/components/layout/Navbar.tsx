'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/lib/i18n/navigation';
import { mainNav } from '@/lib/constants/navigation';
import { cn } from '@/lib/utils/cn';

type Props = { tone?: 'dark' | 'light'; className?: string };

export function Navbar({ tone = 'dark', className }: Props) {
  const t = useTranslations('nav');
  const pathname = usePathname();

  return (
    <nav className={cn('items-center gap-9', className)}>
      {mainNav.map((item) => {
        const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'relative text-[0.6875rem] uppercase tracking-[0.22em] transition-colors duration-500',
              'after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-gold-500',
              'after:transition-all after:duration-500',
              active ? 'after:w-full' : 'after:w-0 hover:after:w-full',
              tone === 'light'
                ? cn('text-white/85 hover:text-white', active && 'text-white')
                : cn('text-ink-500 hover:text-ink-900', active && 'text-ink-900'),
            )}
          >
            {t(item.key)}
          </Link>
        );
      })}
    </nav>
  );
}

import { Link } from '@/lib/i18n/navigation';
import { cn } from '@/lib/utils/cn';

type Props = { tone?: 'dark' | 'light'; className?: string };

export function Logo({ tone = 'dark', className }: Props) {
  return (
    <Link
      href="/"
      className={cn('group flex flex-col leading-none', className)}
      aria-label="Lynatel Palace"
    >
      <span
        className={cn(
          'font-display text-2xl tracking-[0.18em] transition-colors duration-500',
          tone === 'light' ? 'text-white' : 'text-ink-900',
        )}
      >
        LYNATEL
      </span>
      <span
        className={cn(
          'mt-1 text-[0.5625rem] tracking-[0.5em] transition-colors duration-500',
          tone === 'light' ? 'text-gold-300' : 'text-gold-600',
        )}
      >
        PALACE
      </span>
    </Link>
  );
}

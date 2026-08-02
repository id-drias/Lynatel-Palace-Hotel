'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils/cn';

type Props = {
  children: React.ReactNode;
  /** Stagger index — each step adds 90ms. Keep runs short; 6+ starts to drag. */
  delay?: number;
  /** How far it travels. Small by design: it should read as a fade, not a slide. */
  distance?: 'sm' | 'md';
  as?: 'div' | 'section' | 'li' | 'article' | 'header';
  className?: string;
};

/**
 * Scroll-triggered entrance.
 *
 * Two rules drive the implementation:
 *
 * 1. Content must never be invisible without JS. The hidden state lives inside
 *    an `@media (scripting: enabled)` block in LynatelHome's stylesheet, so
 *    crawlers and no-JS visitors are served fully visible markup and never
 *    match the rule — no inline script, and nothing for React to trip over
 *    during hydration.
 * 2. It fires once. `toggleActions: play none none none` rather than replaying
 *    on scroll-up — re-animating content someone has already read is the
 *    fastest way to make an expensive site feel like a demo reel.
 */
export function Reveal({ children, delay = 0, distance = 'md', as = 'div', className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // No observer (or reduced motion) → show immediately, skip the animation.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      // Start a little before the element reaches the fold, so the motion has
      // finished by the time it is properly in view.
      { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Tag = as as 'div';

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      data-reveal={distance}
      data-shown={shown ? '' : undefined}
      style={delay ? ({ '--reveal-delay': `${delay * 90}ms` } as React.CSSProperties) : undefined}
      className={cn(className)}
    >
      {children}
    </Tag>
  );
}

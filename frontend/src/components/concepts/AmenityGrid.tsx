import { Stagger, TiltCard } from '@/components/motion';
import { amenities, type AmenityIcon } from '@/content/amenities';
import type { Locale } from '@/lib/i18n/config';

/**
 * The facilities grid.
 *
 * Line icons, drawn inline rather than pulled from an icon font: eight glyphs
 * at ~200 bytes each is cheaper than any package, they inherit `currentColor`
 * so the gold hover state costs nothing, and there is no flash of missing
 * glyphs before a font loads. Emoji were never an option — the design skill
 * rates them an anti-pattern for UI iconography, and they render as a different
 * picture on every platform.
 *
 * Each icon is decorative: the label beside it carries the meaning, so the SVG
 * is `aria-hidden` and a screen reader announces the tile exactly once.
 */

const ICONS: Record<AmenityIcon, React.ReactNode> = {
  wifi: (
    <>
      <path d="M2.5 8.6a15 15 0 0 1 19 0" />
      <path d="M5.6 12.1a10.4 10.4 0 0 1 12.8 0" />
      <path d="M8.7 15.6a6 6 0 0 1 6.6 0" />
      <circle cx="12" cy="19.2" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  'pool-indoor': (
    <>
      <path d="M3 8.5 12 3l9 5.5" />
      <path d="M3 14c1.5 0 1.5 1.2 3 1.2S7.5 14 9 14s1.5 1.2 3 1.2S13.5 14 15 14s1.5 1.2 3 1.2S19.5 14 21 14" />
      <path d="M3 18c1.5 0 1.5 1.2 3 1.2S7.5 18 9 18s1.5 1.2 3 1.2S13.5 18 15 18s1.5 1.2 3 1.2S19.5 18 21 18" />
    </>
  ),
  'pool-outdoor': (
    <>
      <circle cx="17.8" cy="5.6" r="2.6" />
      <path d="M7 14V6a2 2 0 0 1 4 0v8" />
      <path d="M7 9.6h4" />
      <path d="M3 17.4c1.5 0 1.5 1.2 3 1.2s1.5-1.2 3-1.2 1.5 1.2 3 1.2 1.5-1.2 3-1.2 1.5 1.2 3 1.2 1.5-1.2 3-1.2" />
      <path d="M3 20.9c1.5 0 1.5 1.2 3 1.2s1.5-1.2 3-1.2" />
    </>
  ),
  hammam: (
    <>
      <path d="M8 2.8c-1.2 1.4-1.2 2.8 0 4.2s1.2 2.8 0 4.2" />
      <path d="M12 2.2c-1.2 1.4-1.2 2.8 0 4.2s1.2 2.8 0 4.2" />
      <path d="M16 2.8c-1.2 1.4-1.2 2.8 0 4.2s1.2 2.8 0 4.2" />
      <path d="M3.6 14.4h16.8v.6a6.8 6.8 0 0 1-6.8 6.8h-3.2a6.8 6.8 0 0 1-6.8-6.8z" />
    </>
  ),
  fitness: (
    <>
      <path d="M3 9.5v5" />
      <path d="M6.5 6.5v11" />
      <path d="M17.5 6.5v11" />
      <path d="M21 9.5v5" />
      <path d="M6.5 12h11" />
    </>
  ),
  massage: (
    <>
      <path d="M12 21c0-5.8 3.6-10.2 9-10.8C20.5 16 16.6 20.3 12 21z" />
      <path d="M12 21C12 15.2 8.4 10.8 3 10.2 3.5 16 7.4 20.3 12 21z" />
      <path d="M12 21v-3.4" />
    </>
  ),
  salon: (
    <>
      <circle cx="6.2" cy="6.2" r="2.6" />
      <circle cx="6.2" cy="17.8" r="2.6" />
      <path d="M8.4 7.7 20 18.4" />
      <path d="M8.4 16.3 20 5.6" />
    </>
  ),
  parking: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <path d="M9.8 17.5V7h3.4a3.2 3.2 0 0 1 0 6.4H9.8" />
    </>
  ),
};

export function AmenityGrid({ locale }: { locale: Locale }) {
  return (
    // `tight` because there are eight tiles: at the standard 90ms step the last
    // one would land three quarters of a second after the first, which stops
    // reading as a cascade and starts reading as lag.
    <Stagger tight className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {amenities.map((amenity) => (
        <TiltCard
          key={amenity.slug}
          as="div"
          max={3}
          className="lyn-amenity lyn-glow-edge items-center text-center"
        >
          <span className="lyn-amenity-icon">
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {ICONS[amenity.icon]}
            </svg>
          </span>
          <span className="text-sm leading-snug text-ink-800">{amenity.label[locale]}</span>
        </TiltCard>
      ))}
    </Stagger>
  );
}

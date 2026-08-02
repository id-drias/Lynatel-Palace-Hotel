import Image from 'next/image';

import { ExperienceTabs, type ExperienceGroup } from './ExperienceTabs';
import { Reveal } from './Reveal';
import { contact, hotel, img, telHref } from '@/content/hotel';
import { rooms } from '@/content/rooms';
import { services } from '@/content/services';
import { Link } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/config';

/**
 * Animated homepage on the real Lynatel Palace brand.
 *
 * Everything visible here comes from `src/content/*` — the hotel's own copy,
 * photography, rooms and contact details. Nothing is invented: there are no
 * prices (the content has none), no guest testimonials and no awards, because
 * fabricating those for a trading business is a liability, not a design choice.
 *
 * Motion is CSS + one IntersectionObserver rather than an animation library:
 * it reuses the `--ease-luxe` curve already in tokens.css, adds no runtime
 * dependency, and inherits the global `prefers-reduced-motion` block.
 */

/** The handful of UI strings that aren't in the content files. */
const UI = {
  reserve: { fr: 'Réserver', ar: 'احجز' },
  stars: { fr: 'Hôtel quatre étoiles', ar: 'فندق أربع نجوم' },
  arrival: { fr: 'Arrivée', ar: 'تاريخ الوصول' },
  departure: { fr: 'Départ', ar: 'تاريخ المغادرة' },
  guests: { fr: 'Voyageurs', ar: 'المسافرون' },
  category: { fr: 'Catégorie', ar: 'الفئة' },
  anyCategory: { fr: 'Toutes catégories', ar: 'كل الفئات' },
  checkAvailability: { fr: 'Vérifier les disponibilités', ar: 'تحقق من التوفر' },
  roomsEyebrow: { fr: 'Hébergement', ar: 'الإقامة' },
  roomsTitle: { fr: 'Quatre catégories, une même exigence', ar: 'أربع فئات، والمعيار نفسه' },
  expEyebrow: { fr: 'Expériences', ar: 'التجارب' },
  expTitle: { fr: 'Table, bien-être et réceptions', ar: 'المائدة والاستجمام والحفلات' },
  dining: { fr: 'Restauration', ar: 'المطاعم' },
  wellness: { fr: 'Bien-être', ar: 'الاستجمام' },
  events: { fr: 'Événementiel', ar: 'المناسبات' },
  aboutEyebrow: { fr: "L'hôtel", ar: 'الفندق' },
  discover: { fr: "Découvrir l'hôtel", ar: 'اكتشف الفندق' },
  ctaTitle: { fr: 'Votre séjour commence ici', ar: 'إقامتكم تبدأ من هنا' },
  ctaBody: {
    fr: 'Notre équipe commerciale vous répond du dimanche au jeudi, et vous accompagne du choix de la chambre à l’organisation de votre événement.',
    ar: 'يجيبكم فريقنا التجاري من الأحد إلى الخميس، ويرافقكم من اختيار الغرفة إلى تنظيم مناسبتكم.',
  },
  callUs: { fr: 'Nous appeler', ar: 'اتصلوا بنا' },
  upTo: { fr: "Jusqu'à", ar: 'حتى' },
  adults: { fr: 'personnes', ar: 'أشخاص' },
  onRequest: { fr: 'Tarif sur demande', ar: 'السعر عند الطلب' },
  seeRoom: { fr: 'Voir la chambre', ar: 'عرض الغرفة' },
} as const;

type Dict = { fr: string; ar: string };
const t = (d: Dict, l: Locale) => d[l];

export function LynatelHome({ locale }: { locale: Locale }) {
  const diningItems = services.filter(
    (s) => s.category === 'restaurant' || s.category === 'tea_room',
  );
  const wellnessItems = services.filter((s) => s.category === 'wellness');
  const eventItems = services.filter((s) => s.category === 'events');

  const toItems = (list: typeof services) =>
    list.map((s) => ({
      slug: s.slug,
      name: s.name[locale],
      kicker: s.kicker[locale],
      description: s.description[locale],
      image: img(s.images[0]),
    }));

  const groups: ExperienceGroup[] = [
    { slug: 'dining', label: t(UI.dining, locale), items: toItems(diningItems) },
    { slug: 'wellness', label: t(UI.wellness, locale), items: toItems(wellnessItems) },
    { slug: 'events', label: t(UI.events, locale), items: toItems(eventItems) },
  ];

  return (
    <div className="lyn bg-sand-50 text-ink-800">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* No nav or footer here on purpose. The site's own <Header> already does
          what this concept's floating bar did — transparent over the hero, solid
          sand bar once scrolled — and it carries the language switcher and the
          focus-trapped MobileMenu. Duplicating it would mean two navs and a
          keyboard trap regression. Layout supplies both. */}
      <div>
        {/* ------------------------------------------------------- hero -- */}
        <section className="lyn-hero">
          <div className="lyn-hero-media">
            <Image
              src={img(hotel.media.heroBanner)}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <span aria-hidden="true" className="lyn-hero-scrim" />
            <span aria-hidden="true" className="lyn-bleed" />
          </div>

          <div className="lyn-hero-inner">
            <div className="lyn-enter flex flex-col items-center text-center">
              <p className="text-[0.6875rem] tracking-[0.34em] text-gold-300 uppercase">
                {t(UI.stars, locale)}
              </p>

              <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.75rem,8vw,6rem)] leading-[0.98] text-white">
                {hotel.name}
              </h1>

              <p className="lyn-enter-2 mt-6 font-display text-[clamp(1.125rem,2.6vw,1.75rem)] text-gold-300 italic">
                {hotel.tagline[locale]}
              </p>

              <p className="lyn-enter-3 mt-7 max-w-xl leading-relaxed text-sand-200/90">
                {hotel.intro[locale]}
              </p>
            </div>

            {/* Booking bar — labels stay visible; a placeholder-only field
                disappears the moment a value is entered. */}
            <form className="lyn-enter-4 lyn-book" action="/reservation">
              <div className="lyn-book-grid">
                <label className="lyn-field">
                  <span className="lyn-field-label">{t(UI.arrival, locale)}</span>
                  <input type="date" name="checkin" className="lyn-input" />
                </label>

                <label className="lyn-field">
                  <span className="lyn-field-label">{t(UI.departure, locale)}</span>
                  <input type="date" name="checkout" className="lyn-input" />
                </label>

                <label className="lyn-field">
                  <span className="lyn-field-label">{t(UI.guests, locale)}</span>
                  <select name="guests" className="lyn-input lyn-select" defaultValue="2">
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {t(UI.adults, locale)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="lyn-field">
                  <span className="lyn-field-label">{t(UI.category, locale)}</span>
                  <select name="room" className="lyn-input lyn-select" defaultValue="">
                    <option value="">{t(UI.anyCategory, locale)}</option>
                    {rooms.map((r) => (
                      <option key={r.slug} value={r.slug}>
                        {r.name[locale]}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="lyn-book-action">
                  <button type="submit" className="lyn-cta lyn-focus w-full justify-center">
                    <span>{t(UI.checkAvailability, locale)}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* ------------------------------------------------------ stats -- */}
        <section className="border-b border-ink-800/10 bg-sand-100">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-ink-800/10 lg:grid-cols-4">
            {hotel.stats.map((stat, i) => (
              <Reveal as="li" key={stat.value} delay={i} className="lyn-stat">
                <span className="block font-display text-3xl text-ink-900 sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-2 block text-[0.625rem] tracking-[0.26em] text-ink-500 uppercase">
                  {stat.label[locale]}
                </span>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* ------------------------------------------------------ rooms -- */}
        <section className="px-4 py-[var(--spacing-section)] sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="eyebrow rule-gold">{t(UI.roomsEyebrow, locale)}</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.05] text-ink-900">
                {t(UI.roomsTitle, locale)}
              </h2>
              <p className="mt-5 leading-relaxed text-ink-500">{hotel.aboutRooms[locale]}</p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room, i) => {
                const featured = i === 0;
                return (
                  <Reveal
                    as="article"
                    key={room.slug}
                    delay={i}
                    /* Wide rather than tall: spanning two rows forces a fixed
                       card height the content can't fill, which reads as a bug. */
                    className={`lyn-room group ${featured ? 'sm:col-span-2' : ''}`}
                  >
                    {/* Always a definite aspect ratio. A `fill` image inside a
                        flex-derived height is measured at zero by the lazy
                        loader and never fetches at all. */}
                    <div
                      className={`relative overflow-hidden ${
                        featured ? 'aspect-[16/10] lg:aspect-[2/1]' : 'aspect-[4/3]'
                      }`}
                    >
                      <Image
                        src={img(room.images[0])}
                        alt=""
                        fill
                        sizes={
                          featured
                            ? '(min-width:1024px) 66vw, 100vw'
                            : '(min-width:1024px) 33vw, 50vw'
                        }
                        className="lyn-img object-cover"
                      />
                      <span aria-hidden="true" className="lyn-img-veil" />
                      <span className="lyn-room-badge">
                        {room.surfaceM2} m² · {t(UI.upTo, locale)} {room.maxAdults}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-7">
                      <h3
                        className={`font-display text-ink-900 ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}
                      >
                        {room.name[locale]}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-500">
                        {room.description[locale]}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {room.specifications.slice(0, featured ? 5 : 3).map((spec) => (
                          <li key={spec.fr} className="lyn-chip">
                            {spec[locale]}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink-800/10 pt-5">
                        <span className="text-[0.6875rem] tracking-[0.2em] text-ink-500 uppercase">
                          {t(UI.onRequest, locale)}
                        </span>
                        <Link href={`/rooms/${room.slug}`} className="lyn-link lyn-focus">
                          {t(UI.seeRoom, locale)}
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ experiences -- */}
        <section className="bg-sand-100 px-4 py-[var(--spacing-section)] sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="eyebrow rule-gold">{t(UI.expEyebrow, locale)}</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.05] text-ink-900">
                {t(UI.expTitle, locale)}
              </h2>
            </Reveal>

            <Reveal className="mt-12">
              <ExperienceTabs groups={groups} />
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------------ about -- */}
        <section className="px-4 py-[var(--spacing-section)] sm:px-6">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal className="relative">
              <div className="lyn-float relative aspect-[4/5] overflow-hidden">
                <Image
                  src={img(hotel.media.aboutImages[0])}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="lyn-float-2 absolute -bottom-10 hidden aspect-square w-48 overflow-hidden shadow-[var(--shadow-lift)] ltr:-end-10 rtl:-end-10 lg:block">
                <Image
                  src={img(hotel.media.aboutImages[1])}
                  alt=""
                  fill
                  sizes="12rem"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={1}>
              <p className="eyebrow rule-gold">{t(UI.aboutEyebrow, locale)}</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.05] text-ink-900">
                {hotel.tagline[locale]}
              </h2>
              <p className="mt-6 leading-relaxed text-ink-500">{hotel.about[locale]}</p>
              <p className="mt-4 leading-relaxed text-ink-500">{hotel.aboutWellness[locale]}</p>
              <Link href="/about" className="lyn-ghost lyn-focus mt-9 inline-flex">
                {t(UI.discover, locale)}
              </Link>
            </Reveal>
          </div>
        </section>

        {/* -------------------------------------------------------- CTA -- */}
        <section className="px-4 pb-[var(--spacing-section)] sm:px-6">
          <Reveal className="relative mx-auto max-w-6xl overflow-hidden">
            <div className="lyn-finale">
              <Image
                src={img(hotel.media.aboutBanner)}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
              <span aria-hidden="true" className="lyn-finale-scrim" />
              <span aria-hidden="true" className="lyn-bleed lyn-bleed-warm" />

              <div className="relative z-10 flex flex-col items-center px-6 py-24 text-center sm:py-32">
                <p className="text-[0.6875rem] tracking-[0.34em] text-gold-300 uppercase">
                  {t(UI.reserve, locale)}
                </p>
                <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,5.5vw,4rem)] leading-[1.02] text-white">
                  {t(UI.ctaTitle, locale)}
                </h2>
                <p className="mt-6 max-w-lg leading-relaxed text-sand-200/90">
                  {t(UI.ctaBody, locale)}
                </p>

                <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
                  <Link href="/reservation" className="lyn-cta lyn-focus">
                    <span>{t(UI.reserve, locale)}</span>
                  </Link>
                  <a
                    href={telHref(contact.phones[0])}
                    className="lyn-ghost lyn-ghost-light lyn-focus"
                  >
                    {t(UI.callUs, locale)} · {contact.phones[0]}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------- css -- */

const CSS = `
.lyn {
  --lyn-ease: var(--ease-luxe, cubic-bezier(0.22, 1, 0.36, 1));
  --lyn-slow: 1100ms;
}

/* ---- Scroll reveal ------------------------------------------------------
   The hidden state is gated on \`scripting: enabled\`, which is true only when
   scripts can actually run. No-JS visitors and crawlers therefore never see
   the hidden rule at all, so every word is in the first paint — and because
   it is pure CSS there is no class to toggle, no inline script, and nothing
   for React to find mismatched during hydration. Browsers without the media
   feature simply skip the animation and show the content, which is the safe
   direction to fail in. */
@media (scripting: enabled) {
  .lyn [data-reveal] {
    opacity: 0;
    transform: translate3d(0, var(--reveal-y, 16px), 0);
    transition:
      opacity var(--lyn-slow) var(--lyn-ease) var(--reveal-delay, 0ms),
      transform var(--lyn-slow) var(--lyn-ease) var(--reveal-delay, 0ms);
    will-change: opacity, transform;
  }
  .lyn [data-reveal='sm'] { --reveal-y: 10px; }
  .lyn [data-reveal][data-shown] {
    opacity: 1;
    transform: none;
    will-change: auto;
  }
}

/* ---- Entrance on load (hero only) --------------------------------------- */
.lyn-enter, .lyn-enter-2, .lyn-enter-3, .lyn-enter-4 {
  animation: lyn-rise 1.3s var(--lyn-ease) both;
}
.lyn-enter-2 { animation-delay: 180ms; }
.lyn-enter-3 { animation-delay: 320ms; }
.lyn-enter-4 { animation-delay: 480ms; }
@keyframes lyn-rise {
  from { opacity: 0; transform: translate3d(0, 26px, 0); }
  to   { opacity: 1; transform: none; }
}

/* ---- Hero --------------------------------------------------------------- */
.lyn-hero { position: relative; display: flex; min-height: 100svh; align-items: center; overflow: hidden; }
.lyn-hero-media { position: absolute; inset: 0; }
.lyn-hero-scrim {
  position: absolute; inset: 0;
  background:
    linear-gradient(to top, rgba(11,10,8,0.92), rgba(11,10,8,0.25) 55%, rgba(11,10,8,0.55)),
    rgba(11,10,8,0.30);
}
.lyn-hero-inner {
  position: relative; z-index: 10;
  margin-inline: auto; width: 100%; max-width: 72rem;
  padding: 9rem 1.5rem 4rem;
}

/* Ambient light bleed — a slow warm pulse, never a flash. */
.lyn-bleed {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(38rem 30rem at 22% 18%, rgba(189, 154, 92, 0.22), transparent 66%),
    radial-gradient(44rem 34rem at 80% 78%, rgba(224, 203, 156, 0.16), transparent 68%);
  animation: lyn-pulse 14s ease-in-out infinite alternate;
}
.lyn-bleed-warm { mix-blend-mode: screen; opacity: 0.85; }
@keyframes lyn-pulse {
  from { opacity: 0.55; transform: scale(1); }
  to   { opacity: 1;    transform: scale(1.09); }
}

/* ---- Booking bar -------------------------------------------------------- */
.lyn-book {
  margin-top: 3.5rem;
  border-radius: 2px;
  padding: 0.5rem;
  background: rgba(251, 248, 243, 0.10);
  backdrop-filter: blur(22px) saturate(140%);
  -webkit-backdrop-filter: blur(22px) saturate(140%);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 30px 80px -40px rgba(0,0,0,0.85);
}
.lyn-book-grid {
  display: grid; gap: 1px;
  background: rgba(255,255,255,0.14);
  grid-template-columns: 1fr;
}
@media (min-width: 640px) { .lyn-book-grid { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px) { .lyn-book-grid { grid-template-columns: repeat(4, 1fr) auto; } }
.lyn-field {
  display: flex; flex-direction: column; gap: 0.375rem;
  padding: 0.9375rem 1.25rem; cursor: pointer;
  background: rgba(11, 10, 8, 0.55);
  transition: background 420ms var(--lyn-ease);
}
.lyn-field:hover { background: rgba(11, 10, 8, 0.40); }
.lyn-field-label {
  font-size: 0.5625rem; letter-spacing: 0.28em; text-transform: uppercase;
  color: var(--color-gold-300);
}
[dir='rtl'] .lyn-field-label { letter-spacing: 0; }
.lyn-input {
  width: 100%; min-height: 1.75rem; border: 0; background: transparent;
  color: #fff; font-family: inherit; font-size: 0.9375rem; outline: none; cursor: pointer;
}
.lyn-input::-webkit-calendar-picker-indicator { filter: invert(1); opacity: 0.5; cursor: pointer; }
.lyn-select { appearance: none; }
.lyn-select option { background: #14120e; color: #f5f0e7; }
.lyn-book-action { display: flex; padding: 0.5rem; background: rgba(11,10,8,0.55); }

/* ---- Buttons ------------------------------------------------------------ */
.lyn-cta {
  position: relative; display: inline-flex; align-items: center; justify-content: center;
  overflow: hidden; cursor: pointer; min-height: 2.75rem;
  padding: 0.8125rem 1.75rem; border-radius: 2px;
  font-size: 0.6875rem; letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--color-ink-950); background: var(--color-gold-500);
  transition: box-shadow 520ms var(--lyn-ease), transform 520ms var(--lyn-ease), background 520ms var(--lyn-ease);
}
[dir='rtl'] .lyn-cta { letter-spacing: 0; }
.lyn-cta > span { position: relative; z-index: 1; }
.lyn-cta::before {
  content: ''; position: absolute; inset: 0; transform: translateX(-120%);
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent);
  transition: transform 1100ms var(--lyn-ease);
}
.lyn-cta:hover {
  background: var(--color-gold-400);
  transform: translateY(-2px);
  box-shadow: 0 16px 42px -16px rgba(189, 154, 92, 0.85);
}
.lyn-cta:hover::before { transform: translateX(120%); }
.lyn-cta:active { transform: translateY(0); }

.lyn-ghost {
  display: inline-flex; align-items: center; min-height: 2.75rem; cursor: pointer;
  padding: 0.8125rem 1.75rem; border-radius: 2px;
  font-size: 0.6875rem; letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--color-ink-800); border: 1px solid rgba(31,27,21,0.25);
  transition: color 480ms var(--lyn-ease), border-color 480ms var(--lyn-ease), background 480ms var(--lyn-ease);
}
[dir='rtl'] .lyn-ghost { letter-spacing: 0; }
.lyn-ghost:hover {
  color: var(--color-gold-700);
  border-color: var(--color-gold-500);
  background: rgba(189,154,92,0.06);
}
.lyn-ghost-light { color: #fff; border-color: rgba(255,255,255,0.35); }
.lyn-ghost-light:hover { color: var(--color-gold-300); border-color: var(--color-gold-400); background: rgba(255,255,255,0.06); }

.lyn-link {
  font-size: 0.6875rem; letter-spacing: 0.18em; text-transform: uppercase;
  color: var(--color-gold-700);
  transition: color 420ms var(--lyn-ease);
}
[dir='rtl'] .lyn-link { letter-spacing: 0; }
.lyn-link:hover { color: var(--color-gold-600); }

/* ---- Stats -------------------------------------------------------------- */
.lyn-stat {
  background: var(--color-sand-100);
  padding: 2.5rem 1.5rem; text-align: center;
  transition: background 600ms var(--lyn-ease);
}
.lyn-stat:hover { background: var(--color-sand-50); }

/* ---- Cards: rooms + experiences ---------------------------------------- */
.lyn-room, .lyn-exp {
  display: flex; flex-direction: column; overflow: hidden;
  background: var(--color-sand-50);
  border: 1px solid rgba(31,27,21,0.09);
  border-radius: var(--radius-card, 2px);
  transition:
    transform 620ms var(--lyn-ease),
    box-shadow 620ms var(--lyn-ease),
    border-color 620ms var(--lyn-ease);
}
.lyn-exp { background: var(--color-sand-50); }
.lyn-room:hover, .lyn-exp:hover {
  transform: translateY(-6px);
  border-color: rgba(189,154,92,0.45);
  box-shadow: 0 34px 80px -40px rgba(31,27,21,0.55), 0 0 0 1px rgba(189,154,92,0.10);
}

/* Slow zoom + a veil that lifts, so the photo brightens on approach. */
.lyn-img { transition: transform 1400ms var(--lyn-ease); }
.group:hover .lyn-img { transform: scale(1.07); }
.lyn-img-veil {
  position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(to top, rgba(11,10,8,0.42), transparent 62%);
  transition: opacity 800ms var(--lyn-ease);
}
.group:hover .lyn-img-veil { opacity: 0.55; }

.lyn-room-badge {
  position: absolute; bottom: 1rem; inset-inline-start: 1rem;
  padding: 0.375rem 0.75rem; border-radius: 2px;
  font-size: 0.625rem; letter-spacing: 0.16em; text-transform: uppercase;
  color: #fff; background: rgba(11,10,8,0.55);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.18);
}
[dir='rtl'] .lyn-room-badge { letter-spacing: 0; }

.lyn-chip {
  font-size: 0.6875rem; padding: 0.25rem 0.625rem; border-radius: 9999px;
  color: var(--color-ink-500);
  background: var(--color-sand-100);
  border: 1px solid rgba(31,27,21,0.08);
  transition: border-color 480ms var(--lyn-ease), color 480ms var(--lyn-ease);
}
.lyn-room:hover .lyn-chip, .lyn-exp:hover .lyn-chip {
  color: var(--color-ink-800); border-color: rgba(189,154,92,0.35);
}

/* ---- Tabs --------------------------------------------------------------- */
.lyn-tablist {
  display: flex; flex-wrap: wrap; gap: 0.5rem;
  border-bottom: 1px solid rgba(31,27,21,0.10); padding-bottom: 0.75rem;
}
.lyn-tab {
  position: relative; cursor: pointer; min-height: 2.75rem;
  padding: 0.5rem 1.125rem; border-radius: 9999px;
  font-size: 0.6875rem; letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--color-ink-500);
  transition: color 480ms var(--lyn-ease), background 480ms var(--lyn-ease);
}
[dir='rtl'] .lyn-tab { letter-spacing: 0; }
.lyn-tab:hover { color: var(--color-ink-900); background: rgba(31,27,21,0.04); }
.lyn-tab[data-selected] { color: var(--color-gold-700); background: rgba(189,154,92,0.10); }
.lyn-tab:focus-visible { outline: 2px solid var(--color-gold-500); outline-offset: 3px; }

/* Panels crossfade; cards inside stagger in behind them. */
.lyn-panel { animation: lyn-panel-in 760ms var(--lyn-ease) both; }
@keyframes lyn-panel-in {
  from { opacity: 0; transform: translate3d(0, 12px, 0); }
  to   { opacity: 1; transform: none; }
}
.lyn-panel[data-selected] .lyn-exp {
  animation: lyn-panel-in 820ms var(--lyn-ease) both;
  animation-delay: calc(var(--i, 0) * 90ms);
}

/* ---- Floating imagery --------------------------------------------------- */
.lyn-float  { animation: lyn-float 11s ease-in-out infinite alternate; }
.lyn-float-2 { animation: lyn-float 13s ease-in-out infinite alternate-reverse; }
@keyframes lyn-float {
  from { transform: translate3d(0, -6px, 0); }
  to   { transform: translate3d(0, 8px, 0); }
}

/* ---- Finale ------------------------------------------------------------- */
.lyn-finale { position: relative; overflow: hidden; border-radius: var(--radius-card, 2px); }
.lyn-finale-scrim {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(11,10,8,0.90), rgba(11,10,8,0.55));
}

.lyn-focus:focus-visible {
  outline: 2px solid var(--color-gold-500);
  outline-offset: 3px;
}

/* The global reduced-motion block in globals.css already neutralises
   durations; this additionally stops the looping ambient animations. */
@media (prefers-reduced-motion: reduce) {
  .lyn-bleed, .lyn-float, .lyn-float-2 { animation: none; }
  .lyn-room:hover, .lyn-exp:hover { transform: none; }
  .lyn [data-reveal] { opacity: 1; transform: none; transition: none; }
}
`;

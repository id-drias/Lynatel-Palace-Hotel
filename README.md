# Lynatel Palace — Hotel Website

Rebuild of [lynatelpalace.com](https://www.lynatelpalace.com/fr/) as a decoupled stack:
a **Django + Django REST Framework** backend and a **Next.js (App Router, TypeScript)** frontend.

The structure below mirrors the sections of the current site — home, presentation, rooms,
services, gallery, events, contact — and adds the two things the old site shipped in its
JavaScript bundle but never rendered: **online reservations** and **guest reviews**.

---

## Repository layout

```
Lynatel-Palace-Hotel/
├── backend/            Django 5 + DRF API and back-office
├── frontend/           Next.js 15 App Router site
├── docker-compose.yml  postgres + backend + frontend
├── .editorconfig
└── README.md
```

---

## Backend — `backend/`

```
backend/
├── manage.py
├── Dockerfile
├── pyproject.toml            ruff + mypy config
├── pytest.ini
├── .env.example              copy to .env
├── requirements/
│   ├── base.txt              Django, DRF, filters, CORS, spectacular, psycopg, Pillow
│   ├── dev.txt               pytest, factory-boy, ruff, mypy
│   └── prod.txt              gunicorn, whitenoise, sentry
├── config/                   project package (no app code here)
│   ├── settings/
│   │   ├── base.py           shared settings
│   │   ├── dev.py            DEBUG, console email, open CORS
│   │   ├── prod.py           HSTS, secure cookies, SMTP, whitenoise
│   │   └── test.py           sqlite in-memory, fast hashers
│   ├── urls.py               /admin, /api/v1/*, /api/schema, /api/docs
│   ├── asgi.py
│   └── wsgi.py
├── apps/
│   ├── common/               abstract models + shared plumbing
│   │   ├── models.py         TimeStampedModel, TranslationModel, PublishableModel
│   │   ├── pagination.py     DefaultPagination (page_size 12)
│   │   ├── permissions.py    mixins.py  utils.py  exceptions.py
│   │   └── tests/
│   ├── rooms/                Room, RoomTranslation, RoomSpecification, RoomImage
│   ├── gallery/              MediaCategory (+translation), MediaAsset
│   ├── services/             Service (+translation), EventHall (+translation)
│   ├── reservations/         Reservation, ReservationRoom
│   ├── reviews/              Review (moderated)
│   ├── blog/                 Article, ArticleTranslation
│   └── contact/              ContactMessage
├── locale/{fr,ar,en}/        gettext catalogues for API-side strings
├── templates/emails/         reservation / contact / review notifications
├── static/  media/           collected static, uploaded media
└── scripts/seed_demo_data.py
```

### Every app has the same shape

| File | Responsibility |
|---|---|
| `models.py` | database schema |
| `serializers.py` | request/response shaping and validation |
| `views.py` | thin viewsets |
| `selectors.py` | read queries (keeps views free of ORM chains) |
| `services.py` | write logic and side effects (emails, reference codes) |
| `filters.py` | django-filter query params |
| `urls.py` | DRF router |
| `admin.py` | back-office |
| `tests/` | `test_models.py`, `test_api.py` |

### API surface

```
GET  /api/v1/rooms/                 list room types
GET  /api/v1/rooms/{slug}/          one room + specs, images, video
GET  /api/v1/gallery/media/         paginated images, ?category=
GET  /api/v1/gallery/categories/    filter tabs
GET  /api/v1/services/              restaurants, tea lounge, wellness, events
GET  /api/v1/services/halls/        event halls with capacity
POST /api/v1/reservations/          reservation request (throttled 10/h)
GET  /api/v1/reviews/               approved reviews, ?room=
POST /api/v1/reviews/               submit a review, moderated (throttled 3/h)
GET  /api/v1/blog/articles/         news and events
GET  /api/v1/blog/articles/{slug}/
POST /api/v1/contact/messages/      contact form (throttled 5/h)
GET  /api/schema/  /api/docs/       OpenAPI + Swagger UI
```

### Translation strategy

Content is translated with **one child row per language** (`RoomTranslation`,
`ServiceTranslation`, `ArticleTranslation`, …), the same shape the current site uses, so
editors can translate fr and ar independently. The active language comes from the
`Accept-Language` header via `LocaleMiddleware` — the frontend forwards the locale of the
current route, so URLs stay a frontend concern.

---

## Frontend — `frontend/`

```
frontend/
├── package.json
├── next.config.mjs           next-intl plugin, remote image patterns
├── tsconfig.json             @/* -> ./src/*
├── postcss.config.mjs        Tailwind v4
├── eslint.config.mjs  .prettierrc  .env.example  Dockerfile
├── public/
│   ├── icons/  fonts/
│   └── images/{rooms,gallery,blog}/
└── src/
    ├── middleware.ts                 next-intl locale routing
    ├── app/
    │   ├── [locale]/
    │   │   ├── layout.tsx            <html lang dir>, Header/Footer, i18n provider
    │   │   ├── page.tsx              Accueil
    │   │   ├── about/                Présentation
    │   │   ├── rooms/                Hébergement
    │   │   │   └── [slug]/           room detail
    │   │   ├── services/             Services
    │   │   ├── gallery/              Galerie
    │   │   ├── blog/                 Événements
    │   │   │   └── [slug]/
    │   │   ├── contact/              Contact
    │   │   ├── reservation/          booking request flow (new)
    │   │   ├── loading.tsx  error.tsx  not-found.tsx
    │   ├── api/revalidate/route.ts   ISR webhook called by the Django admin
    │   ├── sitemap.ts                per-locale sitemap
    │   └── robots.ts
    ├── components/
    │   ├── layout/       Header, Navbar, MobileMenu, LanguageSwitcher, Footer,
    │   │                 ContactBlock, SocialLinks, Logo
    │   ├── ui/           Button, Input, Textarea, Select, Checkbox, Card, Badge,
    │   │                 Container, SectionTitle, Spinner, Skeleton, Modal, Rating
    │   ├── sections/     Hero, VideoTour, RoomsPreview, DiningSection,
    │   │                 WellnessSection, EventsSection, GalleryPreview,
    │   │                 ReviewsSection, ArticlesPreview, LocationMap
    │   ├── rooms/        RoomCard, RoomGrid, RoomGallery, RoomSpecs, RoomVideo, RoomPrice
    │   ├── gallery/      GalleryFilters, GalleryGrid, Lightbox
    │   ├── reservation/  ReservationForm, DateRangePicker, RoomSelector, GuestCounter,
    │   │                 BoardSelector, ReservationSummary, ReservationSuccess
    │   ├── reviews/      ReviewList, ReviewCard, ReviewForm
    │   ├── contact/      ContactForm, ContactInfo, MapEmbed
    │   ├── blog/         ArticleCard, ArticleList, ArticleBody
    │   └── services/     ServiceSection, EventHallCard
    ├── lib/
    │   ├── api/          client.ts (typed fetch + ApiError), endpoints.ts,
    │   │                 rooms.ts, gallery.ts, services.ts, reviews.ts,
    │   │                 reservations.ts, contact.ts, blog.ts
    │   ├── i18n/         config.ts (locales, direction), navigation.ts, request.ts
    │   ├── validation/   contact.ts, reservation.ts, review.ts (zod, shared client+server)
    │   ├── utils/        cn.ts, format.ts, dates.ts, seo.ts, structured-data.ts
    │   └── constants/    site.ts, contact.ts, navigation.ts
    ├── hooks/            useMediaQuery, useLockBodyScroll, useInfiniteScroll,
    │                     useLightbox, useIsRtl
    ├── types/            room, media, service, reservation, review, article, api
    ├── messages/         fr.json, ar.json
    └── styles/           globals.css, tokens.css
```

### Conventions

- **Server Components by default.** Only files that need state or browser APIs start with
  `'use client'` — forms, the lightbox, the mobile menu, the carousels.
- **Routing is locale-first**: `/fr/...` and `/ar/...` are generated by `next-intl`.
  `LanguageSwitcher` swaps the locale on the *current* pathname instead of rewriting the URL
  string by hand.
- **Arabic is RTL**: `dir` is set on `<html>` from `getDirection(locale)`.
- **One API entry point**: every request goes through `lib/api/client.ts`, which attaches
  `Accept-Language`, applies ISR tags and throws a typed `ApiError`.
- **Dates are exchanged as plain `YYYY-MM-DD`** — no timezone arithmetic on the client.

### Improvements over the current site, wired into this structure

| Current site | Here |
|---|---|
| No booking path; a full booking bundle shipped but never mounted | `/[locale]/reservation` + `POST /reservations/` |
| Reviews component present, API returns nothing | moderated `Review` model + admin workflow |
| No price, capacity or inventory on rooms | `base_price`, `max_adults`, `total_units` |
| Contact info duplicated in 4 templates | `lib/constants/contact.ts` |
| Empty `alt=""` everywhere | `alt_text` stored per image |
| No canonical, hreflang, OpenGraph or JSON-LD | `lib/utils/seo.ts`, `structured-data.ts`, `sitemap.ts` |
| `<il>` instead of `<li>` in room specs | `RoomSpecs` renders a real list |
| Hero image marked `loading="lazy"` | `Hero` uses `priority` |

---

## Getting started

Backend:

```bash
cd backend && python -m venv .venv && .venv/Scripts/activate && pip install -r requirements/dev.txt
```

```bash
cd backend && cp .env.example .env && python manage.py makemigrations && python manage.py migrate && python manage.py runserver
```

Frontend:

```bash
cd frontend && npm install && cp .env.example .env && npm run dev
```

Or both at once:

```bash
docker compose up --build
```

API docs: http://127.0.0.1:8000/api/docs · Site: http://localhost:3000/fr

### End-to-end tests

`frontend/e2e/` holds a Playwright suite covering the mobile navigation's
accessibility contract — `inert` on the closed panel, the focus trap, focus
restoration, and 44px touch targets — run against an iPhone 13 profile in both
locales. These only reproduce below the `lg` breakpoint: at desktop widths the
panel is `display: none` and every focus assertion passes vacuously.

The device profile runs on WebKit, which must be downloaded once:

```bash
cd frontend && npx playwright install webkit
```

```bash
cd frontend && npm run test:e2e        # npm run test:e2e:ui for the inspector
```

The suite starts a dev server itself, or reuses one already on port 3000.

---

## Status

Scaffolding only. Models, settings, routing, the API client and the i18n setup are written;
serializers, views, admin, components and styles are stubs marked with `TODO`. No migrations
have been generated yet, and package versions in `package.json` / `requirements/` should be
confirmed against the latest releases before the first install.

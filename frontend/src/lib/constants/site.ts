export const site = {
  name: 'Lynatel Palace',
  stars: 4,
  city: 'Ouargla',
  country: 'DZ',
  coordinates: { lat: 31.942109, lng: 5.303871 },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
} as const;

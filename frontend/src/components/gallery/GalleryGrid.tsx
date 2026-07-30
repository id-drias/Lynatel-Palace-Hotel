'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';

import { GalleryFilters, type FilterOption } from './GalleryFilters';
import { Lightbox } from './Lightbox';
import { img } from '@/content/hotel';

export type GalleryGroup = { slug: string; label: string; images: string[] };

type Props = { groups: GalleryGroup[]; allLabel: string };

export function GalleryGrid({ groups, allLabel }: Props) {
  const [active, setActive] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const options: FilterOption[] = [
    { slug: 'all', label: allLabel },
    ...groups.map((group) => ({ slug: group.slug, label: group.label })),
  ];

  const images = useMemo(() => {
    if (active === 'all') return groups.flatMap((group) => group.images);
    return groups.find((group) => group.slug === active)?.images ?? [];
  }, [active, groups]);

  return (
    <div>
      <GalleryFilters
        options={options}
        active={active}
        onChange={(slug) => {
          setActive(slug);
          setLightboxIndex(null);
        }}
      />

      <div className="mt-16 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {images.map((src, index) => (
          <button
            key={`${active}-${src}`}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="group relative block w-full overflow-hidden break-inside-avoid"
          >
            <Image
              src={img(src)}
              alt=""
              width={600}
              height={index % 3 === 0 ? 800 : 450}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="img-zoom h-auto w-full object-cover"
            />
            <span className="absolute inset-0 bg-ink-950/0 transition-colors duration-700 group-hover:bg-ink-950/25" />
          </button>
        ))}
      </div>

      {lightboxIndex !== null ? (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      ) : null}
    </div>
  );
}

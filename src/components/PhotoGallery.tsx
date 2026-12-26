import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { BUSINESS, GALLERY_PHOTOS } from '../data/business';

const TILT_CLASSES = [
  'md:-rotate-[1.4deg]',
  'md:rotate-[1.1deg]',
  'md:-rotate-[0.8deg]',
  'md:rotate-[1.4deg]',
  'md:rotate-[1deg]',
  'md:-rotate-[1.2deg]',
  'md:rotate-[0.9deg]',
  'md:-rotate-[1deg]',
];

export function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const current = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="photos"
      className="scroll-mt-24 py-16 sm:py-24 bg-cream border-t border-ink/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-brick">
              <Camera className="h-3.5 w-3.5" />
              Postcards from Mission Blvd
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.025em] text-ink leading-[1.05]">
              Real shots from the bays.
            </h2>
            <p className="mt-2.5 text-[16px] text-walnut">
              Tap any polaroid to enlarge—credited directly to Yelp contributors and Great Mission
              Car Wash.
            </p>
          </div>
          <a
            href={BUSINESS.yelpPhotosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex self-start sm:self-auto items-center gap-2 rounded-full border-2 border-ink bg-paper px-5 py-2.5 text-[13.5px] font-bold text-ink hover:bg-butter retro-shadow-sm transition"
          >
            All Yelp photos
            <ExternalLink className="h-4 w-4 text-brick" />
          </a>
        </div>

        {/* Polaroid 4×2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group text-left bg-white border-2 border-ink p-2.5 pb-4 shadow-[5px_5px_0_rgba(30,24,20,0.16)] transition-all duration-200 hover:rotate-0 hover:scale-[1.03] hover:z-10 hover:shadow-[7px_7px_0_rgba(30,24,20,0.88)] focus:outline-none focus-visible:ring-4 focus-visible:ring-mustard ${TILT_CLASSES[index % TILT_CLASSES.length]}`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden border border-ink/20 bg-sand">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 font-display font-bold text-[15px] text-ink leading-snug">
                {photo.title}
              </p>
              <p className="mt-0.5 text-[11.5px] text-walnut">
                {photo.credit} · {photo.date}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {current && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/88 p-4 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl bg-paper overflow-hidden border-2 border-ink retro-shadow-ink"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-forest text-[#FFF7EB] border-b-2 border-ink">
              <div className="min-w-0 pr-3">
                <h3 className="font-display font-bold text-[17px] sm:text-[19px] truncate">
                  {current.title}
                </h3>
                <p className="text-[12px] text-[#FFF7EB]/75 truncate">
                  Photo: {current.credit} · {current.date} · {activeIndex + 1} /{' '}
                  {GALLERY_PHOTOS.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#FFF7EB]/60 bg-ink/25 text-[#FFF7EB] hover:bg-brick transition"
                aria-label="Close photo viewer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-ink max-h-[68vh] min-h-[260px]">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink border-2 border-ink hover:bg-mustard transition"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length)}
                className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink border-2 border-ink hover:bg-mustard transition"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-cream border-t-2 border-ink text-[13.5px] text-walnut">
              <p>{current.caption}</p>
              <a
                href={BUSINESS.yelpPhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-brick hover:text-forest font-bold whitespace-nowrap"
              >
                View on Yelp
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

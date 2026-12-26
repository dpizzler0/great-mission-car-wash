import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { BUSINESS, GALLERY_PHOTOS } from '../data/business';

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
      className="scroll-mt-24 py-16 sm:py-24 bg-[#F6FAF8] border-t border-mission-800/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mission-100 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-mission-800">
              <Camera className="h-3.5 w-3.5" />
              On-Site Photos
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-mission-950">
              See the bays before you pull in
            </h2>
            <p className="mt-2.5 text-[16px] text-mission-950/70">
              Customer and owner snapshots from Yelp showing our open bays, rainbow triple foam,
              truck &amp; RV catwalk, changers, and bagged ice station.
            </p>
          </div>
          <a
            href={BUSINESS.yelpPhotosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex self-start sm:self-auto items-center gap-2 rounded-xl border border-mission-800/15 bg-white px-4 py-2.5 text-[14px] font-semibold text-mission-900 hover:bg-mission-50 transition"
          >
            All Yelp photos
            <ExternalLink className="h-4 w-4 text-brick-500" />
          </a>
        </div>

        {/* Top showcase row: wide landscape exterior + portrait rainbow foam */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {GALLERY_PHOTOS.slice(0, 2).map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group relative overflow-hidden rounded-2xl border border-mission-800/12 bg-mission-950 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-hydro-500 ${
                index === 0
                  ? 'md:col-span-8 h-[270px] sm:h-[360px] lg:h-[420px]'
                  : 'md:col-span-4 h-[340px] md:h-[360px] lg:h-[420px]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 sm:p-4 pt-12">
                <p className="font-display font-bold text-[15px] sm:text-[16px] text-white leading-snug">
                  {photo.title}
                </p>
                <p className="mt-0.5 text-[11.5px] text-white/75">
                  Photo: {photo.credit} ({photo.date})
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom balanced 3x2 grid for the remaining 6 landscape photos */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_PHOTOS.slice(2).map((photo, offset) => {
            const index = offset + 2;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative overflow-hidden rounded-2xl border border-mission-800/12 bg-mission-950 text-left aspect-[16/10] w-full focus:outline-none focus-visible:ring-4 focus-visible:ring-hydro-500"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 sm:p-4 pt-12">
                  <p className="font-display font-bold text-[15px] text-white leading-snug">
                    {photo.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-white/75">
                    Photo: {photo.credit} ({photo.date})
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-[12.5px] text-mission-950/60">
          All gallery photos are credited to their respective Yelp contributors and Great Mission
          Car Wash. Tap any photo to enlarge.
        </p>
      </div>

      {/* Lightbox Modal */}
      {current && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-3xl bg-[#0B1E19] overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10">
              <div className="min-w-0 pr-3">
                <h3 className="font-display font-bold text-[16px] sm:text-[18px] text-white truncate">
                  {current.title}
                </h3>
                <p className="text-[12px] text-white/65 truncate">
                  Photo: {current.credit} · {current.date} · {activeIndex + 1} /{' '}
                  {GALLERY_PHOTOS.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition"
                aria-label="Close photo viewer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black max-h-[70vh] min-h-[280px]">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 border border-white/20 transition"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length)}
                className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 border border-white/20 transition"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#091814] text-[13.5px] text-white/80">
              <p>{current.caption}</p>
              <a
                href={BUSINESS.yelpPhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sun-400 hover:text-sun-100 font-semibold whitespace-nowrap"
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

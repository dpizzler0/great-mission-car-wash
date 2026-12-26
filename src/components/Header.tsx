import { useEffect, useState } from 'react';
import { Menu, Phone, X, Navigation } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#wash-guide', label: 'Wash Guide' },
  { href: '#rates', label: 'Rates & Stations' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#photos', label: 'Photos' },
  { href: '#faq', label: 'FAQ' },
  { href: '#visit', label: 'Visit' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-mission-800/10 bg-[#F6FAF8]/92 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-hydro-500 rounded-lg"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="flex flex-col leading-none">
            <span className="font-display font-extrabold text-[17px] sm:text-[18px] tracking-tight text-mission-800">
              Great Mission
            </span>
            <span className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-brick-600 mt-0.5">
              Car Wash · Ontario
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-lg text-[14px] font-semibold text-mission-950/80 hover:text-mission-800 hover:bg-mission-100/70 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl bg-mission-800 px-4 py-2.5 text-[14px] font-semibold text-white shadow-sm hover:bg-mission-700 active:scale-[0.98] transition"
          >
            <Phone className="h-4 w-4 text-sun-400" />
            <span className="font-mono tabular-nums tracking-tight">{BUSINESS.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-mission-800/15 bg-white text-mission-950 hover:bg-mission-50 transition"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-mission-800/10 bg-white px-4 pt-3 pb-5 shadow-lg"
        >
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-mission-950 hover:bg-mission-50 transition"
              >
                <span>{link.label}</span>
                <span className="text-mission-800/40" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-mission-800 px-3 py-3 text-[14px] font-semibold text-white"
            >
              <Phone className="h-4 w-4 text-sun-400" />
              Call Now
            </a>
            <a
              href={BUSINESS.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-hydro-600 px-3 py-3 text-[14px] font-semibold text-white"
            >
              <Navigation className="h-4 w-4" />
              Directions
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

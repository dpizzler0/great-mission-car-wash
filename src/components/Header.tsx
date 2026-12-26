import { useEffect, useState } from 'react';
import { Menu, Navigation, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#rates', label: 'Rates' },
  { href: '#wash-guide', label: 'Bay Steps' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#reviews', label: 'Voices' },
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
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brick rounded-lg"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:-rotate-3" />
          <span className="flex items-baseline gap-2 leading-none">
            <span className="font-display font-extrabold text-[21px] sm:text-[23px] tracking-[-0.02em] text-forest">
              Great Mission
            </span>
            <span className="hidden sm:inline text-[10.5px] font-bold tracking-[0.16em] uppercase text-brick">
              Car Wash
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-5" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-ink/85 hover:text-brick hover:underline decoration-2 underline-offset-8 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[13px] font-bold text-paper border-2 border-ink hover:bg-forest-dark active:translate-y-px transition"
          >
            <Phone className="h-3.5 w-3.5 text-mustard" />
            <span className="font-mono tabular-nums tracking-tight">{BUSINESS.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink hover:bg-butter transition"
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
          className="lg:hidden border-t-2 border-ink bg-paper px-4 pt-3 pb-5 shadow-lg"
        >
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-bold text-ink hover:bg-sand/70 transition"
              >
                <span>{link.label}</span>
                <span className="text-brick" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-forest px-3 py-2.5 text-[14px] font-bold text-paper"
            >
              <Phone className="h-4 w-4 text-mustard" />
              Call Now
            </a>
            <a
              href={BUSINESS.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-mustard px-3 py-2.5 text-[14px] font-bold text-ink"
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

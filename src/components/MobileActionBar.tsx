import { Navigation, Phone, RotateCw } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function MobileActionBar() {
  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-mission-800/15 bg-white/95 backdrop-blur-md shadow-[0_-8px_28px_rgba(7,44,35,0.12)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex flex-col items-center justify-center gap-0.5 rounded-xl bg-mission-800 py-2.5 text-white text-[12px] font-bold active:scale-[0.98] transition"
        >
          <Phone className="h-4 w-4 text-sun-400" />
          <span>Call</span>
        </a>
        <a
          href={BUSINESS.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center justify-center gap-0.5 rounded-xl bg-hydro-600 py-2.5 text-white text-[12px] font-bold active:scale-[0.98] transition"
        >
          <Navigation className="h-4 w-4" />
          <span>Directions</span>
        </a>
        <a
          href="#wash-guide"
          className="inline-flex flex-col items-center justify-center gap-0.5 rounded-xl bg-mission-50 border border-mission-800/15 py-2.5 text-mission-950 text-[12px] font-bold active:scale-[0.98] transition"
        >
          <RotateCw className="h-4 w-4 text-mission-800" />
          <span>Bay Guide</span>
        </a>
      </div>
    </div>
  );
}

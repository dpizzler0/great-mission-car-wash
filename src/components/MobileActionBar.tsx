import { Navigation, Phone, RotateCw } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function MobileActionBar() {
  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-cream/97 backdrop-blur-md shadow-[0_-6px_20px_rgba(30,24,20,0.14)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex flex-col items-center justify-center gap-0.5 rounded-full border-2 border-ink bg-forest py-2 text-paper text-[12px] font-bold active:translate-y-px transition"
        >
          <Phone className="h-4 w-4 text-mustard" />
          <span>Call</span>
        </a>
        <a
          href={BUSINESS.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center justify-center gap-0.5 rounded-full border-2 border-ink bg-brick py-2 text-[#FFF7EB] text-[12px] font-bold active:translate-y-px transition"
        >
          <Navigation className="h-4 w-4" />
          <span>Directions</span>
        </a>
        <a
          href="#wash-guide"
          className="inline-flex flex-col items-center justify-center gap-0.5 rounded-full border-2 border-ink bg-paper py-2 text-ink text-[12px] font-bold active:translate-y-px transition"
        >
          <RotateCw className="h-4 w-4 text-forest" />
          <span>Bay Steps</span>
        </a>
      </div>
    </div>
  );
}

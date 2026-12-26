import { useEffect, useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface PacificSnapshot {
  timeText: string;
  dayShort: string;
  isHolidayNotice: boolean;
  holidayName: string;
}

function getPacificSnapshot(now: Date): PacificSnapshot {
  const timeText = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const dayShort = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);

  const month = Number(parts.find((p) => p.type === 'month')?.value ?? 0);
  const day = Number(parts.find((p) => p.type === 'day')?.value ?? 0);

  let holidayName = '';
  if (month === 12 && day === 25) holidayName = 'Christmas Day';
  else if (month === 12 && day === 31) holidayName = 'New Year’s Eve';
  else if (month === 1 && day === 1) holidayName = 'New Year’s Day';

  return {
    timeText,
    dayShort,
    isHolidayNotice: Boolean(holidayName),
    holidayName,
  };
}

export function StatusBar() {
  const [snap, setSnap] = useState<PacificSnapshot>(() => getPacificSnapshot(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setSnap(getPacificSnapshot(new Date()));
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="bg-brick text-[#FFF7EB] text-[12px] sm:text-[12.5px] border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
          <span className="inline-flex items-center gap-2 font-bold uppercase tracking-[0.09em] text-[11px] sm:text-[11.5px] whitespace-nowrap">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFE28A] opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FFE28A]" />
            </span>
            Open 24 Hours · Open Now
          </span>
          <span className="hidden sm:inline text-[#FFF7EB]/40" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#FFF7EB]/95 font-mono text-[11.5px] tabular-nums whitespace-nowrap">
            <Clock className="h-3.5 w-3.5 text-[#FFE28A] shrink-0" />
            {snap.dayShort} · {snap.timeText} PT
          </span>
          {snap.isHolidayNotice && (
            <span className="inline-flex items-center rounded-full bg-ink/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFF4D6] border border-[#FFF4D6]/35">
              {snap.holidayName}: hours may vary
            </span>
          )}
        </div>

        <a
          href={BUSINESS.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 text-[#FFF7EB]/95 hover:text-[#FFE28A] font-medium transition-colors whitespace-nowrap"
        >
          <MapPin className="h-3.5 w-3.5 text-[#FFE28A] shrink-0" />
          <span>{BUSINESS.fullAddress}</span>
        </a>
      </div>
    </div>
  );
}

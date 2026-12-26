import { useState } from 'react';
import { Droplets, Sparkles, Timer } from 'lucide-react';
import { WASH_STEPS, type WashStep } from '../data/business';

function formatSeconds(totalSeconds: number) {
  if (totalSeconds === 0) return 'End cycle';
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs}s`;
  if (secs === 0) return `${mins}m`;
  return `${mins}m ${secs}s`;
}

export function WashBayDial() {
  const [selectedId, setSelectedId] = useState<string>(WASH_STEPS[3].id);
  const [mode, setMode] = useState<'bonus' | 'quick'>('bonus');

  const active: WashStep =
    WASH_STEPS.find((step) => step.id === selectedId) ?? WASH_STEPS[0];

  const totalSec = mode === 'bonus' ? 720 : 300;
  const allocated = active[mode === 'bonus' ? 'bonusSec' : 'quickSec'];

  return (
    <section
      id="wash-guide"
      className="scroll-mt-24 py-16 sm:py-24 bg-sand border-y-2 border-ink"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-brick">
              Bilingual Wall Guide · EN / ES
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-[-0.025em] text-ink leading-[1.04]">
              8 steps around the <em className="text-brick italic">blue dial.</em>
            </h2>
            <p className="mt-3 text-[16px] text-walnut leading-relaxed">
              Tap any numbered bay sticker below—matching our English &amp; Spanish stall menu—to
              preview each cycle and pace your wash time.
            </p>
          </div>

          <div
            className="inline-flex self-start lg:self-auto rounded-full bg-paper p-1.5 border-2 border-ink retro-shadow-sm"
            role="group"
            aria-label="Wash pacing plan"
          >
            <button
              type="button"
              onClick={() => setMode('quick')}
              className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
                mode === 'quick'
                  ? 'bg-forest text-paper'
                  : 'text-ink/75 hover:text-ink'
              }`}
            >
              Quick Rinse · 5m
            </button>
            <button
              type="button"
              onClick={() => setMode('bonus')}
              className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
                mode === 'bonus'
                  ? 'bg-forest text-paper'
                  : 'text-ink/75 hover:text-ink'
              }`}
            >
              $5 Bonus · 12m
            </button>
          </div>
        </div>

        {/* 8 Numbered Bay Stickers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 mb-8">
          {WASH_STEPS.map((step) => {
            const isActive = step.id === active.id;
            const secs = mode === 'bonus' ? step.bonusSec : step.quickSec;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setSelectedId(step.id)}
                aria-pressed={isActive}
                className={`text-left rounded-2xl border-2 border-ink p-4 transition-all duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-mustard ${
                  isActive
                    ? 'bg-butter retro-shadow-brick -translate-y-0.5'
                    : 'bg-paper retro-shadow-sm hover:-translate-y-0.5 hover:bg-[#FFF9EB]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium border border-ink ${
                      isActive ? 'bg-brick text-[#FFF7EB]' : 'bg-ink text-cream'
                    }`}
                  >
                    0{step.order}
                  </span>
                  <span className="font-mono text-[11.5px] font-medium text-forest tabular-nums">
                    {formatSeconds(secs)}
                  </span>
                </div>
                <h3 className="mt-3 font-display font-bold text-[18px] text-ink leading-tight">
                  {step.name}
                </h3>
                <p className="mt-0.5 text-[12px] italic text-brick truncate">{step.spanish}</p>
              </button>
            );
          })}
        </div>

        {/* Detail Ticket + Real Bay Wall Photo */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-7 rounded-[20px] border-2 border-ink bg-paper retro-shadow-ink overflow-hidden flex flex-col">
            <div
              className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-[#FFF7EB]/45 text-[#FFF7EB]"
              style={{ backgroundColor: active.swatch }}
            >
              <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em]">
                <Droplets className="h-4 w-4" />
                Step 0{active.order} · {active.dialLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-paper text-ink px-3 py-1 text-[12px] font-bold border border-ink">
                <Timer className="h-3.5 w-3.5 text-brick" />
                <span className="font-mono tabular-nums">{formatSeconds(allocated)}</span>
              </span>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-3xl sm:text-[36px] font-extrabold text-ink leading-tight">
                  {active.name}
                </h3>
                <p className="mt-1 text-[14px] italic font-medium text-brick">
                  En español: {active.spanish}
                </p>
                <p className="mt-4 text-[16px] text-ink/82 leading-relaxed">{active.summary}</p>

                <div className="mt-5 grid sm:grid-cols-2 gap-3.5">
                  <div className="rounded-xl border-2 border-ink/15 bg-cream p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-walnut">
                      Tool Used
                    </p>
                    <p className="mt-1 text-[15px] font-bold text-ink">{active.tool}</p>
                  </div>
                  <div className="rounded-xl border-2 border-ink/15 bg-cream p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-walnut">
                      Share of {mode === 'bonus' ? '12-Min Bonus' : '5-Min Rinse'}
                    </p>
                    <div className="mt-2 flex items-center gap-2.5">
                      <div className="h-2.5 flex-1 rounded-full bg-sand border border-ink/20 overflow-hidden">
                        <div
                          className="h-full transition-all duration-300"
                          style={{
                            width: `${
                              allocated === 0
                                ? 0
                                : Math.max(8, Math.round((allocated / totalSec) * 100))
                            }%`,
                            backgroundColor: active.swatch,
                          }}
                        />
                      </div>
                      <span className="font-mono text-[12px] font-medium text-ink tabular-nums">
                        {allocated === 0 ? '0%' : `${Math.round((allocated / totalSec) * 100)}%`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border-2 border-ink bg-butter px-4 py-3.5 flex gap-3 items-start">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink bg-mustard text-ink">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                    Bay Tip
                  </p>
                  <p className="mt-0.5 text-[14px] text-ink/85 leading-relaxed">{active.tip}</p>
                </div>
              </div>
            </div>
          </article>

          <figure className="lg:col-span-5 rounded-[20px] border-2 border-ink bg-paper retro-shadow-forest overflow-hidden flex flex-col">
            <div className="aspect-[16/10] lg:aspect-auto lg:flex-1 overflow-hidden">
              <img
                src="./assets/wash-menu-board.jpg"
                alt="Actual wash bay wall at Great Mission Car Wash showing the Big Time meter box and bilingual Washing Instructions board."
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="border-t-2 border-ink bg-paper px-4 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="font-display font-bold text-[14px] text-ink">
                Actual stall menu &amp; Big Time meter
              </span>
              <span className="text-walnut">Great Mission · Yelp</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

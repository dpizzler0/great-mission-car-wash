import { useState } from 'react';
import { Droplets, RotateCw, Sparkles, Timer } from 'lucide-react';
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
      className="scroll-mt-24 py-16 sm:py-24 bg-white border-y border-mission-800/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-hydro-50 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-hydro-700 ring-1 ring-inset ring-hydro-600/20">
              <RotateCw className="h-3.5 w-3.5" />
              Interactive Bay Dial
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-mission-950 leading-[1.08]">
              Inside every bay: 8-step rotary selector
            </h2>
            <p className="mt-3 text-[16px] sm:text-[17px] text-mission-950/70 leading-relaxed">
              Tap any setting on the dial—modeled right after our bilingual English &amp; Spanish
              bay wall menu—to see how to pace your wash from tire cleaner to spot-free rinse.
            </p>
          </div>

          <div
            className="inline-flex self-start lg:self-auto rounded-2xl bg-mission-50 p-1.5 border border-mission-800/12"
            role="group"
            aria-label="Wash pacing plan"
          >
            <button
              type="button"
              onClick={() => setMode('quick')}
              className={`rounded-xl px-4 py-2 text-[13.5px] font-bold transition ${
                mode === 'quick'
                  ? 'bg-mission-800 text-white shadow-sm'
                  : 'text-mission-900/70 hover:text-mission-950'
              }`}
            >
              Quick Rinse · 5 min
            </button>
            <button
              type="button"
              onClick={() => setMode('bonus')}
              className={`rounded-xl px-4 py-2 text-[13.5px] font-bold transition ${
                mode === 'bonus'
                  ? 'bg-mission-800 text-white shadow-sm'
                  : 'text-mission-900/70 hover:text-mission-950'
              }`}
            >
              $5 Bonus · 12 min
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Dial + Step Strip */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative rounded-3xl bg-gradient-to-br from-hydro-700 via-hydro-600 to-mission-800 p-6 sm:p-8 text-white dial-shadow overflow-hidden">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between text-[11.5px] font-bold uppercase tracking-[0.16em] text-white/80 mb-5">
                <span>IDX Bay Rotary Selector</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 font-mono tabular-nums">
                  {active.order} / 8
                </span>
              </div>

              {/* Circular interactive dial */}
              <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[330px] flex items-center justify-center">
                <div className="absolute inset-3 rounded-full border-2 border-dashed border-white/25" />
                <div className="absolute inset-11 sm:inset-12 rounded-full bg-mission-950/35 backdrop-blur-sm border border-white/15" />

                {/* Center knob */}
                <div
                  className="relative z-10 h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-[#092820] border-[5px] border-white/90 shadow-xl flex flex-col items-center justify-center text-center p-2 transition-transform duration-300"
                >
                  <div
                    className="absolute inset-1 rounded-full border border-white/15 pointer-events-none"
                    style={{ transform: `rotate(${active.angleDeg}deg)` }}
                  >
                    <span className="block mx-auto -mt-1.5 h-3.5 w-3.5 rounded-full bg-sun-400 shadow ring-2 ring-[#092820]" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-sky-300">
                    Step {active.order}
                  </span>
                  <span className="font-display font-bold text-[13.5px] sm:text-[15px] leading-tight mt-0.5 text-white">
                    {active.name}
                  </span>
                  <span className="font-mono text-[11px] text-sun-400 mt-1 tabular-nums">
                    {formatSeconds(allocated)}
                  </span>
                </div>

                {/* 8 selectable dial nodes */}
                {WASH_STEPS.map((step) => {
                  const rad = ((step.angleDeg - 90) * Math.PI) / 180;
                  const radiusPct = 43.5;
                  const left = 50 + Math.cos(rad) * radiusPct;
                  const top = 50 + Math.sin(rad) * radiusPct;
                  const isActive = step.id === active.id;

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setSelectedId(step.id)}
                      style={{
                        left: `${left}%`,
                        top: `${top}%`,
                        transform: 'translate(-50%, -50%)',
                        backgroundColor: isActive ? '#FBBF24' : step.swatch,
                      }}
                      className={`absolute z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full font-display font-extrabold text-[14px] border-2 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-sun-400/70 ${
                        isActive
                          ? 'scale-115 text-mission-950 border-white shadow-lg ring-4 ring-sun-400/40'
                          : 'text-white border-white/80 hover:scale-110 shadow'
                      }`}
                      aria-label={`Select step ${step.order}: ${step.name}`}
                      aria-pressed={isActive}
                    >
                      {step.order}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {WASH_STEPS.map((step) => {
                  const isActive = step.id === active.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setSelectedId(step.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition ${
                        isActive
                          ? 'bg-sun-400 text-mission-950 shadow-sm'
                          : 'bg-white/12 text-white hover:bg-white/22'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full ring-1 ring-white/50 shrink-0"
                        style={{ backgroundColor: step.swatch }}
                      />
                      <span>{step.order}. {step.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bilingual quick wall sign preview strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {WASH_STEPS.slice(0, 8).map((step) => {
                const isActive = step.id === active.id;
                const time = mode === 'bonus' ? step.bonusSec : step.quickSec;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setSelectedId(step.id)}
                    className={`text-left rounded-xl p-2.5 border transition ${
                      isActive
                        ? 'border-mission-800 bg-mission-50 ring-2 ring-mission-800/15'
                        : 'border-mission-800/10 bg-[#FAFDFB] hover:border-mission-800/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: step.swatch }}
                      />
                      <span className="font-mono text-[10.5px] font-semibold text-mission-950/60 tabular-nums">
                        {formatSeconds(time)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] font-bold text-mission-950 leading-tight">
                      {step.name}
                    </p>
                    <p className="text-[11px] text-mission-950/55 truncate">{step.spanish}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active step detail + real bay wall photo */}
          <div className="lg:col-span-6 space-y-6">
            <article
              className="rounded-3xl border border-mission-800/12 p-6 sm:p-8 shadow-sm transition-colors duration-300"
              style={{ backgroundColor: active.swatchSoft }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-white"
                  style={{ backgroundColor: active.swatch }}
                >
                  <Droplets className="h-3.5 w-3.5" />
                  Step {active.order} · {active.dialLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[12.5px] font-semibold text-mission-950 border border-mission-800/10">
                  <Timer className="h-3.5 w-3.5 text-hydro-600" />
                  Suggested: <span className="font-mono tabular-nums">{formatSeconds(allocated)}</span>
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-mission-950">
                {active.name}
              </h3>
              <p className="mt-1 text-[14px] font-semibold text-mission-950/60 italic">
                En español: {active.spanish}
              </p>

              <p className="mt-4 text-[16px] text-mission-950/85 leading-relaxed">
                {active.summary}
              </p>

              <div className="mt-5 grid sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/90 p-4 border border-mission-800/10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-mission-950/50">
                    Equipment Used
                  </p>
                  <p className="mt-1 text-[14.5px] font-bold text-mission-950">{active.tool}</p>
                </div>
                <div className="rounded-2xl bg-white/90 p-4 border border-mission-800/10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-mission-950/50">
                    Session Share ({mode === 'bonus' ? '12 min' : '5 min'})
                  </p>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <div className="h-2.5 flex-1 rounded-full bg-mission-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${allocated === 0 ? 0 : Math.max(8, Math.round((allocated / totalSec) * 100))}%`,
                          backgroundColor: active.swatch,
                        }}
                      />
                    </div>
                    <span className="font-mono text-[12px] font-semibold text-mission-950 tabular-nums">
                      {allocated === 0 ? '0%' : `${Math.round((allocated / totalSec) * 100)}%`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-white p-4 border border-mission-800/10 flex gap-3 items-start">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sun-100 text-amber-700">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-amber-800">
                    Bay Tip
                  </p>
                  <p className="mt-0.5 text-[14px] text-mission-950/80 leading-relaxed">
                    {active.tip}
                  </p>
                </div>
              </div>
            </article>

            {/* Real bay wall menu photo */}
            <figure className="overflow-hidden rounded-3xl border border-mission-800/12 bg-mission-950 shadow-sm">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="./assets/wash-menu-board.jpg"
                  alt="Actual wash bay wall at Great Mission Car Wash showing the Big Time meter box and bilingual Washing Instructions board."
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-[12.5px] text-white/85">
                <span className="font-medium">
                  Actual bay wall menu &amp; Big Time meter box on W. Mission Blvd
                </span>
                <span className="text-white/60">Photo: Great Mission Car Wash · Yelp</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

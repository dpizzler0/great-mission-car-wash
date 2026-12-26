import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { BUSINESS, FAQ_ITEMS } from '../data/business';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-16 sm:py-24 bg-white border-t border-mission-800/10"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-100 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-amber-800">
            <HelpCircle className="h-3.5 w-3.5" />
            Helpful Answers
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-mission-950">
            Frequently asked questions
          </h2>
          <p className="mt-2.5 text-[16px] text-mission-950/70">
            Quick answers on hours, payment options, oversized trucks &amp; RVs, and bay rules.
          </p>
        </div>

        <div className="divide-y divide-mission-800/10 rounded-3xl border border-mission-800/12 bg-[#FAFDFB] overflow-hidden shadow-xs">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="bg-white/70">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-mission-50/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-hydro-500"
                >
                  <span className="font-display font-bold text-[16.5px] sm:text-[18px] text-mission-950 leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-mission-800/12 bg-white text-mission-800 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-mission-800 text-white border-mission-800' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-7 pb-6 pt-0 text-[15px] sm:text-[15.5px] text-mission-950/78 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[14px] text-mission-950/65">
          Still have a quick question before heading over? Give us a call at{' '}
          <a
            href={BUSINESS.phoneHref}
            className="font-bold text-mission-800 underline decoration-mission-800/30 underline-offset-4 hover:text-hydro-700"
          >
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

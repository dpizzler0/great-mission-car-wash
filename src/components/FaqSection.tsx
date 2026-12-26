import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { BUSINESS, FAQ_ITEMS } from '../data/business';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-16 sm:py-24 bg-sand/70 border-t-2 border-ink"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-mustard px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
            <HelpCircle className="h-3.5 w-3.5" />
            Helpful Answers
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-ink">
            Frequently asked questions
          </h2>
          <p className="mt-2.5 text-[16px] text-walnut">
            Quick answers on hours, payment options, oversized trucks &amp; RVs, and bay rules.
          </p>
        </div>

        <div className="rounded-[20px] border-2 border-ink bg-paper retro-shadow-ink overflow-hidden divide-y-2 divide-dashed divide-ink/20">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-butter/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brick"
                >
                  <span className="font-display font-bold text-[17px] sm:text-[19px] text-ink leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink transition-all duration-200 ${
                      isOpen ? 'rotate-180 bg-brick text-[#FFF7EB]' : 'bg-cream text-ink'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-7 pb-6 pt-0 text-[15px] sm:text-[15.5px] text-walnut leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[14.5px] text-walnut">
          Still have a quick question before heading over? Call{' '}
          <a
            href={BUSINESS.phoneHref}
            className="font-bold text-forest underline decoration-brick decoration-2 underline-offset-4 hover:text-brick"
          >
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

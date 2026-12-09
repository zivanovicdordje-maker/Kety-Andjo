import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

interface ServiceFaqSectionProps {
  heading?: string;
  items: ServiceFaqItem[];
  phoneDisplay: string;
  phoneHref: string;
  ctaText: string;
  accent?: 'amber' | 'slate';
}

export function ServiceFaqSection({
  heading = 'Česta pitanja',
  items,
  phoneDisplay,
  phoneHref,
  ctaText,
  accent = 'amber',
}: ServiceFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      aria-labelledby="service-faq-heading"
      className="py-14 sm:py-16 bg-white border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-amber-700">
            Pitanja i odgovori · Novi Sad i Inđija
          </p>
          <h2
            id="service-faq-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-2 [text-wrap:balance]"
          >
            {heading}
          </h2>
        </div>

        <div className="mt-8 border-t border-slate-200 divide-y divide-slate-200">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-1.5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 min-h-[56px] flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                >
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-amber-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div className={isOpen ? 'block pb-5 pr-2 sm:pr-12 space-y-4' : 'hidden'}>
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                    {item.answer}
                  </p>
                  <a
                    href={phoneHref}
                    className={`inline-flex items-center gap-2.5 min-h-[50px] px-5 py-3 rounded-lg text-white transition-colors text-base font-bold ${
                      accent === 'amber'
                        ? 'bg-amber-600 hover:bg-amber-700'
                        : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{ctaText}:</span>
                    <span className="tabular-nums whitespace-nowrap">{phoneDisplay}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

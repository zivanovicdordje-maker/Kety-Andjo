import { useState } from 'react';
import { Phone, MessageCircle, X } from 'lucide-react';

export function FloatingContactWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="region"
          aria-label="Brzi kontakt opcije"
          className="w-72 bg-white border border-slate-200 rounded-xl shadow-lg p-3.5 space-y-2"
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="font-display text-sm font-extrabold text-slate-900">
              Brzi kontakt · Kety-Anđo
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Zatvori brzi kontakt"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <a
            href="tel:+381653558890"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors min-h-[48px]"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-amber-100 truncate">
                Visinski i curenje
              </div>
              <div className="font-display text-base font-bold tabular-nums">
                065 355 8890
              </div>
            </div>
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href="tel:+381649595795"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors min-h-[48px]"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-slate-300 truncate">
                Gips i moleraj
              </div>
              <div className="font-display text-base font-bold tabular-nums">
                064 959 5795
              </div>
            </div>
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href="viber://chat?number=%2B381653558890"
              className="min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
              <span>Viber</span>
            </a>
            <a
              href="https://wa.me/381653558890"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Pozovite ili pošaljite Viber ili WhatsApp poruku"
        className="h-12 px-4 rounded-xl bg-amber-600 text-white border border-amber-500 shadow-md hover:bg-amber-700 transition-colors duration-150 inline-flex items-center gap-2 font-bold text-sm cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Pozovite / Viber</span>
      </button>
    </div>
  );
}

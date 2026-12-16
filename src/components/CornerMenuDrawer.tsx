import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, X, ChevronRight, MapPin } from 'lucide-react';

interface CornerMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_LINKS = [
  { label: 'Početna', to: '/' },
  { label: 'Visinski radovi', to: '/visinski-radovi' },
  { label: 'Sanacija curenja', to: '/sanacija-curenja' },
  { label: 'Gipsarski radovi', to: '/gipsarski-radovi' },
  { label: 'Moleraj', to: '/moleraj' },
  { label: 'Saveti i Rešenja', to: '/saveti' },
  { label: 'Kontakt', to: '/kontakt' },
];

const GUIDE_LINKS = [
  { label: 'Sanacija curenja krova i fasade', to: '/sanacija-curenja-krov-fasada' },
  { label: 'Visinski radovi za zgrade', to: '/visinski-radovi-stambene-zajednice' },
  { label: 'Gipsarski radovi i plafoni', to: '/gipsarski-radovi-spusteni-plafoni' },
  { label: 'Gletovanje i krečenje stanova', to: '/gletovanje-krecenje-stanova' },
];

export function CornerMenuDrawer({ isOpen, onClose }: CornerMenuDrawerProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Meni sa uslugama i kontakt informacijama"
    >
      <button
        type="button"
        aria-label="Zatvori meni"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px] transition-opacity duration-200 cursor-pointer"
      />

      <aside className="relative z-10 w-full max-w-sm bg-white text-slate-900 h-full overflow-y-auto border-l border-slate-200 flex flex-col justify-between">
        <div className="p-6">
          <div className="flex items-center justify-between pb-5 border-b border-slate-200">
            <span className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
              Kety-Anđo
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Zatvori meni"
              className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-100 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-slate-500 mb-3">
              Stranice i usluge
            </p>
            <nav aria-label="Usluge u meniju" className="divide-y divide-slate-200">
              {MENU_LINKS.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={`flex items-center justify-between py-3.5 min-h-[52px] text-lg font-bold transition-colors duration-150 ${
                      isActive
                        ? 'text-amber-700'
                        : 'text-slate-900 hover:text-amber-700'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200">
            <p className="text-sm font-semibold text-slate-500 mb-2">
              Vodiči / Usluge
            </p>
            <nav aria-label="Detaljni vodiči u meniju" className="divide-y divide-slate-100">
              {GUIDE_LINKS.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={`flex items-center justify-between py-3 min-h-[44px] text-sm font-bold transition-colors duration-150 ${
                      isActive
                        ? 'text-amber-700'
                        : 'text-slate-800 hover:text-amber-700'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-7 pt-6 border-t border-slate-200">
            <p className="text-sm font-semibold text-slate-500 mb-3">
              Pozovite odmah (klik na broj)
            </p>
            <div className="space-y-3">
              <a
                href="tel:+381653558890"
                className="flex items-center justify-between p-4 rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors duration-150 min-h-[68px]"
              >
                <div>
                  <div className="text-sm font-medium text-amber-100">
                    Visinski radovi i curenje
                  </div>
                  <div className="font-display text-2xl font-extrabold tabular-nums mt-0.5">
                    065 355 8890
                  </div>
                </div>
                <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="tel:+381649595795"
                className="flex items-center justify-between p-4 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors duration-150 min-h-[68px]"
              >
                <div>
                  <div className="text-sm font-medium text-slate-300">
                    Gips i moleraj
                  </div>
                  <div className="font-display text-2xl font-extrabold tabular-nums mt-0.5">
                    064 959 5795
                  </div>
                </div>
                <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-1.5">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
            <MapPin className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
            <span>Novi Sad, Inđija i okolina</span>
          </div>
          <a
            href="mailto:djordjezivanovic733@gmail.com"
            className="block text-xs font-medium text-slate-600 hover:text-slate-900 truncate"
          >
            djordjezivanovic733@gmail.com
          </a>
        </div>
      </aside>
    </div>
  );
}

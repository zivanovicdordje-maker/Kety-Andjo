import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { CornerMenuDrawer } from './CornerMenuDrawer';
import { FloatingContactWidget } from './FloatingContactWidget';

interface LayoutProps {
  children: ReactNode;
}

const NAV_LINKS = [
  { label: 'Visinski radovi', to: '/visinski-radovi' },
  { label: 'Sanacija curenja', to: '/sanacija-curenja' },
  { label: 'Gips', to: '/gipsarski-radovi' },
  { label: 'Moleraj', to: '/moleraj' },
  { label: 'Saveti i Rešenja', to: '/saveti' },
  { label: 'Kontakt', to: '/kontakt' },
];

const FOOTER_LINKS = [
  { label: 'Početna', to: '/' },
  { label: 'Visinski radovi', to: '/visinski-radovi' },
  { label: 'Sanacija curenja', to: '/sanacija-curenja' },
  { label: 'Gipsarski radovi', to: '/gipsarski-radovi' },
  { label: 'Moleraj', to: '/moleraj' },
  { label: 'Saveti i Rešenja', to: '/saveti' },
  { label: 'Kontakt', to: '/kontakt' },
];

export const SERVICE_AREAS = [
  'Novi Sad',
  'Petrovaradin',
  'Sremska Kamenica',
  'Sremski Karlovci',
  'Veternik',
  'Futog',
  'Inđija',
  'Beška',
  'Čortanovci',
  'Maradik',
  'Stara Pazova',
  'Nova Pazova',
  'Ruma',
];

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: 3-zone contract with 3-line corner menu */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          <Link
            to="/"
            className="font-display text-2xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
          >
            Kety-Anđo
          </Link>

          <nav
            aria-label="Glavna navigacija"
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-700"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.to ||
                (item.to === '/saveti' &&
                  [
                    '/sanacija-krova-na-zgradi',
                    '/prokisnjavanje-krova-i-plafona',
                    '/popravka-oluka-na-visini',
                    '/sanacija-pukotina-u-zidu',
                    '/popunjavanje-rupa-u-zidu',
                    '/uklanjanje-budji-sa-zidova',
                  ].includes(pathname));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-amber-700 font-bold underline'
                      : 'hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Otvori meni sa uslugama i kontakt informacijama"
              aria-expanded={menuOpen}
              className="min-w-[48px] min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 hover:border-slate-900 hover:bg-slate-50 transition-colors duration-150 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
              <span className="text-base font-bold">Meni</span>
            </button>
          </div>
        </div>
      </header>

      <CornerMenuDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="flex-1">{children}</main>

      <FloatingContactWidget />

      {/* Quiet Footer with all routes, service areas, and contact info */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <Link
                to="/"
                className="font-display text-xl font-extrabold text-slate-900"
              >
                Kety-Anđo
              </Link>
              <p className="text-sm text-slate-600 mt-1">
                Visinski radovi, sanacija curenja, gipsarski radovi i moleraj <span aria-hidden="true">·</span> Novi Sad, Inđija i okolina
              </p>
            </div>

            <nav
              aria-label="Navigacija u futeru"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-700"
            >
              {FOOTER_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="hover:text-amber-700 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-5 border-t border-slate-100">
            <div className="flex items-start gap-2.5 text-sm text-slate-600">
              <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-bold text-slate-900">Područja na kojima radimo: </span>
                <span>{SERVICE_AREAS.join(', ')}.</span>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base font-bold text-slate-800">
              <a
                href="tel:+381653558890"
                className="inline-flex items-center gap-1.5 hover:text-amber-700 tabular-nums whitespace-nowrap"
              >
                <span>Visinski i curenje: 065 355 8890</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="tel:+381649595795"
                className="inline-flex items-center gap-1.5 hover:text-slate-900 tabular-nums whitespace-nowrap"
              >
                <span>Gips i moleraj: 064 959 5795</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <a
              href="mailto:djordjezivanovic733@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              <Mail className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              <span>djordjezivanovic733@gmail.com</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

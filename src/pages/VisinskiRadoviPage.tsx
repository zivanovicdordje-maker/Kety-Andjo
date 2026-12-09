import { Link } from 'react-router-dom';
import { Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import heroRopeAccessImg from '../assets/images/hero_rope_access_1796341434091.jpg';
import buildingFacadeImg from '../assets/images/building_community_facade_1796341435058.jpg';

const VISINSKI_FAQS: ServiceFaqItem[] = [
  {
    question: 'Kako se formira cena za visinske radove u Novom Sadu i Inđiji?',
    answer:
      'Cena zavisi od vrste intervencije, pristupačnosti krova ili fasade i količine materijala. Alpinistički rad sa užadi je najčešće znatno povoljniji od postavljanja skele ili iznajmljivanja auto-korpe jer nema dodatnih troškova montaže. Tačnu ponudu dajemo nakon besplatnog pregleda na terenu.',
  },
  {
    question: 'Koliko brzo izlazite na teren za stambene zajednice i hitne popravke?',
    answer:
      'U Novom Sadu, Petrovaradinu, Veterniku, Inđiji, Staroj Pazovi i okolini izlazimo na teren u najkraćem roku — kod hitnih situacija posle vetra ili kiše već istog ili narednog dana.',
  },
  {
    question: 'Kakvu garanciju i bezbednosne standarde obezbeđujete?',
    answer:
      'Svaki rad na visini izvodi se po strogim bezbednosnim protokolima uz dvostruku užad i atestiranu opremu. Na sve izvedene radove (sanacija fasade, limarija, snegobrani, zaptivanje) dajemo pisanu ili ugovorenu garanciju kvaliteta.',
  },
  {
    question: 'Da li prihvatate i veće projekte na višespratnicama i industrijskim halama?',
    answer:
      'Da. Pored pojedinačnih intervencija za stambene zajednice i kuće, izvodimo i veće projekte na stambenim kompleksima, poslovnim objektima i halama svih veličina.',
  },
];

export function VisinskiRadoviPage() {
  return (
    <>
      <SeoHead
        title="Visinski radovi Novi Sad i Inđija – Alpinistički pristup | Kety-Anđo"
        description="Sigurni visinski radovi u Novom Sadu i Inđiji bez korpe i dizalice: popravka krovova, oluka, fasada i održavanje za stambene zajednice. Pozovite 065 355 8890."
        path="/visinski-radovi"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Novi Sad <span aria-hidden="true">·</span> Inđija <span aria-hidden="true">·</span> Okolina
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Visinski radovi Novi Sad i Inđija – siguran alpinistički pristup
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Firma Kety-Anđo izvodi profesionalne visinske građevinske radove na mestima gde korpe, skele i dizalice ne mogu da priđu. Koristimo sertifikovane alpinističke kanape, modernu opremu i poštujemo sve bezbednosne protokole na objektima svih veličina.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Direktan poziv za visinske radove
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                    065 355 8890
                  </div>
                </div>
                <a
                  href="tel:+381653558890"
                  className="min-h-[54px] px-6 py-3.5 rounded-lg bg-amber-600 text-white font-bold text-base inline-flex items-center justify-center gap-2.5 hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Pozovite 065 355 8890</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 min-h-[260px] sm:min-h-[340px] lg:min-h-0">
              <ResilientImage
                src={heroRopeAccessImg}
                alt="visinski radovi Novi Sad i Inđija alpinisti na zgradi"
                fallbackTitle="Visinski radovi Novi Sad i Inđija"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Koje visinske građevinske radove izvodimo?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Naš obučeni tim sa višegodišnjim iskustvom na terenu u Novom Sadu, Inđiji, Petrovaradinu, Staroj Pazovi i okolnim mestima svakodnevno rešava zadatke na visokim stambenim zgradama, kućama i poslovnim objektima:
            </p>
            <ul className="space-y-3.5 text-base sm:text-lg text-slate-800 pt-4 border-t border-slate-200">
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-amber-700 tabular-nums">1.</span>
                <span>Popravka i obijanje nestabilnih delova fasade, maltera i betonskih venaca iznad ulaza i trotoara.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-amber-700 tabular-nums">2.</span>
                <span>Postavljanje, čišćenje i popravka horizontalnih i vertikalnih oluka, opšiva, limarije i crepa.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-amber-700 tabular-nums">3.</span>
                <span>Montaža snegobrana, zaštite od ptica (mreže i iglice), ventilacionih cevi i fasadnih elemenata.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-amber-700 tabular-nums">4.</span>
                <span>Dugoročno održavanje za stambene zajednice i izvođenje većih radova uz poštovanje bezbednosnih propisa.</span>
              </li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/sanacija-curenja"
                className="min-h-[46px] px-5 py-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Pogledajte: Sanacija curenja</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/kontakt"
                className="min-h-[46px] px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Pošaljite upit za teren</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col">
            <div className="flex-1 min-h-[260px]">
              <ResilientImage
                src={buildingFacadeImg}
                alt="održavanje zgrada stambene zajednice Novi Sad i Inđija"
                fallbackTitle="Stambene zajednice i veći objekti"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 border-t border-slate-200 space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Bezbednost bez skupe skele</span>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Saradnja sa upravnicima stambenih zajednica u Novom Sadu i Inđiji bez blokiranja dvorišta i parkinga.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqSection
        heading="Česta pitanja za visinske radove (Novi Sad i Inđija)"
        items={VISINSKI_FAQS}
        phoneDisplay="065 355 8890"
        phoneHref="tel:+381653558890"
        ctaText="Pozovite za visinske radove"
        accent="amber"
      />
    </>
  );
}

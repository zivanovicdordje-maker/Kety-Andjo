import { Link } from 'react-router-dom';
import { Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import buildingFacadeImg from '../assets/images/building_community_facade_1796341435058.jpg';
import heroRopeAccessImg from '../assets/images/hero_rope_access_1796341434091.jpg';

const CURENJE_FAQS: ServiceFaqItem[] = [
  {
    question: 'Koliko košta otkrivanje i sanacija curenja krova ili fasade?',
    answer:
      'Cena sanacije curenja zavisi od uzroka — da li je potrebno dihtovanje oluka, opšiva oko dimnjaka, zamena lima ili zatvaranje fasadnih pukotina i dilatacija. Pregled na licu mesta u Novom Sadu i Inđiji je brz i nakon njega dobijate jasnu cenu pre početka radova.',
  },
  {
    question: 'Kako pronaći tačno mesto curenja kada se fleka javlja na plafonu ili zidu?',
    answer:
      'Voda često ulazi preko spojeva krovnog lima, napuklog oluka ili spoljne fuge i putuje do nižih spratova. Naši alpinisti sa užadi detaljno pregledaju spoljne tačke koje su nedostupne iz stana ili sa zemlje i pronalaze tačan ulaz vlage.',
  },
  {
    question: 'Koliko brzo dolazite na teren u Novom Sadu, Inđiji i okolnim mestima?',
    answer:
      'Kod aktivnog curenja i prokišnjavanja izlazimo prioritetno na teritoriji Novog Sada, Petrovaradina, Sremske Kamenice, Veternika, Inđije, Beške i Stare Pazove čim vremenski uslovi omoguće bezbedan rad.',
  },
  {
    question: 'Da li dajete garanciju da curenje neće ponovo početi?',
    answer:
      'Da. Koristimo profesionalne trajno elastične zaptivne mase i hidroizolacione sisteme otporne na sunce, kišu i mraz, uz garanciju na izvedenu sanaciju curenja.',
  },
];

export function SanacijaCurenjaPage() {
  return (
    <>
      <SeoHead
        title="Sanacija curenja krova i fasade Novi Sad i Inđija | Kety-Anđo"
        description="Kako pronaći i trajno sprečiti curenje krova, terase, oluka i fasade u Novom Sadu i Inđiji. Brz izlazak na teren bez skele. Pozovite 065 355 8890."
        path="/sanacija-curenja"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Otkrivanje i sprečavanje curenja <span aria-hidden="true">·</span> Novi Sad i Inđija
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Sanacija curenja krova, oluka i fasade u Novom Sadu i Inđiji
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Prokišnjavanje krova, terase ili fasade brzo stvara vlagu, buđ i oštećenja zidova. Kety-Anđo alpinističkim pristupom stiže do najteže dostupnih tačaka na zgradama i kućama, pronalazi tačan izvor vode i trajno rešava problem curenja.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Hitni pozivi za sanaciju curenja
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
                src={buildingFacadeImg}
                alt="sanacija curenja krova Inđija i prokišnjavanje fasade Novi Sad"
                fallbackTitle="Sanacija curenja krova i fasade"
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
              Kako trajno sprečavamo curenje vode na objektima?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Umesto privremenih zakrpa iznutra, saniramo spoljni uzrok prokišnjavanja na krovovima, svetlarnicima, terasama i fasadama za stambene zajednice i privatne kuće širom Novog Sada, Inđije i okoline:
            </p>
            <ul className="space-y-3.5 text-base sm:text-lg text-slate-800 pt-4 border-t border-slate-200">
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-amber-700 tabular-nums">1.</span>
                <span>Detekcija i dihtovanje spojeva limarije, opšiva dimnjaka, krovnih prozora i slemena.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-amber-700 tabular-nums">2.</span>
                <span>Čišćenje, nivelisanje i zaptivanje napuklih ili zapušenih oluka koji prelivaju niz fasadu.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-amber-700 tabular-nums">3.</span>
                <span>Hidroizolacija dilatacionih spojnica između zgrada, spojeva panela i fasadnih pukotina.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-amber-700 tabular-nums">4.</span>
                <span>Kompletna obnova oštećenih gipsanih zidova i plafona unutra nakon sušenja zida.</span>
              </li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/gipsarski-radovi"
                className="min-h-[46px] px-5 py-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Sanacija gipsa posle vlage</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/visinski-radovi"
                className="min-h-[46px] px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Svi visinski radovi</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col">
            <div className="flex-1 min-h-[260px]">
              <ResilientImage
                src={heroRopeAccessImg}
                alt="alpinističko zaptivanje i sprečavanje curenja krova Novi Sad"
                fallbackTitle="Alpinističko otkrivanje curenja"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 border-t border-slate-200 space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Direktan pristup bez dizalice</span>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Rešavamo curenje na teško dostupnim kosinama, svetlarnicima i visokim zabatima u Novom Sadu i Inđiji.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqSection
        heading="Česta pitanja za sanaciju curenja (Novi Sad i Inđija)"
        items={CURENJE_FAQS}
        phoneDisplay="065 355 8890"
        phoneHref="tel:+381653558890"
        ctaText="Pozovite za sanaciju curenja"
        accent="amber"
      />
    </>
  );
}

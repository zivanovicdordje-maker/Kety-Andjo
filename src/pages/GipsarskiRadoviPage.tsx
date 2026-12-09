import { Link } from 'react-router-dom';
import { Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import interiorGypsumImg from '../assets/images/service_interior_gypsum_1796341435088.jpg';

const GIPS_FAQS: ServiceFaqItem[] = [
  {
    question: 'Koliko koštaju gipsarski radovi i popravka gipsanog zida po kvadratu?',
    answer:
      'Cena zavisi od toga da li se radi spušteni plafon, pregradni gipsani zid sa izolacijom, oblaganje potkrovlja ili manja popravka gipsanog zida posle curenja vode. Nakon kratkog razgovora i pregleda prostora u Novom Sadu ili Inđiji dajemo jasnu i konačnu ponudu.',
  },
  {
    question: 'Da li radite i manje popravke gipsanih zidova ili samo veće stanove?',
    answer:
      'Radimo i manje popravke (krpljenje rupa, pukotina i vlagom oštećenih gipsanih ploča) i velike projekte suve gradnje u stanovima, kućama i poslovnim objektima svih veličina.',
  },
  {
    question: 'Koliko brzo izlazite na teren u Novom Sadu, Inđiji i okolini?',
    answer:
      'Na procenu i merenje u Novom Sadu, Veterniku, Futogu, Petrovaradinu, Inđiji, Staroj Pazovi i Rumi izlazimo u roku od 1 do 2 dana, uz dogovor tačnog termina izvođenja radova.',
  },
  {
    question: 'Da li dajete garanciju da spojevi na gipsanim pločama neće pucati?',
    answer:
      'Da. Koristimo kvalitetnu metalnu potkonstrukciju, bandažiranje svih spojeva i profesionalno gletovanje, što uz poštovanje standarda suve gradnje daje garanciju na stabilnost i ravan zid bez pukotina.',
  },
];

export function GipsarskiRadoviPage() {
  return (
    <>
      <SeoHead
        title="Gipsarski radovi Novi Sad i Inđija – Plafoni i zidovi | Kety-Anđo"
        description="Gipsarski radovi u Novom Sadu i Inđiji: spušteni plafoni, pregradni gipsani zidovi, potkrovlja i popravka gipsanog zida. Pozovite 064 959 5795."
        path="/gipsarski-radovi"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-slate-600 tracking-wide">
                  Suva gradnja <span aria-hidden="true">·</span> Novi Sad i Inđija
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Gipsarski radovi Novi Sad i Inđija – plafoni, zidovi i popravke
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Izvodimo sve vrste gipsarskih radova za stanove, kuće, lokale i veće investicione objekte. Radimo precizno, čisto i u dogovorenom roku — od izrade novih spuštenih plafona i pregradnih zidova do brze popravke gipsanog zida nakon curenja vode.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Direktan telefon za gipsarske radove
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                    064 959 5795
                  </div>
                </div>
                <a
                  href="tel:+381649595795"
                  className="min-h-[54px] px-6 py-3.5 rounded-lg bg-slate-900 text-white font-bold text-base inline-flex items-center justify-center gap-2.5 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Pozovite 064 959 5795</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 min-h-[260px] sm:min-h-[340px] lg:min-h-0">
              <ResilientImage
                src={interiorGypsumImg}
                alt="gipsarski radovi spušteni plafoni Novi Sad i Inđija"
                fallbackTitle="Gipsarski radovi Novi Sad i Inđija"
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
              Kompletna suva gradnja na objektima svih veličina
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Bilo da renovirate jedan stan u Novom Sadu, sređujete potkrovlje u Inđiji ili opremate veći poslovni prostor, naši majstori obezbeđuju čvrstu konstrukciju i savršeno ravne površine spremne za moleraj:
            </p>
            <ul className="space-y-3.5 text-base sm:text-lg text-slate-800 pt-4 border-t border-slate-200">
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-slate-900 tabular-nums">1.</span>
                <span>Spušteni gipsani plafoni, kaskade i skrivene niše za LED i ugradnu rasvetu.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-slate-900 tabular-nums">2.</span>
                <span>Pregradni gipsani zidovi sa zvučnom i termo izolacijom od mineralne vune.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-slate-900 tabular-nums">3.</span>
                <span>Oblaganje kosina u potkrovljima, postavljanje parne brane i vlagootpornih ploča u kupatilima.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-slate-900 tabular-nums">4.</span>
                <span>Popravka gipsanog zida: zamena oštećenih ploča, krpljenje rupa, bandažiranje i priprema za krečenje.</span>
              </li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/moleraj"
                className="min-h-[46px] px-5 py-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Pogledajte: Moleraj i gletovanje</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/kontakt"
                className="min-h-[46px] px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Zakažite merenje</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Brzo, odgovorno i kvalitetno</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                Gips i moleraj pod jednim krovom
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Nakon postavljanja gipsanih zidova i plafona ne morate tražiti drugog majstora — naš tim odmah radi bandažiranje, gletovanje i završno krečenje bez čekanja.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <a
                href="tel:+381649595795"
                className="w-full min-h-[54px] px-5 py-3.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-bold text-base inline-flex items-center justify-center gap-2.5 transition-colors"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Pozovite 064 959 5795</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqSection
        heading="Česta pitanja za gipsarske radove (Novi Sad i Inđija)"
        items={GIPS_FAQS}
        phoneDisplay="064 959 5795"
        phoneHref="tel:+381649595795"
        ctaText="Pozovite za gipsarske radove"
        accent="slate"
      />
    </>
  );
}

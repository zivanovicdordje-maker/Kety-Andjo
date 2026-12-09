import { Link } from 'react-router-dom';
import { Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import interiorGypsumImg from '../assets/images/service_interior_gypsum_1796341435088.jpg';

const MOLERAJ_FAQS: ServiceFaqItem[] = [
  {
    question: 'Kako se obračunava cena za gletovanje i krečenje u Novom Sadu i Inđiji?',
    answer:
      'Cena moleraja zavisi od stanja zidova (da li je potrebno struganje stare boje, krpljenje pukotina, gletovanje u dve ruke ili samo osvežavanje krečenjem) i izbora boje. Posle brzog pregleda prostora dobijate tačnu ponudu bez skrivenih troškova.',
  },
  {
    question: 'Koliko brzo izlazite na teren i koliko traje krečenje stana?',
    answer:
      'Na procenu u Novom Sadu, Inđiji, Petrovaradinu, Veterniku, Futogu i Staroj Pazovi dolazimo u roku od 1–2 dana. Standardno krečenje dvosobnog stana traje obično 2 do 3 dana, a gletovanje i krečenje 4 do 6 dana.',
  },
  {
    question: 'Da li zaštićujete nameštaj, podove i stolariju pre početka radova?',
    answer:
      'Obavezno. Pre svakog posla detaljno zaštićujemo parket, pločice, nameštaj, prozore i vrata folijom i trakama, a po završetku ostavljamo prostor uredan i čist.',
  },
  {
    question: 'Da li radite i veće poslovne prostore i stambene zgrade?',
    answer:
      'Da. Prihvatamo kako adaptacije stanova i kuća, tako i veće projekte krečenja i gletovanja hodnika stambenih zajednica, lokala, kancelarija i novogradnje.',
  },
];

export function MolerajPage() {
  return (
    <>
      <SeoHead
        title="Moleraj, gletovanje i krečenje Novi Sad i Inđija | Kety-Anđo"
        description="Kvalitetan moleraj u Novom Sadu i Inđiji: mašinsko i ručno gletovanje, bandažiranje, krečenje stanova, kuća i poslovnih prostora bez nereda. Pozovite 064 959 5795."
        path="/moleraj"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-slate-600 tracking-wide">
                  Gletovanje i krečenje <span aria-hidden="true">·</span> Novi Sad i Inđija
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Moleraj Novi Sad i Inđija – gletovanje i krečenje bez nereda
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Tim Kety-Anđo obavlja kompletne molerske radove uz poštovanje dogovorenih rokova i maksimalnu urednost. Pripremamo zidove i plafone gletovanjem do potpune glatkoće i krečimo kvalitetnim bojama u stanovima, kućama i većim poslovnim objektima.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Direktan telefon za moleraj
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
                alt="moleraj gletovanje i krečenje Inđija i Novi Sad"
                fallbackTitle="Moleraj Novi Sad i Inđija"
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
              Šta sve obuhvataju naši molerski radovi?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Dobar moleraj počinje kvalitetnom pripremom podloge. U Novom Sadu, Inđiji i svim okolnim mestima izvodimo sve faze završne obrade zidova i plafona:
            </p>
            <ul className="space-y-3.5 text-base sm:text-lg text-slate-800 pt-4 border-t border-slate-200">
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-slate-900 tabular-nums">1.</span>
                <span>Skidanje stare podloge, sanacija pukotina, fleka od vlage i ugradnja ugaonih lajsni.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-slate-900 tabular-nums">2.</span>
                <span>Mašinsko i ručno gletovanje zidova i plafona, bandažiranje i fino šmirglanje pod reflektorom.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-slate-900 tabular-nums">3.</span>
                <span>Krečenje disperzivnim, poludisperzivnim i perivim akrilnim bojama u dve ili više ruku.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-display font-bold text-slate-900 tabular-nums">4.</span>
                <span>Krečenje ulaza stambenih zajednica, lokala, kancelarija i većih objekata svih namena.</span>
              </li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/gipsarski-radovi"
                className="min-h-[46px] px-5 py-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Pogledajte: Gipsarski radovi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/kontakt"
                className="min-h-[46px] px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Zakažite procenu</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Garancija urednosti i kvaliteta</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                Čisto gradilište i tačni rokovi
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Poštujemo vaše vreme i prostor — dolazimo kada smo dogovorili, pažljivo štitimo sve površine i završavamo radove u predviđenom roku.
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
        heading="Česta pitanja za moleraj i krečenje (Novi Sad i Inđija)"
        items={MOLERAJ_FAQS}
        phoneDisplay="064 959 5795"
        phoneHref="tel:+381649595795"
        ctaText="Pozovite za moleraj"
        accent="slate"
      />
    </>
  );
}

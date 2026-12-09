import { Link } from 'react-router-dom';
import { Phone, ShieldCheck, ArrowRight, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ContactForm } from '../components/ContactForm';
import { FaqSeoSection } from '../components/FaqSeoSection';
import { ResilientImage } from '../components/ResilientImage';
import { SERVICE_AREAS } from '../components/Layout';
import heroRopeAccessImg from '../assets/images/hero_rope_access_1796341434091.jpg';
import buildingFacadeImg from '../assets/images/building_community_facade_1796341435058.jpg';
import interiorGypsumImg from '../assets/images/service_interior_gypsum_1796341435088.jpg';

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Kety-Anđo – Visinski radovi, sanacija curenja, gips i moleraj | Novi Sad, Inđija"
        description="Kety-Anđo: visinski radovi (065 355 8890), sanacija curenja krova i fasade, gipsarski radovi i moleraj (064 959 5795) u Novom Sadu, Inđiji i okolini."
        path="/"
      />

      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Clear Headline & Two Direct Call Services */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Novi Sad <span aria-hidden="true">·</span> Inđija <span aria-hidden="true">·</span> Okolina
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 max-w-2xl [text-wrap:balance]">
                  Visinski radovi, sanacija curenja, gips i moleraj.
                </h1>

                <p className="text-lg text-slate-700 leading-relaxed mt-4 max-w-xl">
                  Izaberite da li su vam potrebni visinski radovi i sanacija curenja ili unutrašnji gipsarski radovi i moleraj i pozovite direktno klikom na broj.
                </p>
              </div>

              {/* Clear Direct Separation of the Two Services + Page Links */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col justify-between gap-4">
                  <div>
                    <div className="font-display text-xl font-extrabold text-slate-900">
                      1. Visinski radovi i curenje
                    </div>
                    <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                      Krovovi, fasade i sanacija curenja sa užadi. Stambene zajednice.
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href="tel:+381653558890"
                      className="w-full min-h-[54px] px-4 py-3 rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors duration-150 flex items-center justify-between gap-2 font-bold"
                    >
                      <span className="font-display text-xl tabular-nums whitespace-nowrap">
                        065 355 8890
                      </span>
                      <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    </a>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-amber-800">
                      <Link
                        to="/visinski-radovi"
                        className="inline-flex items-center gap-1 hover:text-amber-950"
                      >
                        <span>Visinski radovi</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/sanacija-curenja"
                        className="inline-flex items-center gap-1 hover:text-amber-950"
                      >
                        <span>Sanacija curenja</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-100 border border-slate-300 flex flex-col justify-between gap-4">
                  <div>
                    <div className="font-display text-xl font-extrabold text-slate-900">
                      2. Gips i moleraj
                    </div>
                    <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                      Spušteni plafoni, gipsani zidovi, gletovanje i krečenje.
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href="tel:+381649595795"
                      className="w-full min-h-[54px] px-4 py-3 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors duration-150 flex items-center justify-between gap-2 font-bold"
                    >
                      <span className="font-display text-xl tabular-nums whitespace-nowrap">
                        064 959 5795
                      </span>
                      <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    </a>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-slate-800">
                      <Link
                        to="/gipsarski-radovi"
                        className="inline-flex items-center gap-1 hover:text-slate-950"
                      >
                        <span>Gipsarski radovi</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/moleraj"
                        className="inline-flex items-center gap-1 hover:text-slate-950"
                      >
                        <span>Moleraj</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Photo */}
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-slate-200 min-h-[260px] sm:min-h-[340px] lg:min-h-0">
              <ResilientImage
                src={heroRopeAccessImg}
                alt="visinski radovi Novi Sad i Inđija alpinistički pristup"
                fallbackTitle="Visinski građevinski radovi"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <div className="text-sm font-semibold text-amber-300">
                  Kety-Anđo <span aria-hidden="true">·</span> Sigurnost i moderna oprema
                </div>
                <p className="font-display text-lg font-bold mt-0.5 text-white">
                  Pristup krovovima i fasadama bez skela, korpi i dizalica
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01: Visinski građevinski radovi i sanacija curenja */}
      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
              <div>
                <div className="text-sm font-bold text-amber-700 tabular-nums">
                  01. Spoljašnji radovi na visini
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-2 max-w-xl [text-wrap:balance]">
                  Visinski građevinski radovi i sanacija curenja
                </h2>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed mt-4">
                  Sigurnost, stručnost i moderna oprema su osnova našeg rada. Pomoću alpinističkih kanapa dolazimo do krovova i delova zgrade koji su potpuno nepristupačni korpama i dizalicama.
                </p>

                <ul className="mt-7 space-y-3.5 text-base sm:text-lg text-slate-800 pt-6 border-t border-slate-200">
                  <li className="flex items-start gap-3">
                    <span className="font-display font-bold text-amber-700 tabular-nums">1.</span>
                    <span>Pronalazak i sprečavanje curenja krova, crepa, limarije i oluka na visini.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display font-bold text-amber-700 tabular-nums">2.</span>
                    <span>Sanacija prokišnjavanja fasada, pukotina i hidroizolacija na teško dostupnim mestima.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display font-bold text-amber-700 tabular-nums">3.</span>
                    <span>Redovna saradnja sa stambenim zajednicama i upravnicima zgrada.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display font-bold text-amber-700 tabular-nums">4.</span>
                    <span>Strogi sigurnosni protokoli i višegodišnje iskustvo na terenu.</span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/visinski-radovi"
                    className="min-h-[44px] px-4 py-2 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Detaljnije: Visinski radovi</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/sanacija-curenja"
                    className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Detaljnije: Sanacija curenja</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Telefon za visinske radove i curenje
                  </div>
                  <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                    065 355 8890
                  </div>
                </div>
                <a
                  href="tel:+381653558890"
                  className="min-h-[54px] px-6 py-3.5 rounded-lg bg-amber-600 text-white font-bold text-base inline-flex items-center justify-center gap-2.5 hover:bg-amber-700 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Pozovite 065 355 8890</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col">
              <div className="flex-1 min-h-[260px]">
                <ResilientImage
                  src={buildingFacadeImg}
                  alt="sanacija curenja krova Inđija i održavanje stambenih zgrada Novi Sad"
                  fallbackTitle="Održavanje stambenih zgrada"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 border-t border-slate-200">
                <div className="font-display text-lg font-bold text-slate-900">
                  Saradnja sa stambenim zajednicama
                </div>
                <p className="text-base text-slate-600 mt-1.5 leading-relaxed">
                  Brze intervencije i održavanje zgrada svih visina u Novom Sadu, Inđiji i okolini bez postavljanja skupe skele.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Gipsarski radovi i moleraj */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col">
              <div className="flex-1 min-h-[260px]">
                <ResilientImage
                  src={interiorGypsumImg}
                  alt="gipsarski radovi spušteni plafoni i moleraj krečenje Novi Sad i Inđija"
                  fallbackTitle="Gipsarski radovi i moleraj"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 border-t border-slate-200 bg-white">
                <div className="font-display text-lg font-bold text-slate-900">
                  Uredno, precizno i u roku
                </div>
                <p className="text-base text-slate-600 mt-1.5 leading-relaxed">
                  Radimo u stanovima, kućama, lokalima i većim poslovnim prostorima uz potpunu zaštitu nameštaja i podova.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-10">
              <div>
                <div className="text-sm font-bold text-slate-600 tabular-nums">
                  02. Unutrašnji radovi
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-2 max-w-xl [text-wrap:balance]">
                  Gipsarski radovi, gletovanje i moleraj
                </h2>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed mt-4">
                  Odvojeni tim za unutrašnje radove obavlja kompletnu suvu gradnju i završno molersko uređenje. Poslujemo odgovorno, brzo i kvalitetno na objektima svih veličina.
                </p>

                <ul className="mt-7 space-y-3.5 text-base sm:text-lg text-slate-800 pt-6 border-t border-slate-200">
                  <li className="flex items-start gap-3">
                    <span className="font-display font-bold text-slate-900 tabular-nums">1.</span>
                    <span>Novi gipsani zidovi, pregrade, spušteni plafoni i priprema za rasvetu.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display font-bold text-slate-900 tabular-nums">2.</span>
                    <span>Popravka gipsanog zida (krpljenje rupa, pukotina i sanacija posle vlage).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display font-bold text-slate-900 tabular-nums">3.</span>
                    <span>Mašinsko i ručno gletovanje, bandažiranje i ravnanje zidova.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display font-bold text-slate-900 tabular-nums">4.</span>
                    <span>Krečenje stanova, kuća i poslovnih prostora bez nereda.</span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/gipsarski-radovi"
                    className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Detaljnije: Gipsarski radovi</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/moleraj"
                    className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Detaljnije: Moleraj</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Telefon za gips i moleraj
                  </div>
                  <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                    064 959 5795
                  </div>
                </div>
                <a
                  href="tel:+381649595795"
                  className="min-h-[54px] px-6 py-3.5 rounded-lg bg-slate-900 text-white font-bold text-base inline-flex items-center justify-center gap-2.5 hover:bg-slate-800 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Pozovite 064 959 5795</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stambene zajednice, sigurnost i veći projekti */}
      <section className="py-14 sm:py-20 bg-slate-900 text-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-400">
              <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Bezbednost · Stambene zajednice · Veći projekti</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-3 [text-wrap:balance]">
              Prihvatamo i veće projekte na objektima svih veličina
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mt-4">
              Garantujemo profesionalnost i pouzdanost. Obavljamo poslove od manjih popravki za stambene zajednice do velikih projekata uz poštovanje svih bezbednosnih standarda i višegodišnje iskustvo na terenu.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
              <div className="font-display text-xl font-bold text-white">
                Sigurnosni protokoli
              </div>
              <p className="text-base text-slate-300 mt-2 leading-relaxed">
                Dvostruka užad, atestirana oprema i obučen tim za bezbedan rad na svakoj visini.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
              <div className="font-display text-xl font-bold text-white">
                Stambene zajednice
              </div>
              <p className="text-base text-slate-300 mt-2 leading-relaxed">
                Pouzdana saradnja sa upravnicima zgrada u Novom Sadu, Inđiji i okolini.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
              <div className="font-display text-xl font-bold text-white">
                Veći projekti i rokovi
              </div>
              <p className="text-base text-slate-300 mt-2 leading-relaxed">
                Poslujemo odgovorno, brzo i kvalitetno na objektima svih veličina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SEO Section */}
      <FaqSeoSection />

      {/* Contact & Local SEO Area Section */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="text-sm font-bold text-amber-700">
                  Kontaktirajte nas za pouzdano partnerstvo
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-2 [text-wrap:balance]">
                  Kliknite na broj za direktan poziv
                </h2>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed mt-3">
                  Na telefonu je dovoljno da pritisnete polje sa brojem koji vam treba.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="tel:+381653558890"
                  className="flex items-center justify-between p-5 rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors duration-150 min-h-[80px]"
                >
                  <div>
                    <div className="text-sm font-semibold text-amber-100">
                      Visinski radovi i sanacija curenja
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums mt-0.5">
                      065 355 8890
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-amber-700/60 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" aria-hidden="true" />
                  </div>
                </a>

                <a
                  href="tel:+381649595795"
                  className="flex items-center justify-between p-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors duration-150 min-h-[80px]"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-300">
                      Gipsarski radovi i moleraj
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums mt-0.5">
                      064 959 5795
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" aria-hidden="true" />
                  </div>
                </a>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Novi Sad, Inđija i okolina
                    </h3>
                    <p className="text-base text-slate-600 mt-1 leading-relaxed">
                      {SERVICE_AREAS.join(', ')}.
                    </p>
                    <Link
                      to="/kontakt"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-amber-800 mt-3"
                    >
                      <span>Otvori stranicu Kontakt</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Saveti i Rešenja + Područja na kojima radimo (iznad futera) */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-sm font-bold text-amber-700">
                Stručni vodiči i rešenja
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Saveti za sanaciju krova, prokišnjavanje, oluke, pukotine i buđ
              </h2>
              <p className="text-base text-slate-700 mt-2 leading-relaxed">
                Pročitajte detaljne vodiče o cenama, procedurama za stambene zajednice, izboru materijala i trajnim rešenjima za objekte u Novom Sadu, Inđiji i okolini.
              </p>
            </div>
            <Link
              to="/saveti"
              className="min-h-[52px] px-6 py-3.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-bold text-base inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Otvori Savete i Rešenja</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Područja na kojima radimo
            </h2>
            <p className="text-base text-slate-600 mt-1.5">
              Izlazimo na teren za visinske radove, sanaciju curenja, gipsarske radove i moleraj u svim sledećim mestima:
            </p>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area}
                  className="px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-sm sm:text-base font-semibold text-slate-800 flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                  <span className="truncate">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

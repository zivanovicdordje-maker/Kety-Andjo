import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import interiorGypsumImg from '../assets/images/service_interior_gypsum_1796341435088.jpg';

const RUPE_FAQS: ServiceFaqItem[] = [
  {
    question: 'Koji je najbolji materijal za popunjavanje velikih rupa u zidu?',
    answer:
      'Kod masivnih zidova od cigle i betona najbolji materijal za velike i duboke rupe je gipsano-krečni ili cementni malter (odnosno električarski gips pomešan sa komadima cigle), dok je za gips-kartonske zidove jedino ispravno ubaciti drvenu ili metalnu letvicu iza rupe i ušrafiti novu parčad gips-ploče.',
  },
  {
    question: 'Da li je dobro popunjavanje rupa u zidu lepkom za pločice?',
    answer:
      'Lepak za pločice je izuzetno čvrst i ne puca lako pri većoj debljini, pa je odličan kao podloga za duboke šliceve od struje, vodovodnih cevi ili rupe u vlažnim prostorijama i na betonu. Ipak, on je grub i siv, pa preko njega obavezno ide glet masa pre krečenja.',
  },
  {
    question: 'Kada koristiti silikon za popunjavanje rupa u zidu, a kada ne?',
    answer:
      'Klasičan sanitarni silikon se NE koristi na zidovima koji se kreče jer farba ne može da se uhvati za njega i ostavlja masne mrlje. Ako želite zaptivanje uz lajsne ili okvire koje ćete krečiti, koristi se isključivo akrilni kit (akrilni silikon), dok se pravi silikon koristi samo oko kade, lavaboa i pločica.',
  },
  {
    question: 'Da li radite i manje popravke rupa posle majstora za struju, klimu ili cevi?',
    answer:
      'Da. U Novom Sadu, Inđiji i okolini redovno krpimo rupe i šliceve u zidovima i plafonima nakon ugradnje klima uređaja, zamene cevi ili radova na elektroinstalacijama, sve do završnog krečenja.',
  },
];

export function PopunjavanjeRupaPage() {
  return (
    <>
      <SeoHead
        title="Popunjavanje rupa u zidu – Gips, lepak, velike rupe | Kety-Anđo"
        description="Kako popuniti velike rupe u zidu: poređenje gipsa, lepka za pločice, silikona i najboljih materijala za popunjavanje rupa u zidu u Novom Sadu i Inđiji. Pozovite 064 959 5795."
        path="/popunjavanje-rupa-u-zidu"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-slate-600 tracking-wide">
                  Krpljenje i priprema zidova <span aria-hidden="true">·</span> Novi Sad i Inđija
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Popunjavanje rupa u zidu – kako trajno sanirati male i velike rupe
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Bilo da je rupa nastala posle postavljanja klime, štemovanja cevi i kablova, udarca kvakom u gipsanu ploču ili vađenja starih tiplova, nepravilno krpljenje ostavlja udubljenje i ružnu fleku pod svetlom. Kety-Anđo u Novom Sadu, Inđiji i okolini vraća oštećene zidove u potpuno ravno stanje.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Pozovite majstore za krpljenje i moleraj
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

            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 min-h-[260px]">
              <ResilientImage
                src={interiorGypsumImg}
                alt="popunjavanje rupa u zidu gipsom i gletovanje Novi Sad"
                fallbackTitle="Popunjavanje rupa u zidu"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <article className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Kako popuniti velike rupe u zidu od cigle, betona i gips-kartona?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Pitanje <strong>kako popuniti velike rupe u zidu</strong> ne može se rešiti samo jednim potezom glet mase. Obična glet masa u debelom sloju (preko 3–4 mm) puca, sleže se i otpada prilikom sušenja. Zato se <strong>popunjavanje velikih rupa u zidu</strong> uvek radi slojevito, u zavisnosti od vrste zida.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Kod zidanih zidova (cigla, giter blok, beton) rupa se prvo čisti od mrvljenog maltera, kvasi vodom ili premazuje vezivnim prajmerom, a duboka šupljina se ispunjava grubim malterom ili komadima cigle utopljenim u vezivnu masu. Tek kada taj osnovni „čep“ očvrsne 2 do 3 milimetra ispod nivoa zida, preko njega se lepi armirajuća mrežica i nanosi fina masa za ravnanje. Kod gipsanih zidova, velika rupa se opseca u pravilan kvadrat, iza ivica se ušrafljuje pomoćna letvica ili CD profil, postavlja se novi komad gips-ploče, bandažira i gletuje.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 pt-4 border-t border-slate-200">
              Poređenje: popunjavanje rupa u zidu gipsom vs. lepkom za pločice
            </h2>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Popunjavanje rupa u zidu gipsom
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              <strong>Popunjavanje rupa u zidu gipsom</strong> (građevinskim ili električarskim gipsom) je najbrži metod za suve unutrašnje prostorije — hodnike, dnevne i spavaće sobe. Gips steže za 10 do 20 minuta, lako se ravna špaklom dok je svež i ne skuplja se preterano u manjim dubinama. Međutim, nije otporan na stalnu vlagu i zahteva brz rad pre nego što se zamešana masa stegne u posudi.
            </p>

            <h3 className="font-display text-xl font-bold text-slate-900">
              Popunjavanje rupa u zidu lepkom za pločice
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              <strong>Popunjavanje rupa u zidu lepkom za pločice</strong> (naročito fleksibilnim C2TE lepkom) sve češće koriste iskusni majstori kod dubokih kanala za cevi, oko ulaznih vrata, na betonskim zidovima i u kupatilima ili kuhinjama. Lepak ima izuzetno snažno prijanjanje, ne reaguje loše na vlagu i daje dovoljno vremena za oblikovanje, a u kombinaciji sa fasadnom mrežicom stvara armirani sloj koji se nikada ne odvaja. Nakon potpunog sušenja preko njega se nanose dva tanka sloja gleta za glatku teksturu.
            </p>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 pt-2">
              Silikon za popunjavanje rupa u zidu i koji je najbolji materijal?
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Česta zabluda je upotreba običnog sanitarnog proizvoda kao što je <strong>silikon za popunjavanje rupa u zidu</strong>. Klasični silikoni na bazi sirćetne kiseline ili neutralni silikoni ne mogu da se šmirglaju niti prekreče — boja na njima puca u kapljicama i ostaje trajno vidljiva fleka. Jedina situacija kada je tubirani materijal opravdan jesu uske fuge uz stolariju i lajsne gde se koristi isključivo <em>akrilni kit koji može da se kreči</em>.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Zato ne postoji jedno univerzalno <strong>sredstvo za popunjavanje rupa u zidu</strong> za sve situacije: za rupe od eksera i tiplova dovoljan je gotov akrilni git ili glet masa, za šliceve i duboke rupe u zidu <strong>najbolji materijal za popunjavanje rupa u zidu</strong> je kombinacija građevinskog gipsa ili fleksibilnog lepka sa mrežicom, dok je za otvore u knaufu obavezna zamena komada ploče. Kada završimo sanaciju rupa, naš tim za{' '}
              <Link to="/gipsarski-radovi" className="font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700">
                gipsarske radove
              </Link>{' '}
              i{' '}
              <Link to="/moleraj" className="font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700">
                moleraj
              </Link>{' '}
              gletuje i kreči ceo zid bez ikakvih tragova, a ako imate i linijske prsline, pogledajte naš vodič za{' '}
              <Link to="/sanacija-pukotina-u-zidu" className="font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700">
                sanaciju pukotina u zidu
              </Link>.
            </p>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Glatki zidovi bez tragova krpljenja</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Treba vam krpljenje rupa ili šliceva u zidu?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite nas za brzu sanaciju zidova i plafona u Novom Sadu, Inđiji i okolnim mestima.
              </p>
              <a
                href="tel:+381649595795"
                className="w-full min-h-[52px] px-5 py-3 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-bold text-base inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">064 959 5795</span>
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Povezane usluge i vodiči
              </h3>
              <div className="divide-y divide-slate-100 text-sm font-bold">
                <Link
                  to="/sanacija-pukotina-u-zidu"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Sanacija pukotina u zidu</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/gipsarski-radovi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Gipsarski radovi i knauf popravke</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/moleraj"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Moleraj, gletovanje i krečenje</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <ServiceFaqSection
        heading="Česta pitanja za popunjavanje rupa u zidu"
        items={RUPE_FAQS}
        phoneDisplay="064 959 5795"
        phoneHref="tel:+381649595795"
        ctaText="Pozovite za sanaciju zidova"
        accent="slate"
      />
    </>
  );
}

import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import buildingFacadeImg from '../assets/images/building_community_facade_1796341435058.jpg';

const OLUK_FAQS: ServiceFaqItem[] = [
  {
    question: 'Zašto oluk curi i preliva na spojevima iako nije probušen?',
    answer:
      'U većini slučajeva oluk je zapušen lišćem, muljem i gnezdima ptica u slivnom kotliću ili kolenu, pa voda stoji i preliva preko ivice ili kroz stari popucali silikon na spoju. Drugi čest uzrok je gubitak pada kada olabave držači oluka od težine snega.',
  },
  {
    question: 'Kako popravljate oluke na 5. ili 8. spratu bez skele i dizalice?',
    answer:
      'Naš alpinistički tim se spušta direktno sa krova pomoću dvostruke sigurnosne užadi duž celog horizontalnog oluka ili vertikale. To omogućava precizno čišćenje, nitovanje, lemljenje ili zaptivanje oluka i u uskim dvorištima gde auto-korpa nema pristup.',
  },
  {
    question: 'Da li je moguća sanacija kada je korozija načela metalni oluk?',
    answer:
      'Ako je korozija zahvatila samo manji deo ili spoj, oluk se detaljno čisti do zdravog metala, štiti antikorozivnim premazom i prekriva ojačanom vodootpornom trakom ili novim umetkom. Ako je oluk potpuno progoreo celom dužinom, vršimo zamenu dotrajalih sekcija na visini.',
  },
  {
    question: 'Koliko košta čišćenje i dihtovanje oluka na visini u Novom Sadu i Inđiji?',
    answer:
      'Cena zavisi od visine objekta, dužine oluka i stepena oštećenja. Stambenim zajednicama i vlasnicima kuća dajemo jasnu procenu pre početka posla, bez skrivenih troškova.',
  },
];

export function PopravkaOlukaPage() {
  return (
    <>
      <SeoHead
        title="Popravka oluka na visini – Oluk curi, čišćenje i dihtovanje | Kety-Anđo"
        description="Oluk curi ili je zapušen? Alpinističko čišćenje, dihtovanje i popravka oluka na visini bez skele u Novom Sadu, Inđiji i okolini. Pozovite 065 355 8890."
        path="/popravka-oluka-na-visini"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Limarija bez skele <span aria-hidden="true">·</span> Novi Sad, Inđija i okolina
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Popravka oluka na visini – rešenje kada oluk curi, preliva ili je zapušen
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Kada oluk curi niz fasadu na višespratnici, voda za kratko vreme uništava termoizolaciju, odlepljuje malter i stvara vlagu u stanovima. Kety-Anđo obavlja čišćenje, dihtovanje i zamenu oštećenih oluka alpinističkom tehnikom bez skela i dizalica širom Novog Sada, Inđije i okoline.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Pozovite ekipu za oluke na visini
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

            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 min-h-[260px]">
              <ResilientImage
                src={buildingFacadeImg}
                alt="popravka oluka na visini bez skele Novi Sad i Inđija"
                fallbackTitle="Popravka oluka na visini"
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
              Zašto oluk curi i koje štete pravi na zgradi i fasadi?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Pretraga <strong>„oluk curi“</strong> jedna je od najčešćih tokom jesenjih kiša i prolećnog topljenja snega. Iako kvar na oluku deluje bezazleno u odnosu na sam krov, neispravan oluk je direktan krivac za propadanje fasada i pojavu vlage na zidovima gornjih i prizemnih stanova. Kada voda nekontrolisano prska iz spoja vertikalne cevi ili preliva preko prednje ivice horizontalnog oluka, ona natapa stiropor ili ciglu, a zimi se u toj zoni stvara led koji kida spoljni sloj fasade i stvara opasne ledenice iznad ulaza zgrade.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 pt-4 border-t border-slate-200">
              Najčešći kvarovi: začepljenje, korozija i popuštanje spojeva
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Na terenu u Novom Sadu, Petrovaradinu, Sremskoj Kamenici, Inđiji i Staroj Pazovi susrećemo tri glavna problema na olucima:
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900">
              1. Začepljenje horizontalnih oluka i vertikalnih slivnika
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Lišće sa okolnog drveća, iglice, prašina i ptičja gnezda stvaraju čvrste čepove na ulazu u olučni kotlić i na krivinama kolena. Zbog toga voda stoji u oluku, opterećuje kuke težinom i preliva direktno pod strehu i niz fasadu. Redovno ručno čišćenje i ispiranje vraća pun protok vode.
            </p>

            <h3 className="font-display text-xl font-bold text-slate-900">
              2. Korozija oluka i propale spojnice
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Stari pocinkovani oluci vremenom gube zaštitni sloj na mestima gde se zadržava vlažan mulj, pa <strong>korozija</strong> stvara sitne rupice kroz koje kaplje voda. Takođe, stari građevinski kit ili obični sanitarni silikoni na spojevima pucaju usled širenja i skupljanja lima između letnjih vrućina i zimskih minusa. Mi uklanjamo stari kit, odmašćujemo spoj, zaštićujemo rđu i nanosimo trajno elastični poliuretanski zaptivač za limariju.
            </p>

            <h3 className="font-display text-xl font-bold text-slate-900">
              3. Odvaljene šelne, kuke i pogrešan nagib
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Usled teškog snega ili snažnog vetra, držači oluka popuštaju, vertikale se odvajaju od zida i lupaju na vetru, a horizontalni oluk gubi pad ka odvodu. Naši radnici na visini ponovo ankerišu šelne u zid, vraćaju ispravan pad oluka i zamenjuju oštećena kolena i segmente.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 pt-4 border-t border-slate-200">
              Dihtovanje i popravka oluka alpinističkom tehnikom bez skele
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Kod zgrada od četiri, šest ili deset spratova, kao i kod objekata sa uskim prolazima gde je postavljanje skele neizvodljivo, naši{' '}
              <Link to="/visinski-radovi" className="font-bold text-amber-700 underline underline-offset-4 hover:text-amber-900">
                visinski radovi alpinističkom tehnikom
              </Link>{' '}
              su najbrže i najekonomičnije rešenje. Nema zauzimanja ulice, nema čekanja dizalice ni oštećenja zelenih površina — tim izlazi na krov, postavlja bezbednosne sisteme i u istom danu čisti, zaptiva i učvršćuje kompletne oluke na vašem objektu.
            </p>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Bez skela i bez oštećenja dvorišta</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Oluk curi ili preliva na zgradi?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite nas za čišćenje, dihtovanje i učvršćivanje oluka u Novom Sadu, Inđiji i okolini.
              </p>
              <a
                href="tel:+381653558890"
                className="w-full min-h-[52px] px-5 py-3 rounded-lg bg-amber-600 text-white hover:bg-amber-700 font-bold text-base inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">065 355 8890</span>
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Povezane stranice
              </h3>
              <div className="divide-y divide-slate-100 text-sm font-bold">
                <Link
                  to="/visinski-radovi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Visinski radovi Novi Sad i Inđija</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/sanacija-krova-na-zgradi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Sanacija krova na zgradi</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/prokisnjavanje-krova-i-plafona"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Prokišnjavanje krova i plafona</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/sanacija-curenja"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Sanacija curenja</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <ServiceFaqSection
        heading="Česta pitanja za popravku oluka na visini"
        items={OLUK_FAQS}
        phoneDisplay="065 355 8890"
        phoneHref="tel:+381653558890"
        ctaText="Pozovite za popravku oluka"
        accent="amber"
      />
    </>
  );
}

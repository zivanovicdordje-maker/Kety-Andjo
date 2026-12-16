import { Link } from 'react-router-dom';
import { Phone, ArrowRight, MapPin, ShieldCheck, BookOpen } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import buildingFacadeImg from '../assets/images/building_community_facade_1796341435058.jpg';

const TARGET_PLACES = [
  'Novi Sad',
  'Inđija',
  'Petrovaradin',
  'Sremski Karlovci',
  'Veternik',
  'Futog',
  'Beška',
  'Čortanovci',
  'Stara Pazova',
  'Ruma',
];

const OTHER_GUIDES = [
  {
    to: '/sanacija-curenja-krov-fasada',
    tag: 'Sanacija curenja',
    title: 'Sanacija curenja krova, terase i fasade – Novi Sad i Inđija',
    desc: 'Kako pronaći skriveni izvor vlage, rešiti curenje oluka i zadihtovati spojeve oko prozora.',
  },
  {
    to: '/gipsarski-radovi-spusteni-plafoni',
    tag: 'Gipsarski radovi',
    title: 'Gipsarski radovi, pregradni zidovi i spušteni plafoni – Novi Sad i Inđija',
    desc: 'Popravka rupa i pukotina na gipsu, sanacija posle vlage, pregradni zidovi i spušteni plafoni.',
  },
  {
    to: '/gletovanje-krecenje-stanova',
    tag: 'Gletovanje i moleraj',
    title: 'Mašinsko gletovanje i krečenje stanova i lokala – Novi Sad i Inđija',
    desc: 'Zašto je gletovanje presudno pre farbanja i kako organizujemo krečenje bez nereda.',
  },
];

export function VisinskiStambeneZajednicePage() {
  return (
    <>
      <SeoHead
        title="Visinski alpinistički radovi i održavanje zgrada – Novi Sad i Inđija | Kety-Anđo"
        description="Alpinistički visinski radovi bez skele za stambene zajednice i poslovne objekte u Novom Sadu i Inđiji: sanacija fasada, krovova, oluka i hitne intervencije. 065 355 8890."
        path="/visinski-radovi-stambene-zajednice"
      />

      {/* Hero / Uvodni deo */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Stambene zajednice <span aria-hidden="true">·</span> Novi Sad, Inđija i okolina
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Visinski alpinistički radovi i održavanje zgrada – Novi Sad i Inđija
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Održavanje višespratnica i većih objekata u Novom Sadu, Inđiji i okolnim mestima često zaustavlja jedan tehnički problem: prilaz za dizalicu je blokiran parkiranim vozilima, zelenilom ili uskim dvorištem, a montaža fasadne skele košta više od same popravke. Alpinistički radovi sa užadi omogućavaju brzu, tihu i znatno povoljniju intervenciju na bilo kojoj visini.
                </p>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-3">
                  Saznajte kako pristupamo nepristupačnim delovima objekta, kako saniramo oštećene fasade i na koji način sarađujemo sa upravnicima zgrada uz poštovanje svih bezbednosnih protokola.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Alpinističke intervencije i predmeri za zgrade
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
                alt="visinski alpinistički radovi održavanje zgrada Novi Sad i Inđija"
                fallbackTitle="Visinski radovi za stambene zajednice"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Glavni sadržaj (H2 sekcije iz FAQ grupe 2) */}
      <article className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
            <section className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kako radite popravke tamo gde auto-korpa i dizalica ne mogu da priđu?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                U gusto izgrađenim delovima Novog Sada (Grbavica, Stari grad, Liman, Detelinara, Podbara), kao i u centru Inđije i Stare Pazove, većina zgrada ima zatvorene svetlarnike, dvorišta sa niskim prolazima, iznad njih viseći elektro-kablovi ili kosine krova iznad nižih objekata gde teška mehanizacija fizički ne može da se postavi.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Naš tim koristi industrijsku alpinističku tehniku pristupa užadima. Na sigurnim nosećim elementima krova ili atike postavljamo nezavisne tačke sidrenja sa dvostrukim sistemom užadi (radno i sigurnosno uže), čime radnik bez oštećenja krovnog pokrivača stiže direktno do mesta kvara — bilo da je to šesti ili šesnaesti sprat.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Ovakav pristup ne zahteva dozvole za zauzeće javne površine niti blokiranje saobraćaja, a priprema za rad traje svega dvadesetak minuta. Zbog toga stanari i vlasnici objekata štede na troškovima najma korpe ili postavljanja skele, dok se posao završava brže i uz minimalno ometanje svakodnevnog života u zgradi.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Šta kada puca fasada ili otpada malter sa višespratnice?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Odlomljeni komadi maltera, podignuta stiropor fasada ili napukli dekorativni venci na višespratnicama nisu samo estetski problem, već direktna opasnost za prolaznike, automobile i decu ispred ulaza. Čim se pojavi pukotina, kiša i zimsko smrzavanje ubrzavaju širenje šupljine iza sloja maltera, pa se oštećenje širi iz meseca u mesec.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Prilikom intervencije na fasadi prvo obezbeđujemo zonu ispod objekta, a zatim sa užadi pažljivo kucanjem proveravamo stabilnost okolnog sloja i bezbedno obijamo sve nadute i nestabilne delove koji prete da padnu. Podlogu potom otprašujemo i premazujemo dubinskim kontakt-prajmerom.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Na pripremljenu površinu ugrađujemo lepak i staklenu fasadnu mrežicu sa preklopima, ili saniramo betonske delove reparaturnim malterom, a zatim nanosimo završni vodoodbojni sloj u najbližem tonu postojeće fasade. Time se zgrada ponovo osigurava, a prodor vlage u zidove stanova u potpunosti zaustavlja.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kako sarađujete sa stambenim zajednicama i upravnicima zgrada?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Upravnicima stambenih zajednica u Novom Sadu, Petrovaradinu, Inđiji, Rumi i Staroj Pazovi najvažniji su brz odziv, pouzdana dijagnoza i uredna dokumentacija za skupštinu stanara. Kada nas upravnik ili predstavnik stanara pozove zbog curenja krova, oluka koji se odvojio posle vetra ili otpale fasade, izlazimo na pregled u najkraćem roku.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Tokom samog pregleda fotografišemo oštećenja sa visine kako bi svi stanari na oglasnoj tabli ili viber grupi jasno videli u čemu je kvar. Na osnovu snimljenog stanja dostavljamo pisanu ponudu sa preciznim predmerom radova, specifikacijom materijala i rokom izvođenja, kako bi stambena zajednica mogla transparentno da odobri trošak.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Pored hitnih popravki posle oluja i nevremena, za stambene zajednice radimo i plansko održavanje: čišćenje i dihtovanje oluka, zatvaranje svetlarnika, montažu zaštitnih iglica i mreža protiv golubova, kao i zaptivanje dilatacija između lamela uz uredno izdavanje računa preko računa stambene zajednice.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Da li poštujete bezbednosne standarde i da li prihvatate veće projekte?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Bezbednost na visini je apsolutni prioritet našeg poslovanja. Svaki zahvat izvodi se isključivo sa atestiranom opremom za rad na užetu (dvostruka statička užad, sertifikovani pojasevi, zaustavljači pada i zaštita užadi na oštrim ivicama atike i lima), uz stalnu međusobnu kontrolu tima na terenu.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Pored manjih intervencija na pojedinačnim stanovima, terasama i kućama, uspešno preuzimamo i veće projekte na stambenim blokovima, poslovnim centrima, industrijskim halama, silosima i javnim objektima svih visina. Po potrebi organizujemo veći broj alpinista istovremeno kako bi se rokovi ispoštovali bez kašnjenja.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Svakom većem poslu pristupamo planski: izrađujemo dinamiku izvođenja, poštujemo kućni red stambenih zgrada ili radno vreme poslovnih objekata i garantujemo kvalitet ugrađenih materijala i izvedenih radova.
              </p>
            </section>
          </div>

          {/* Desna kolona: CTA i srodne stranice */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Za upravnike i stambene zajednice</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Potrebna vam je ponuda za zgradu ili halu?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Organizujemo besplatan pregled objekta, fotografije oštećenja sa visine i precizan predmer radova za skupštinu stanara ili firmu.
              </p>
              <a
                href="tel:+381653558890"
                className="w-full min-h-[54px] px-5 py-3 rounded-lg bg-amber-600 text-white hover:bg-amber-700 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">065 355 8890</span>
              </a>
              <Link
                to="/kontakt"
                className="w-full min-h-[48px] px-5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 font-bold text-sm inline-flex items-center justify-center"
              >
                Pošaljite upit za predmer
              </Link>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Povezane stranice usluga
              </h3>
              <div className="divide-y divide-slate-100 text-sm font-bold">
                <Link
                  to="/visinski-radovi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Visinski radovi – pregled usluge</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/sanacija-krova-na-zgradi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Vodič: Sanacija krova na zgradi</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/popravka-oluka-na-visini"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Vodič: Popravka oluka na visini</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Lokalni blok: Gde izlazimo na teren */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Brz izlazak na objekat</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Gde izlazimo na teren
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Visinske alpinističke intervencije i redovno održavanje zgrada izvodimo u Novom Sadu, Inđiji i okolnim naseljima: Sremski Karlovci, Stara Pazova, Ruma, Beška, Čortanovci, Petrovaradin, Futog i Veternik.
              </p>
              <div className="pt-2 flex flex-wrap gap-2.5">
                {TARGET_PLACES.map((place) => (
                  <span
                    key={place}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 inline-flex items-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                    <span>{place}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* CTA kartica za direktan poziv */}
            <div className="lg:col-span-5 bg-amber-50 border border-amber-200 rounded-xl p-6 sm:p-8 space-y-4">
              <div className="text-sm font-bold text-amber-800">
                Odeljenje za visinske radove i zgrade
              </div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Dogovorite izlazak alpinista
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite direktno za hitne intervencije posle vetra i kiše ili zakazivanje pregleda fasade i krova bez skele.
              </p>
              <a
                href="tel:+381653558890"
                className="w-full min-h-[56px] px-6 py-3.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors font-bold text-lg inline-flex items-center justify-center gap-2.5"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Pozovite 065 355 8890</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interno linkovanje: Pročitajte i ostale vodiče */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Korisni vodiči za vlasnike i upravnike</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Pročitajte i ostale vodiče
              </h2>
            </div>
            <Link
              to="/saveti"
              className="text-sm font-bold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Svi saveti i rešenja</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OTHER_GUIDES.map((guide) => (
              <Link
                key={guide.to}
                to={guide.to}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-amber-500 transition-colors"
              >
                <div>
                  <div className="text-xs font-bold text-amber-700 tracking-wide">
                    {guide.tag}
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-slate-900 mt-2 leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                    {guide.desc}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <span>Pročitaj vodič</span>
                  <ArrowRight className="w-4 h-4 text-amber-700" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import { Phone, ArrowRight, MapPin, ShieldCheck, BookOpen } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import heroRopeAccessImg from '../assets/images/hero_rope_access_1796341434091.jpg';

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
    to: '/visinski-radovi-stambene-zajednice',
    tag: 'Alpinistički radovi',
    title: 'Visinski alpinistički radovi i održavanje zgrada – Novi Sad i Inđija',
    desc: 'Pristup nepristupačnim delovima bez skele, sanacija fasada i saradnja sa upravnicima zgrada.',
  },
  {
    to: '/gipsarski-radovi-spusteni-plafoni',
    tag: 'Gipsarski radovi',
    title: 'Gipsarski radovi, pregradni zidovi i spušteni plafoni – Novi Sad i Inđija',
    desc: 'Krpljenje rupa i pukotina, sanacija gipsa posle curenja, zvučna izolacija i LED spušteni plafoni.',
  },
  {
    to: '/gletovanje-krecenje-stanova',
    tag: 'Gletovanje i moleraj',
    title: 'Mašinsko gletovanje i krečenje stanova i lokala – Novi Sad i Inđija',
    desc: 'Priprema zidova za besprekoran izgled, organizacija krečenja bez nereda i spisak terena.',
  },
];

export function SanacijaCurenjaKrovFasadaPage() {
  return (
    <>
      <SeoHead
        title="Sanacija curenja krova, terase i fasade – Novi Sad i Inđija | Kety-Anđo"
        description="Stručno otkrivanje i trajna sanacija curenja krova, oluka, terase, prozora i fasade u Novom Sadu, Inđiji i okolini bez skele. Pozovite 065 355 8890."
        path="/sanacija-curenja-krov-fasada"
      />

      {/* Hero / Uvodni deo */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Stručni vodič <span aria-hidden="true">·</span> Novi Sad, Inđija i okolina
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Sanacija curenja krova, terase i fasade – Novi Sad i Inđija
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Pojava tamne fleke na plafonu, kapanje niz okvir prozora ili vlažan zid posle kiše znak su da voda već neko vreme prodire kroz spoljni omotač objekta. Za stanare, vlasnike kuća i upravnike stambenih zajednica u Novom Sadu, Inđiji i okolnim mestima najveći problem je pronaći tačan izvor vlage i zatvoriti ga trajno, bez nepotrebnih troškova za skupe skele i dizalice.
                </p>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-3">
                  U ovom vodiču objašnjavamo kako naš alpinistički tim otkriva skriveni put vode, kako popravljamo oluke i krovni lim i čime zaptivamo spojeve oko prozora i fasadnih dilatacija.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Hitna dijagnostika i sanacija curenja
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
                src={heroRopeAccessImg}
                alt="sanacija curenja krova terase i fasade Novi Sad i Inđija"
                fallbackTitle="Sanacija curenja krova i fasade"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Glavni sadržaj (H2 sekcije iz FAQ grupe 1) */}
      <article className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
            <section className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kako pronaći curenje na krovu, terasi ili fasadi zgrade?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Najčešća zabluda kod prokišnjavanja jeste uverenje da se problem nalazi tačno iznad mokre fleke u stanu. Voda se u betonskim pločama, krovnim kosinama i termoizolaciji ponaša nepredvidivo: uđe kroz mikropukotinu oko dimnjaka, ventilacione cevi ili napukli spoj oluka, a zatim putuje duž armiranobetonske ploče ili drvenih rogova i pojavi se na plafonu tek nekoliko metara niže.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Naš tim pregled uvek počinje spolja, spuštanjem pomoću sertifikovane alpinističke užadi duž kritičnih zona do kojih auto-korpa i skela ne mogu da dopru. Proveravamo sve opšive krovnog lima, spojeve atike na ravnim krovovima, svetlarnike, terase iznad stanova, kao i horizontalne pukotine u fasadnom malteru gde vetar nabija kišu pod uglom.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Nakon lociranja ulazne tačke, po potrebi radimo i kontrolisano zalivanje pojedinih sekcija kako bismo sa stoprocentnom sigurnošću potvrdili putanju vode pre zatvaranja. Na taj način upravnik zgrade ili vlasnik kuće dobija jasnu dijagnozu i rešenje samog uzroka, bez nasumičnog premazivanja zidova iznutra.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kako sprečiti curenje vode i prokišnjavanje u stanu na duži rok?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Privremena rešenja poput jeftinih sprejeva i običnog sanitarnog silikona na suncu i mrazu pucaju već posle prve zime. Da bi stan ili poslovni prostor ostao potpuno suv godinama, svaka tačka prodora vlage mora biti mehanički očišćena, osušena, pripremljena odgovarajućim prajmerom i zatvorena profesionalnim, UV stabilnim hidroizolacionim sistemom.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                U praksi sprovodimo kompletan niz koraka: prvo detaljno čistimo i zaptivamo oluke i slivnike, zatim pričvršćujemo ili menjamo podignute table lima i polomljeni crep, a sve kritične spojeve na terasama i ravnim krovovima ojačavamo armirajućom mrežicom i višeslojnom elastičnom hidroizolacijom koja prati širenje i skupljanje materijala tokom leta i zime.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Preventivni pregled pre jesenjih kiša i zimskog otapanja snega sprečava podizanje parketa, otpadanje gipsanih plafona i širenje buđi. Za stambene zgrade u Novom Sadu i Inđiji preporučujemo godišnju kontrolu kritičnih spojeva kako bi manji zahvati zamenili skupe havarijske sanacije.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Šta uraditi kada curi oluk ili voda probija ispod krovnog lima na visokoj zgradi?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Kada se horizontalni oluk zapuši lišćem i muljem ili popusti spoj na lemljenom odnosno nitnovanom sastavu, voda se pri prvom jačem pljusku preliva preko ivice i natapa fasadu, a neretko podliva pod krovnu limariju direktno u zidove poslednjih spratova. Na višespratnicama to brzo dovodi do ljuštenja boje i smrzavanja vlage u fasadi.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Naši visinski radnici spuštaju se direktno do strehe i vertikalnih odvodnih cevi bez zauzimanja trotoara i parkirališta skelom. Prvo uklanjamo sav talog iz oluka i proveravamo prohodnost vertikalnih slivnika, zatim ispravljamo nagib oluka ako voda stoji u njemu, menjamo popustile nosače i zakivke, pa sve spojeve temeljno zaptivamo poliuretanskim masama ili novim limenim umetkom.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Ako voda probija ispod krovnog lima zbog jakog vetra ili dotrajalih šrafova sa gumicama, odvrćemo stare vijke, menjamo ih novim samoreznim šrafovima sa EPDM zaptivkom većeg prečnika i obnavljamo zidne opšive kako vetar više ne bi podizao lim.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kako sprečiti curenje oko spoljnih prozora i dilatacionih spojeva na zgradi?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Na visokim stambenim blokovima i novogradnji česta pojava je da krov bude potpuno suv, a da se vlaga ipak javlja oko gornje ivice prozora, iznad roletna kutija ili duž vertikalne linije zida u stanu. Uzrok su najčešće propali gitovani spojevi između betonskih panela, otvorene dilatacione spojnice između dve lamele zgrade ili loše izvedena spoljna okapnica prozora bez bočnih završetaka.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Kod sanacije dilatacija najpre brusilicom i čeličnim četkama uklanjamo ispucali stari malter ili dotrajalu ispunu, ubacujemo okruglu polietilensku traku za pravilnu dubinu fuge, nanosimo prajmer i zatim utiskujemo trajno elastičnu poliuretansku zaptivnu masu koja podnosi pomeranja objekta, sunce i jake mrazeve.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Oko spoljnih okvira prozora i okapnica na visini zaptivamo spoj štoka i fasade, proveravamo da li je nagib limene okapnice dovoljan da odvodi kišu od zida i postavljamo zaštitni sloj preko spoja kako bočni udari košave u Vojvodini više ne bi utiskivali vodu u stan.
              </p>
            </section>
          </div>

          {/* Desna kolona: CTA i srodne stranice */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Direktan poziv za curenje</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Curi vam krov, terasa ili fasada?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite tim za visinske radove i sanaciju curenja za brz izlazak na teren, pregled izvora vlage i tačnu ponudu bez skupe skele.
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
                Pošaljite opis problema
              </Link>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Povezane stranice usluga
              </h3>
              <div className="divide-y divide-slate-100 text-sm font-bold">
                <Link
                  to="/sanacija-curenja"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Sanacija curenja – pregled usluge</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/prokisnjavanje-krova-i-plafona"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Vodič: Prokišnjavanje krova i plafona</span>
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
                <span>Lokalna ekipa bez čekanja</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Gde izlazimo na teren
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Naš tim za otkrivanje i sanaciju curenja redovno interveniše u Novom Sadu, Inđiji i svim okolnim mestima: Sremski Karlovci, Stara Pazova, Ruma, Beška, Čortanovci, Petrovaradin, Futog i Veternik, kako za pojedinačne stanove i kuće, tako i za cele stambene zajednice.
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
                Odeljenje za visinske radove i curenje
              </div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Pozovite odmah za izlazak na teren
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Recite nam gde se javlja vlaga i u kom ste mestu — dogovorićemo brz pregled krova, oluka, terase ili fasade.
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

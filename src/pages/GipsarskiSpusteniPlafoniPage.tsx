import { Link } from 'react-router-dom';
import { Phone, ArrowRight, MapPin, ShieldCheck, BookOpen } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import interiorGypsumImg from '../assets/images/service_interior_gypsum_1796341435088.jpg';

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
    desc: 'Otkrivanje izvora vlage spolja, popravka oluka i zaptivanje prozora i dilatacija.',
  },
  {
    to: '/visinski-radovi-stambene-zajednice',
    tag: 'Alpinistički radovi',
    title: 'Visinski alpinistički radovi i održavanje zgrada – Novi Sad i Inđija',
    desc: 'Radovi na nepristupačnim mestima bez skele, obijanje nestabilne fasade i saradnja sa upravnicima.',
  },
  {
    to: '/gletovanje-krecenje-stanova',
    tag: 'Gletovanje i moleraj',
    title: 'Mašinsko gletovanje i krečenje stanova i lokala – Novi Sad i Inđija',
    desc: 'Kvalitetna priprema zidova gletovanjem i uredno krečenje stambenih i poslovnih prostora.',
  },
];

export function GipsarskiSpusteniPlafoniPage() {
  return (
    <>
      <SeoHead
        title="Gipsarski radovi, pregradni zidovi i spušteni plafoni – Novi Sad i Inđija | Kety-Anđo"
        description="Krpljenje rupa na gipsu, sanacija gipsanog plafona posle vlage, čvrsti pregradni zidovi sa zvučnom izolacijom i spušteni plafoni sa LED rasvetom u Novom Sadu i Inđiji. 064 959 5795."
        path="/gipsarski-radovi-spusteni-plafoni"
      />

      {/* Hero / Uvodni deo */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-slate-600 tracking-wide">
                  Suva gradnja <span aria-hidden="true">·</span> Novi Sad, Inđija i okolina
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Gipsarski radovi, pregradni zidovi i spušteni plafoni – Novi Sad i Inđija
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Bilo da pregrađujete stan za dodatnu sobu, sređujete potkrovlje u kući, postavljate spušteni plafon sa skrivenom LED rasvetom ili morate hitno da sanirate rupu i nabubreni gips posle curenja vode, kvalitet suve gradnje zavisi od pravilne podkonstrukcije i stručnog bandažiranja spojeva.
                </p>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-3">
                  U nastavku detaljno objašnjavamo kako naš unutrašnji tim u Novom Sadu, Inđiji i okolini rešava oštećenja na gips-kartonu, gradi zvučno izolovane pregrade i izrađuje plafone bez naknadnog pucanja na spojevima.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Telefon za gipsarske radove i suvu gradnju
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
                alt="gipsarski radovi pregradni zidovi i spušteni plafoni Novi Sad i Inđija"
                fallbackTitle="Gipsarski radovi i spušteni plafoni"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Glavni sadržaj (H2 sekcije iz FAQ grupe 3) */}
      <article className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
            <section className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kako se radi popravka gipsanog zida kada nastane rupa ili pukotina?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Rupe u gipsanom zidu nastale od kvaka, pomeranja nameštaja ili probijanja novih instalacija za struju i klimu nikako ne treba puniti samo debelim slojem gipsa ili pur-penom, jer takva zakrpa nema oslonac i vrlo brzo ispada ili puca po ivici.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Naš postupak započinje pravilnim opsecanjem oštećenog dela u čist pravougaonik do zdravog dela ploče. Kroz otvor ubacujemo metalni CD/UD profil ili suvu drvenu letvu i učvršćujemo je vijcima za postojeći gips-karton sa unutrašnje strane, stvarajući čvrst most za novu ploču.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Zatim sečemo i šrafimo novi komad gips-kartonske ploče iste debljine, obaramo ivice, bandažiramo sve spojeve trakom od staklenih vlakana ili papirnom trakom utisnutom u masu za fugovanje, pa nanosimo dva sloja glet mase sa finim brušenjem i krečenjem. Po završetku, zid je potpuno ravan i mesto popravke se pod svetlom uopšte ne primećuje.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Šta uraditi kada se gipsani zid ili plafon ošteti od curenja vode?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Kada voda iz krova, terase ili komšijskog kupatila nakvasi gips-karton, papirni omotač omekša, jezgro ploče nabubri, a u vlažnoj šupljini iza zida ili iznad spuštenog plafona počinje da se razvija buđ. Najveća greška je odmah prekrečiti fleku dok uzrok još traje ili ostaviti natopljenu mineralnu vunu unutra.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Kao tim koji spaja spoljašnje i unutrašnje radove, prvo osiguravamo da je curenje u potpunosti zaustavljeno (na krovu, oluku, terasi ili instalacijama). Potom sečemo i uklanjamo sav nabubreli, razmekšali gipsani deo i vadimo eventualno mokru izolaciju kako bi se konstrukcija potpuno osušila i provetrila.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Po potrebi metalne profile tretiramo antikorozivno, postavljamo novu suvu izolaciju i ugrađujemo novu (u kupatilima i vlažnim zonama obavezno vlagootpornu zelenu) gips-ploču. Nakon bandažiranja, gletovanja i bojenja, plafon ili zid ponovo dobija punu čvrstinu bez mirisa vlage.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Koliko je čvrst novi gipsani zid i da li dobro izoluje buku?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Vlasnici stanova u Novom Sadu i Inđiji često se pitaju da li će pregradni gipsani zid zvoniti pod rukom ili propuštati zvuk razgovora i televizora između dve sobe. Sve zavisi od toga kako se izvede metalna potkonstrukcija i ispuna: tanak zid sa jednom pločom bez izolacije ne pruža mir, dok je pravilno projektovan sistem izuzetno tih i stabilan.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Naše pregradne zidove postavljamo na čeličnim CW i UW profilima sa dihtung trakom po celom obodu poda, zidova i plafona kako se vibracije ne bi prenosile kroz konstrukciju. Šupljinu zida u potpunosti ispunjavamo kamenom ili staklenom mineralnom vunom velike gustine koja apsorbuje buku i dodatno čuva toplotu prostorije.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Za još veću nosivost i vrhunsku zvučnu izolaciju ugrađujemo dvostruke gips-kartonske ploče sa obe strane ili ojačanja na mestima gde planirate teške televizore, police ili kuhinjske viseće elemente. Takav zid ima odličnu zvučnu zaštitu i nosi veliko opterećenje bez ikakvih problema.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Da li radite spuštene plafone, oblaganje potkrovlja i skrivenu rasvetu?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Da. Radimo kako klasične ravne spuštene plafone kojima se sakrivaju krive tavanice, grede i cevi ventilacije, tako i moderne kaskadne plafone sa kanalima za skrivenu LED rasvetu, zavesne niše i ugradne spot svetiljke u dnevnim sobama, kancelarijama i lokalima.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Svaku konstrukciju spuštenog plafona nivelišemo laserskim nivelirima, vešamo na direktne ili nonius nosače na propisanim razmacima i pratimo krute standarde postavljanja ploča u „smaknutom“ spoju kako ne bi dolazilo do pojave pukotina duž tavanice usled rada zgrade.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Pored plafona, kompletno oblažemo kosine i zabate u potkrovljima širom Novog Sada, Petrovaradina, Sremske Kamenice, Inđije i okolnih mesta — uz pravilno slaganje termoizolacije između i ispod rogova, lepljenje parne brane sa zaptivenim spojevima i pripremu svih površina za završno gletovanje i krečenje.
              </p>
            </section>
          </div>

          {/* Desna kolona: CTA i srodne stranice */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-700">
                <ShieldCheck className="w-5 h-5 shrink-0 text-slate-900" aria-hidden="true" />
                <span>Tim za gips i suvu gradnju</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Planirate pregradu, plafon ili sanaciju?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite direktno naš tim za gipsarske radove za besplatno merenje na licu mesta, savet oko izolacije i jasan dogovor oko cene i roka.
              </p>
              <a
                href="tel:+381649595795"
                className="w-full min-h-[54px] px-5 py-3 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">064 959 5795</span>
              </a>
              <Link
                to="/kontakt"
                className="w-full min-h-[48px] px-5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 font-bold text-sm inline-flex items-center justify-center"
              >
                Pošaljite upit za gips
              </Link>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Povezane stranice usluga
              </h3>
              <div className="divide-y divide-slate-100 text-sm font-bold">
                <Link
                  to="/gipsarski-radovi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Gipsarski radovi – pregled usluge</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/popunjavanje-rupa-u-zidu"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Vodič: Popunjavanje rupa u zidu</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/sanacija-pukotina-u-zidu"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Vodič: Sanacija pukotina u zidu</span>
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
                <span>Dolazak na merenje i procenu</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Gde izlazimo na teren
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Sve gipsarske radove, krpljenja, oblaganje potkrovlja i spuštene plafone izvodimo u Novom Sadu, Inđiji i okolnim mestima: Sremski Karlovci, Stara Pazova, Ruma, Beška, Čortanovci, Petrovaradin, Futog i Veternik.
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
            <div className="lg:col-span-5 bg-slate-100 border border-slate-300 rounded-xl p-6 sm:p-8 space-y-4">
              <div className="text-sm font-bold text-slate-700">
                Odeljenje za gips i moleraj
              </div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Pozovite majstore za gips
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Javite nam dimenzije ili problem koji imate na zidovima i plafonima — dolazimo u dogovorenom terminu.
              </p>
              <a
                href="tel:+381649595795"
                className="w-full min-h-[56px] px-6 py-3.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors font-bold text-lg inline-flex items-center justify-center gap-2.5"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Pozovite 064 959 5795</span>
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
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-slate-900 transition-colors"
              >
                <div>
                  <div className="text-xs font-bold text-slate-600 tracking-wide">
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
                  <ArrowRight className="w-4 h-4 text-slate-700" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

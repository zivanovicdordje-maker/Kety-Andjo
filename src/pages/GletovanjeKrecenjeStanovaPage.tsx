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
    desc: 'Radovi na nepristupačnim mestima bez skele, sanacija fasada i podrška za upravnike zgrada.',
  },
  {
    to: '/gipsarski-radovi-spusteni-plafoni',
    tag: 'Gipsarski radovi',
    title: 'Gipsarski radovi, pregradni zidovi i spušteni plafoni – Novi Sad i Inđija',
    desc: 'Popravka gipsa posle curenja, čvrste pregrade sa zvučnom izolacijom i spušteni plafoni.',
  },
];

export function GletovanjeKrecenjeStanovaPage() {
  return (
    <>
      <SeoHead
        title="Mašinsko gletovanje i krečenje stanova i lokala – Novi Sad i Inđija | Kety-Anđo"
        description="Stručno gletovanje zidova, bandažiranje pukotina i uredno krečenje stanova, kuća i lokala u Novom Sadu, Inđiji i okolnim mestima. Pozovite 064 959 5795."
        path="/gletovanje-krecenje-stanova"
      />

      {/* Hero / Uvodni deo */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-slate-600 tracking-wide">
                  Moleraj i priprema zidova <span aria-hidden="true">·</span> Novi Sad, Inđija i okolina
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Mašinsko gletovanje i krečenje stanova i lokala – Novi Sad i Inđija
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Savršeno okrečen zid na dnevnom svetlu i pod večernjom rasvetom ne zavisi samo od vrste boje, već pre svega od temeljne pripreme podloge, pravilnog gletovanja i pažljive zaštite prostora. Vlasnicima stanova, kuća i poslovnih lokala u Novom Sadu, Inđiji i okolini obezbeđujemo čist moleraj bez dugotrajnog haosa i kašnjenja.
                </p>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-3">
                  Pročitajte zašto je gletovanje presudno pre farbanja, kako teče organizacija rada u nameštenom ili praznom stanu i u kojim sve mestima naš tim izlazi na teren.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Telefon za gletovanje i krečenje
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
                alt="mašinsko gletovanje i krečenje stanova i lokala Novi Sad i Inđija"
                fallbackTitle="Mašinsko gletovanje i krečenje"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Glavni sadržaj (H2 sekcije iz FAQ grupe 4) */}
      <article className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
            <section className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Zašto je kvalitetno gletovanje ključno pre krečenja zidova?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Čak i najskuplja periva boja ne može da sakrije talase maltera, sitne rupice od starih eksera, prelaze od prethodnih valjaka ili spojeve gipsanih ploča. Naprotiv — bočno dnevno svetlo pored prozora i usmerena LED rasveta uveče dodatno naglašavaju svaku nepravilnost na zidu koja nije izravnata pre bojenja.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Naš proces pripreme počinje uklanjanjem delova stare boje koji se ljušte, premazivanjem podloge akrilnim prajmerom i armiranjem pukotina bandaž trakom kako se linije ne bi vraćale. Zatim mašinski ili ručno nanosimo glet masu u dve do tri ruke u zavisnosti od stanja zida i potrebnog nivoa ravnosti (Q2, Q3 ili Q4 završna obrada).
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Posle potpunog sušenja radimo pažljivo brušenje pod kontrolnim reflektorima kako bismo uhvatili i najsitnije tragove gleterice, a zatim zid otprašujemo i podlogujemo pre prve ruke boje. Rezultat je ujednačena, svilenkasto glatka površina koja se kasnije znatno lakše održava i obnavlja.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kako izgleda krečenje stana, kuće ili poslovnog prostora sa vašim timom?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Najveći strah stanara i vlasnika lokala prilikom osvežavanja prostora jeste nered — kapljice boje na parketu, prašina u ormarima i probijeni rokovi. Zato kod nas samom radu uvek prethodi temeljna zaštita: pokrivamo podove čvrstim najlonom i kartonom, lepeći rubove krep trakama, obmotavamo nameštaj i skidamo ili štitimo utičnice, prekidače i radijatore.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Nakon sanacije pukotina, rupa od tiplova i eventualnih fleka od nikotina ili ranije vlage blokirajućim prajmerom, nanosimo poludisperzione, disperzione ili perive akrilne boje u željenoj nijansi. Za poslovne prostore i lokale u Novom Sadu i Inđiji možemo da organizujemo radove i van radnog vremena ili tokom vikenda kako vaš posao ne bi stajao.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Po završetku poslednje ruke skidamo zaštitne folije dok su linije traka oštre, vraćamo maske utičnica i prekidača i čistimo radnu zonu za sobom, tako da stan ili lokal odmah bude spreman za život i rad.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-slate-200">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                U kojim mestima oko Novog Sada i Inđije dolazite na teren?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Ekipa za gletovanje, krečenje i gipsarske radove svakodnevno pokriva ceo Novi Sad sa prigradskim naseljima — uključujući Petrovaradin, Sremsku Kamenicu, Sremske Karlovce, Veternik, Futog, Kać i Temerin — kao i sremski pojas oko Inđije, Beške, Čortanovaca, Maradika, Stare Pazove, Nove Pazove, Rume i Iriga.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Bilo da vam je potrebno kompletno gletovanje i krečenje tek kupljenog stana u novogradnji, adaptacija starije kuće u Sremu ili brzo vikend osvežavanje kancelarije i prodavnice, dolazimo na besplatno merenje kvadrature, savetujemo oko izbora materijala i dajemo tačnu cenu pre početka radova.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Pored stanova i kuća, preuzimamo i krečenje zajedničkih hodnika i stepeništa za stambene zajednice uz izdržljive perive boje otporne na habanje i uredan račun za pravdanje troškova upravniku zgrade.
              </p>
            </section>
          </div>

          {/* Desna kolona: CTA i srodne stranice */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-700">
                <ShieldCheck className="w-5 h-5 shrink-0 text-slate-900" aria-hidden="true" />
                <span>Tim za gletovanje i moleraj</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Želite uredno krečenje u tačnom roku?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite direktno naš molerski tim za procenu kvadrature, savet oko gletovanja i brzu ponudu bez skrivenih troškova.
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
                Pošaljite upit za moleraj
              </Link>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Povezane stranice usluga
              </h3>
              <div className="divide-y divide-slate-100 text-sm font-bold">
                <Link
                  to="/moleraj"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Moleraj – pregled usluge</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/uklanjanje-budji-sa-zidova"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Vodič: Uklanjanje buđi sa zidova</span>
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
                <span>Dolazak bez naplate procene</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Gde izlazimo na teren
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Mašinsko gletovanje i krečenje stanova, kuća i lokala izvodimo u Novom Sadu, Inđiji i svim okolnim mestima: Sremski Karlovci, Stara Pazova, Ruma, Beška, Čortanovci, Petrovaradin, Futog i Veternik.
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
                Zakažite gletovanje i krečenje
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite za besplatno merenje kvadrature, preporuku boja i brz dogovor oko termina radova.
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

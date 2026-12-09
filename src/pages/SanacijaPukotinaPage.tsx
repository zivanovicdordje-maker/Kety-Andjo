import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import interiorGypsumImg from '../assets/images/service_interior_gypsum_1796341435088.jpg';

const PUKOTINE_FAQS: ServiceFaqItem[] = [
  {
    question: 'Kako prepoznati opasne pukotine na zidu koje zahtevaju posebnu pažnju?',
    answer:
      'Površinske pukotine u gletu ili malteru su tanke poput dlake (ispod 1 mm) i ne prolaze kroz zid. Opasne pukotine su široke preko 3–5 mm, šire se dijagonalno iz uglova prozora i vrata, prolaze kroz obe strane zida ili se progresivno šire iz meseca u mesec. Takve pukotine ukazuju na sleganje temelja ili konstrukciono naprezanje i ne smeju se samo prefarbati.',
  },
  {
    question: 'Da li je traka za pukotine na zidu (bandaž traka) obavezna kod sanacije?',
    answer:
      'Da. Ako se pukotina samo napuni glet masom bez bandaž trake, ona će se ponovo otvoriti već prve zime kada zid radi zbog grejanja. Pravilno utopljena fiberglas mrežica ili papirna bandaž traka preuzima zatezanje i sprečava vraćanje linije.',
  },
  {
    question: 'Koja masa za popunjavanje pukotina u zidu je najbolja — akrilna ili gipsana ispuna?',
    answer:
      'Za radne spojeve između gipsanih zidova i plafona koristi se elastična akrilna masa za pukotine ili Beorol ispuna za pukotine u zidu na bazi akrila koja prati mikro-pomeranja. Za čvrste pukotine u malteru i cigli koriste se gipsani ili polimerni materijali za ispunu u kombinaciji sa mrežicom.',
  },
  {
    question: 'Koliko košta sanacija pukotina u zidu sa gletovanjem i krečenjem u Novom Sadu i Inđiji?',
    answer:
      'Cena zavisi od dužine i dubine pukotina i toga da li se radi lokalno popravljanje ili kompletno gletovanje i krečenje celog zida kako se prelaz ne bi poznavao. Pozovite 064 959 5795 za brz dogovor i procenu.',
  },
];

export function SanacijaPukotinaPage() {
  return (
    <>
      <SeoHead
        title="Sanacija pukotina u zidu – Sleganje, bandaž traka i ispuna | Kety-Anđo"
        description="Sanacija pukotina u zidu u Novom Sadu i Inđiji: kako prepoznati opasne pukotine, sleganje objekta, bandaž traka za pukotine i masa za popunjavanje. Pozovite 064 959 5795."
        path="/sanacija-pukotina-u-zidu"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-slate-600 tracking-wide">
                  Gipsarski radovi i moleraj <span aria-hidden="true">·</span> Novi Sad i Inđija
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Sanacija pukotina u zidu – od dijagnostike sleganja do glatke površine
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Pukotine na zidovima i plafonima su čest problem i u novogradnji i u starijim zgradama u Novom Sadu, Petrovaradinu, Veterniku, Inđiji i Staroj Pazovi. Ako se pukotina samo prekreči, ona se gotovo uvek vraća za nekoliko meseci. Tim Kety-Anđo radi stručnu sanaciju pukotina u zidu uz pravilno širenje spoja, bandažiranje i završno gletovanje.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Pozovite majstore za zidove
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
                alt="sanacija pukotina u zidu i gletovanje Novi Sad i Inđija"
                fallbackTitle="Sanacija pukotina u zidu"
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
              Kako prepoznati opasne pukotine na zidu i razlikovati ih od površinskih?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Pre nego što započne bilo kakva <strong>sanacija pukotina u zidu</strong>, najvažnije je znati šta je izazvalo pucanje. Najčešće srećemo takozvane „paukove“ i tanke linije u samom gletu ili farbi, koje nastaju zbog prebrzog sušenja materijala, loše podloge ili temperaturnih promena zimi. One nisu konstrukciono rizične i rešavaju se lokalnim brušenjem, mrežicom i gletovanjem.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Sa druge strane, važno je znati <strong>kako prepoznati opasne pukotine na zidu</strong>: one su najčešće šire od 3 do 5 milimetara, imaju stepenasti oblik duž fugi cigle ili bloka, pružaju se dijagonalno od uglova prozorskih otvora i vrata, ili se vide sa obe strane istog zida. Ako se uz to javlja krivljenje štoka vrata koja počinju da zapinju pri zatvaranju, uzrok je u konstrukciji ili tlu i neophodno je praćenje pre zatvaranja.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 pt-4 border-t border-slate-200">
              Kako sanirati pukotine u zidu zbog sleganja objekta?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Kod novih zgrada u Novom Sadu i okolini, kao i kod kuća na lesnom tlu u Sremu oko Inđije, prve dve godine dolazi do prirodnog smirivanja tla. Da biste znali <strong>kako sanirati pukotine u zidu zbog sleganja objekta</strong>, prvo je potrebno proveriti da li je pukotina „živa“ ili se sleganje smirilo. Ako se zgrada još uvek blago pomera, tvrdi cementni ili obični gipsani malter će ponovo pući na istom mestu.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Zato se pukotina od sleganja otvara u obliku slova „V“ špaklom ili brusilicom, temeljno se usisava od prašine i premazuje dubinskim prajmerom (podlogom). Kod većih dinamičkih spojeva (npr. spoj betonskog stuba i pregradnog zida od siporeksa ili cigle), ostavlja se fleksibilna dilataciona fuga ili se zid armira celom širinom rizične zone staklenom mrežicom utopljenom u fleksibilni lepak, nakon čega sledi bandažiranje i gletovanje.
            </p>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 pt-2">
              Pravilno postavljanje trake za pukotine na zidu (bandaž traka) i izbor ispune
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Mnogi majstori preskaču osnovno pravilo suve gradnje: <strong>traka za pukotine na zidu</strong> (bilo samolepljiva mrežica ili papirna <strong>bandaž traka</strong>) ne lepi se na suv, prašnjav zid i ne prekriva samo jednim tankim slojem. Pravilna procedura podrazumeva otvaranje pukotine, čišćenje, impregnaciju podlogom, nanošenje prvog sloja mase za spojeve, utiskivanje bandaž trake špaklom bez vazdušnih mehurića, a zatim postepeno širenje u dva do tri sloja gleta kako zid ne bi imao ispupčenje.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Za ugaone spojeve i pukotine koje blago rade koristimo kvalitetnu elastičnu <strong>masu za popunjavanje pukotina u zidu</strong> kao što je akrilni kit ili <strong>Beorol ispuna za pukotine u zidu</strong>, jer ostaje elastična posle sušenja i može se direktno prekrečiti bez žutila. Za ravne površine od gips-kartona koristimo profesionalne gipsane ispune za spojeve (Uniflott / Fugenfuller tipa) koje daju izuzetnu čvrstinu. Kada se sve osuši i obradi pod reflektorom, naši timovi za{' '}
              <Link to="/gipsarski-radovi" className="font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700">
                gipsarske radove
              </Link>{' '}
              i{' '}
              <Link to="/moleraj" className="font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700">
                moleraj
              </Link>{' '}
              vraćaju zid u besprekorno stanje, a ukoliko su osim pukotina prisutna i veća oštećenja maltera ili ploča, pogledajte i naš vodič za{' '}
              <Link to="/popunjavanje-rupa-u-zidu" className="font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700">
                popunjavanje rupa u zidu
              </Link>.
            </p>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Trajna sanacija bez vraćanja linije</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Imate pukotine po zidovima ili plafonu?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite nas za pregled i profesionalno bandažiranje, gletovanje i krečenje u Novom Sadu, Inđiji i okolini.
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
                  to="/popunjavanje-rupa-u-zidu"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Popunjavanje rupa u zidu</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/gipsarski-radovi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Gipsarski radovi i pregrade</span>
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
        heading="Česta pitanja za sanaciju pukotina u zidu"
        items={PUKOTINE_FAQS}
        phoneDisplay="064 959 5795"
        phoneHref="tel:+381649595795"
        ctaText="Pozovite za sanaciju pukotina"
        accent="slate"
      />
    </>
  );
}

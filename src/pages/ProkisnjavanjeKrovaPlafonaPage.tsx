import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import heroRopeAccessImg from '../assets/images/hero_rope_access_1796341434091.jpg';

const PROKISNJAVANJE_FAQS: ServiceFaqItem[] = [
  {
    question: 'Kako najbrže pronaći uzrok fleke kada se pojavi prokišnjavanje plafona?',
    answer:
      'Fleka na plafonu gotovo nikada nije tačno ispod mesta gde voda ulazi. Voda se sliva niz krovne rogove, parnu branu ili betonsku ploču. Zbog toga prvo pregledamo spoljne tačke iznad ugrožene prostorije: spojeve dimnjaka, krovne prozore, snegobrane, prelaze crepa ili lima i oluke.',
  },
  {
    question: 'Da li je sprej protiv prokišnjavanja dovoljan za trajnu zaštitu krova?',
    answer:
      'Sprej protiv prokišnjavanja ili obično sredstvo protiv prokišnjavanja može poslužiti samo kao kratka prva pomoć na suvom mestu do dolaska majstora. Sunce, mraz i pomeranje lima brzo kidaju tanak sloj spreja, pa je za dugotrajno rešenje neophodan elastični hidroizolacioni premaz za krov sa armaturnom mrežicom ili zamena oštećenog lima.',
  },
  {
    question: 'Zašto crep propušta vodu čak i kada nijedan crep nije polomljen?',
    answer:
      'Čak i ceo crep može propuštati vodu ako se pomerila ili pocepala potkrovna folija, ako jak vetar nabija kišu i sneg pod blagi nagib krova, ako je zapušen žleb između crepova lišćem ili je popustio malter odnosno traka na slemenu krova.',
  },
  {
    question: 'Koliko košta zakrpiti limeni krov u Novom Sadu, Inđiji i okolini?',
    answer:
      'Cena zavisi od broja šrafova kojima su popustile gumice, stanja preklopa limenih tabli i dužine opšiva. Nakon izlaska na teren dobijate tačnu procenu i garanciju na izvedeno zaptivanje.',
  },
];

export function ProkisnjavanjeKrovaPlafonaPage() {
  return (
    <>
      <SeoHead
        title="Prokišnjavanje krova i plafona – Kako rešiti i zaštititi krov | Kety-Anđo"
        description="Kako rešiti prokišnjavanje krova i plafona u Novom Sadu i Inđiji: zašto crep propušta vodu, kako zakrpiti limeni krov i trajni hidroizolacioni premaz za krov. Pozovite 065 355 8890."
        path="/prokisnjavanje-krova-i-plafona"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Otkrivanje uzroka i hidroizolacija <span aria-hidden="true">·</span> Novi Sad i Inđija
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Prokišnjavanje krova i plafona – kako naći uzrok i trajno rešiti curenje
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Kada se na plafonu ili u uglu zida pojavi žuta mrlja, svaka sledeća kiša povećava štetu na gipsu, instalacijama i parketu. Tim Kety-Anđo u Novom Sadu, Inđiji, Beški, Staroj Pazovi i okolnim mestima pronalazi tačan ulaz vode na visini i trajno rešava prokišnjavanje bez postavljanja skupe skele.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Hitna detekcija i sanacija curenja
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
                alt="sanacija prokišnjavanja krova i plafona Novi Sad i Inđija"
                fallbackTitle="Prokišnjavanje krova i plafona"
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
              Prokišnjavanje plafona i kako rešiti prokišnjavanje krova na pravi način
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Mnogi vlasnici stanova pokušavaju da zaustave <strong>prokišnjavanje plafona</strong> iznutra — premazivanjem fleke masnom farbom, gletovanjem ili lepljenjem stiropora. Nažalost, to vodu samo zadržava unutar betonske ploče ili gipsanih profila, gde se ubrzo razvijaju vlaga i crna buđ. Jedini pouzdan odgovor na pitanje <strong>kako rešiti prokišnjavanje krova</strong> jeste precizno praćenje putanje vode sa spoljašnje strane. Naši alpinisti pregledaju krovne kosine, ravne terase, spojeve oko dimnjaka, krovne prozore, snegobrane i spojeve fasade sa krovom, jer se ulaz vode često nalazi tri do pet metara iznad mesta na kom se fleka pojavila u sobi.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 pt-4 border-t border-slate-200">
              Zašto crep propušta vodu i kako zakrpiti limeni krov koji curi?
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Kod kuća i zgrada sa kosim krovovima klijenti nas često pitaju <strong>zašto crep propušta vodu</strong> kada spolja deluje da su svi redovi celi. Najčešći krivci su mikro-pukotine od smrzavanja, pomereni komadi crepa posle košave u okolini Inđije i Novog Sada, istrošena slemena traka ispod grebena, kao i pocepana sekundarna krovna folija koja više ne odvodi kondenzat i naneti sneg ka oluku. Kada je nagib krova mali, snažan vetar doslovno podvlači kišu ispod preklopa crepa.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Sa druge strane, kada <strong>limeni krov prokišnjava</strong>, uzrok je u 80% slučajeva u dotrajalim gumenim podloškama na samoreznim šrafovima koje su ispucale od sunca, u rđanju oko spojeva ili u loše izvedenim preklopima limenih tabli oko dimnjaka i zida. Da bismo znali <strong>kako zakrpiti limeni krov</strong> trajno, prvo se čisti korozija i stari silikon koji se odlepio, zamenjuju se propali šrafovi većim šrafovima sa EPDM gumom, preklopi se armiraju fleksibilnom butil ili poliuretanskom trakom, a rizične zone se štite elastičnim premazom.
            </p>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 pt-2">
              Sprej protiv prokišnjavanja vs. trajni hidroizolacioni premaz za krov
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              U prodavnicama se često nude brza rešenja kao što su razno <strong>sredstvo protiv prokišnjavanja</strong> u tubi ili <strong>sprej protiv prokišnjavanja</strong> na bazi tečne gume. Iako sprej može privremeno da zatvori sitnu rupicu na čistom metalu u letnjim uslovima, on nema mehaničku čvrstoću da izdrži zimsko širenje lima, stajanje vode ili pomeranje betona na terasi. Već posle jedne zime takav tanak sloj puca i kruni se, a voda nastavlja da ulazi.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Prava <strong>zaštita krova od prokišnjavanja</strong> podrazumeva profesionalni sistem: mehaničko čišćenje i pranje podloge, nanošenje prajmera za duboko vezivanje, ugradnju poliesterske mrežice preko spojeva i pukotina, i nanošenje u dva unakrsna sloja kroz kvalitetan <strong>hidroizolacioni premaz za krov</strong> na bazi poliuretana ili elastomera. Tako nastaje bešavna, elastična membrana koja diše, ne puca na mrazu i štiti objekat godinama. Kada zaustavimo spoljašnju vodu, naš tim može odmah sanirati i posledice unutra — oštećeni gips, plafon i tragove vlage.
            </p>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Brza reakcija sprečava veću štetu</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Imate fleku na plafonu ili krov curi?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite nas da utvrdimo tačan izvor vode u Novom Sadu, Inđiji i okolini pre sledeće kiše.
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
                  to="/sanacija-krova-na-zgradi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Sanacija krova na zgradi</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/popravka-oluka-na-visini"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Popravka oluka na visini</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/uklanjanje-budji-sa-zidova"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Uklanjanje buđi nastale od vlage</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/gipsarski-radovi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Zamena mokrih gipsanih ploča</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <ServiceFaqSection
        heading="Česta pitanja za prokišnjavanje krova i plafona"
        items={PROKISNJAVANJE_FAQS}
        phoneDisplay="065 355 8890"
        phoneHref="tel:+381653558890"
        ctaText="Pozovite za hitan izlazak"
        accent="amber"
      />
    </>
  );
}

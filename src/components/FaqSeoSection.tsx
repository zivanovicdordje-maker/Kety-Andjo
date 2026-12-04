import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

type FaqCategory = 'all' | 'visinski' | 'gips';

interface FaqItem {
  id: string;
  category: 'visinski' | 'gips';
  question: string;
  answer: string;
  phoneDisplay: string;
  phoneHref: string;
  ctaLabel: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'kako-pronaci-curenje',
    category: 'visinski',
    question: '01. Kako pronaći curenje na krovu, terasi ili fasadi zgrade?',
    answer:
      'Voda često ulazi na jednom mestu, a fleka na zidu ili plafonu se pojavljuje metrima niže. Najčešća mesta curenja su spojevi limarije i krova, opšivi oko dimnjaka, svetlarnici, zapušeni ili napukli oluci i pukotine u fasadi. Naši alpinisti sa užadi pregledaju sve tačke do kojih korpa i dizalica ne mogu da priđu i brzo otkrivaju tačan izvor curenja.',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite za otkrivanje curenja',
  },
  {
    id: 'kako-spreciti-curenje',
    category: 'visinski',
    question: '02. Kako sprečiti curenje vode i prokišnjavanje u stanu na duži rok?',
    answer:
      'Da bi se trajno sprečilo curenje i vlaga, potrebno je očistiti i zadihtovati oluke, pričvrstiti ili zameniti oštećen lim i crep, zatvoriti fasadne pukotine elastičnim masama i naneti kvalitetnu hidroizolaciju na spojeve. Redovna kontrola pre jakih kiša i snega sprečava skupe štete u stanovima i na objektima svih veličina.',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite za sprečavanje curenja',
  },
  {
    id: 'curenje-oluka-i-lima',
    category: 'visinski',
    question: '03. Šta uraditi kada curi oluk ili voda probija ispod krovnog lima na visokoj zgradi?',
    answer:
      'Kada oluk preliva ili curi na spoju, voda kvasi fasadu i ulazi u zidove stanova. Pomoću alpinističke opreme dolazimo direktno do horizontalnih i vertikalnih oluka, čistimo začepljenja, zamenjujemo dotrajale spojeve, silikoniramo i saniramo limariju bez postavljanja skele.',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite za popravku oluka i lima',
  },
  {
    id: 'pristup-bez-korpe-dizalice',
    category: 'visinski',
    question: '04. Kako radite popravke tamo gde auto-korpa i dizalica ne mogu da priđu?',
    answer:
      'Mnoge zgrade u Novom Sadu, Petrovaradinu, Inđiji i Staroj Pazovi imaju uska dvorišta, svetlarnike, krovne kosine ili kablove zbog kojih korpa i dizalica nemaju prilaz. Naš tim koristi atestirane alpinističke kanape i modernu opremu za siguran pristup svakom delu krova i fasade.',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite alpinistički tim',
  },
  {
    id: 'otpadanje-fasade-pukotine',
    category: 'visinski',
    question: '05. Šta kada puca fasada ili otpada malter sa višespratnice?',
    answer:
      'Oštećena fasada predstavlja opasnost za prolaznike i omogućava prodor kiše u zid. Naši visinski radnici bezbedno uklanjaju nestabilne delove maltera, armiraju podlogu, zatvaraju pukotine i saniraju fasadu tako da zgrada bude sigurna i zaštićena od vlage.',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite za sanaciju fasade',
  },
  {
    id: 'stambene-zajednice-upravnici',
    category: 'visinski',
    question: '06. Kako sarađujete sa stambenim zajednicama i upravnicima zgrada?',
    answer:
      'Sa stambenim zajednicama u Novom Sadu, Inđiji i okolini sarađujemo brzo i pouzdano — od hitnih intervencija zbog curenja krova i oštećenog lima posle nevremena, do planskog održavanja oluka, svetlarnika, fasada i zaštite od ptica.',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Kontakt za stambene zajednice',
  },
  {
    id: 'vlaga-prozori-dilatacije',
    category: 'visinski',
    question: '07. Kako sprečiti curenje oko spoljnih prozora i dilatacionih spojeva na zgradi?',
    answer:
      'Kod višespratnica voda često prolazi kroz propale fuge i dilatacione spojnice između delova zgrade ili oko okapnica prozora. Spoljne spojeve čistimo i zaptivamo profesionalnim trajno elastičnim masama otpornim na sunce, kišu i mraz.',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite za zaptivanje spojeva',
  },
  {
    id: 'sigurnost-i-veci-projekti',
    category: 'visinski',
    question: '08. Da li poštujete bezbednosne standarde i da li prihvatate veće projekte?',
    answer:
      'Da. Svaki rad na visini izvodi se po strogim sigurnosnim protokolima uz dvostruku užad, atestirane pojaseve i višegodišnje iskustvo na terenu. Prihvatamo i manje intervencije i velike projekte na stambenim blokovima, poslovnim zgradama i halama svih veličina.',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Dogovorite veći projekat',
  },
  {
    id: 'popravka-gipsanog-zida',
    category: 'gips',
    question: '09. Kako se radi popravka gipsanog zida kada nastane rupa ili pukotina?',
    answer:
      'Popravka gipsanog zida započinje opsecanjem oštećenog dela ploče, postavljanjem čvrstog profila ili drvene podloge unutra, ugradnjom novog komada gips-kartonske ploče, bandažiranjem spojeva mrežicom, gletovanjem i krečenjem. Nakon završetka mesto popravke se uopšte ne primećuje.',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za popravku gipsanog zida',
  },
  {
    id: 'mokar-gipsani-zid-posle-curenja',
    category: 'gips',
    question: '10. Šta uraditi kada se gipsani zid ili plafon ošteti od curenja vode?',
    answer:
      'Prvo je važno pronaći i zaustaviti curenje spolja ili iz cevi (što naš tim takođe rešava). Kada se zid osuši, uklanjamo nabubreli i vlagom oštećeni gipsani deo, po potrebi menjamo izolaciju, postavljamo novu gips-ploču, gletujemo i krečimo.',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za sanaciju posle vlage',
  },
  {
    id: 'gipsani-zid-pregrada-izolacija',
    category: 'gips',
    question: '11. Koliko je čvrst novi gipsani zid i da li dobro izoluje buku?',
    answer:
      'Pravilno postavljen pregradni gipsani zid na metalnoj potkonstrukciji sa mineralnom vunom pruža odličnu zvučnu i toplotnu izolaciju, a dvostruke ploče omogućavaju i kačenje težih elemenata, televizora i kuhinjskih ormarića.',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za izradu gipsanog zida',
  },
  {
    id: 'spusteni-plafoni-potkrovlja',
    category: 'gips',
    question: '12. Da li radite spuštene plafone, oblaganje potkrovlja i skrivenu rasvetu?',
    answer:
      'Da. Izrađujemo ravne spuštene gipsane plafone, dekorativne kaskade za LED trake i spot rasvetu, kao i kompletno gipsarsko oblaganje kosina u potkrovljima sa parnom branom i termoizolacijom u stanovima i kućama.',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za spuštene plafone',
  },
  {
    id: 'gletovanje-zidova-priprema',
    category: 'gips',
    question: '13. Zašto je kvalitetno gletovanje ključno pre krečenja zidova?',
    answer:
      'Gletovanje izravnava sitne neravnine, prelaze i spojeve gipsanih ploča kako bi zid pod dnevnim i večernjim svetlom bio potpuno gladak. Radimo pažljivo bandažiranje spojeva, nanošenje glet mase u potrebnim slojevima i precizno brušenje pre farbanja.',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za gletovanje zidova',
  },
  {
    id: 'krecenje-stanova-poslovnih-prostora',
    category: 'gips',
    question: '14. Kako izgleda krečenje stana, kuće ili poslovnog prostora sa vašim timom?',
    answer:
      'Pre početka krečenja temeljno zaštićujemo podove, nameštaj i stolariju. Saniramo pukotine, nanosimo podlogu i kvalitetne perive ili klasične boje u željenim tonovima, a nakon završetka ostavljamo prostor uredan i čist u dogovorenom roku.',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za krečenje i moleraj',
  },
  {
    id: 'mesta-novi-sad-indjija-okolina',
    category: 'gips',
    question: '15. U kojim mestima oko Novog Sada i Inđije dolazite na teren?',
    answer:
      'Izlazimo na teren u Novi Sad, Petrovaradin, Sremsku Kamenicu, Sremske Karlovce, Veternik, Futog, Kać, Temerin, Inđiju, Bešku, Čortanovce, Maradik, Staru Pazovu, Novu Pazovu, Rumu, Irig i okolna mesta — kako za manje popravke, tako i za veće projekte.',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za dogovor izlaska',
  },
];

export function FaqSeoSection() {
  const [filter, setFilter] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleItems =
    filter === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="cesta-pitanja"
      aria-labelledby="faq-heading"
      className="py-14 sm:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-amber-700">
              Detaljni odgovori i saveti majstora
            </p>
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-2 [text-wrap:balance]"
            >
              Sve o otkrivanju curenja, visinskim radovima, gipsanim zidovima i krečenju
            </h2>
            <p className="text-base sm:text-lg text-slate-700 mt-3 leading-relaxed">
              Izaberite temu ili kliknite na pitanje ispod da pročitate odgovor i odmah pozovete nadležni broj.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filtriraj pitanja po vrsti radova"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setOpenId(FAQ_ITEMS[0].id);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sva pitanja (15)
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('visinski');
                setOpenId('kako-pronaci-curenje');
              }}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'visinski'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Curenje i visinski (8)
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('gips');
                setOpenId('popravka-gipsanog-zida');
              }}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'gips'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Gips i moleraj (7)
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 divide-y divide-slate-200">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            const isVisinski = item.category === 'visinski';

            return (
              <div key={item.id} className="py-1.5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-4 min-h-[56px] flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                >
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-amber-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div className={isOpen ? 'block pb-5 pr-2 sm:pr-12 space-y-4' : 'hidden'}>
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                    {item.answer}
                  </p>
                  <a
                    href={item.phoneHref}
                    className={`inline-flex items-center gap-2.5 min-h-[50px] px-5 py-3 rounded-lg text-white transition-colors text-base font-bold ${
                      isVisinski
                        ? 'bg-amber-600 hover:bg-amber-700'
                        : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.ctaLabel}:</span>
                    <span className="tabular-nums whitespace-nowrap">{item.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

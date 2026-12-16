import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Phone, ArrowRight } from 'lucide-react';

type FaqCategory = 'all' | 'visinski' | 'gips';

interface FaqItem {
  id: string;
  category: 'visinski' | 'gips';
  question: string;
  answer: string;
  guideTo: string;
  phoneDisplay: string;
  phoneHref: string;
  ctaLabel: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'kako-pronaci-curenje',
    category: 'visinski',
    question: '01. Kako pronaći i trajno zaustaviti curenje na krovu, terasi ili fasadi?',
    answer:
      'Voda često ulazi oko dimnjaka, oluka, prozora ili dilatacija, a fleka se pojavi metrima niže. Naši alpinisti sa užadi pregledaju sve kritične tačke bez skele, otkrivaju tačan izvor vlage i trajno ga zaptivaju.',
    guideTo: '/sanacija-curenja-krov-fasada',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite za curenje',
  },
  {
    id: 'curenje-oluka-i-lima',
    category: 'visinski',
    question: '02. Šta uraditi kada curi oluk ili voda probija ispod krovnog lima i oko prozora?',
    answer:
      'Alpinističkom tehnikom dolazimo direktno do horizontalnih i vertikalnih oluka, čistimo začepljenja, učvršćujemo krovni lim i zaptivamo spoljne spojeve oko prozora i fasadnih dilatacija trajno elastičnim masama.',
    guideTo: '/sanacija-curenja-krov-fasada',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite za oluke i spojeve',
  },
  {
    id: 'pristup-bez-korpe-dizalice',
    category: 'visinski',
    question: '03. Kako radite na mestima bez prilaza za korpu i kada otpada fasada na zgradi?',
    answer:
      'Koristimo atestiranu dvostruku užad za bezbedan pristup uskim dvorištima i svetlarnicima u Novom Sadu i Inđiji. Uklanjamo nestabilan malter, armiramo podlogu i saniramo fasadu bez troška postavljanja skele.',
    guideTo: '/visinski-radovi-stambene-zajednice',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Pozovite alpinistički tim',
  },
  {
    id: 'stambene-zajednice-upravnici',
    category: 'visinski',
    question: '04. Kako sarađujete sa stambenim zajednicama i poštujete li bezbednosne standarde?',
    answer:
      'Upravnicima zgrada obezbeđujemo brz pregled, fotografije oštećenja, predmer radova i račun. Radimo po strogim sigurnosnim protokolima na manjim intervencijama i velikim stambenim i poslovnim objektima.',
    guideTo: '/visinski-radovi-stambene-zajednice',
    phoneDisplay: '065 355 8890',
    phoneHref: 'tel:+381653558890',
    ctaLabel: 'Kontakt za upravnike',
  },
  {
    id: 'popravka-gipsanog-zida',
    category: 'gips',
    question: '05. Kako se saniraju rupe, pukotine i oštećen gipsani plafon posle vlage?',
    answer:
      'Nakon zaustavljanja curenja uklanjamo vlagom oštećeni gips, postavljamo čvrstu podkonstrukciju i novu gips-ploču, bandažiramo spojeve mrežicom, gletujemo i krečimo tako da se popravka ne primećuje.',
    guideTo: '/gipsarski-radovi-spusteni-plafoni',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za gips',
  },
  {
    id: 'gipsani-zid-spusteni-plafoni',
    category: 'gips',
    question: '06. Koliko je čvrst pregradni gipsani zid i radite li spuštene plafone sa rasvetom?',
    answer:
      'Metalni profili sa mineralnom vunom i dvostrukim pločama daju odličnu zvučnu izolaciju i čvrstinu za kačenje elemenata. Izrađujemo i ravne i kaskadne spuštene plafone za LED rasvetu i potkrovlja.',
    guideTo: '/gipsarski-radovi-spusteni-plafoni',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za plafone i pregrade',
  },
  {
    id: 'gletovanje-i-krecenje-bez-nereda',
    category: 'gips',
    question: '07. Zašto je gletovanje važno pre farbanja i kako izgleda krečenje bez nereda?',
    answer:
      'Mašinsko i ručno gletovanje uklanja sitne neravnine pre krečenja. Pre svakog rada zaštićujemo podove, nameštaj i stolariju, saniramo pukotine i nanosimo kvalitetne boje u dogovorenom roku.',
    guideTo: '/gletovanje-krecenje-stanova',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Pozovite za gletovanje i moleraj',
  },
  {
    id: 'mesta-novi-sad-indjija-okolina',
    category: 'gips',
    question: '08. U kojim mestima oko Novog Sada i Inđije dolazite na teren?',
    answer:
      'Izlazimo na teren u Novi Sad, Petrovaradin, Sremske Karlovce, Veternik, Futog, Inđiju, Bešku, Čortanovce, Staru Pazovu, Rumu i okolna mesta — kako za manje popravke, tako i za veće projekte.',
    guideTo: '/gletovanje-krecenje-stanova',
    phoneDisplay: '064 959 5795',
    phoneHref: 'tel:+381649595795',
    ctaLabel: 'Dogovorite izlazak na teren',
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
              Česta pitanja i detaljni vodiči
            </p>
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-2 [text-wrap:balance]"
            >
              Odgovori majstora za curenje, visinske radove, gips i krečenje
            </h2>
            <p className="text-base sm:text-lg text-slate-700 mt-3 leading-relaxed">
              Pročitajte kratak odgovor ili otvorite kompletan stručni vodič sa svim koracima i savetima za Novi Sad, Inđiju i okolinu.
            </p>
          </div>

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
              Sva pitanja (8)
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
              Curenje i visinski (4)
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
              Gips i moleraj (4)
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
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      to={item.guideTo}
                      className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 transition-colors text-sm sm:text-base font-bold"
                    >
                      <span>Pročitaj detaljno</span>
                      <ArrowRight className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                    </Link>

                    <a
                      href={item.phoneHref}
                      className={`inline-flex items-center gap-2.5 min-h-[48px] px-5 py-2.5 rounded-lg text-white transition-colors text-sm sm:text-base font-bold ${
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

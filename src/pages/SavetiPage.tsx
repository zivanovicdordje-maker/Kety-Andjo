import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import { SERVICE_AREAS } from '../components/Layout';
import { LOCAL_SERVICE_PAGES } from '../data/localServicePages';
import { PROBLEM_GUIDE_PAGES } from '../data/problemGuidePages';

const GUIDES = [
  {
    to: '/sanacija-curenja-krov-fasada',
    category: 'Vodič · Sanacija curenja',
    title: 'Sanacija curenja krova, terase i fasade – Novi Sad i Inđija',
    excerpt:
      'Kako pronalazimo izvor vlage na krovu, terasi ili fasadi, rešavamo curenje oluka i zaptivamo spojeve oko prozora i dilatacija.',
    accent: 'amber' as const,
  },
  {
    to: '/visinski-radovi-stambene-zajednice',
    category: 'Vodič · Visinski radovi',
    title: 'Visinski alpinistički radovi i održavanje zgrada – Novi Sad i Inđija',
    excerpt:
      'Alpinističke intervencije tamo gde korpa i dizalica nemaju prilaz, sanacija oštećene fasade i saradnja sa upravnicima zgrada.',
    accent: 'amber' as const,
  },
  {
    to: '/gipsarski-radovi-spusteni-plafoni',
    category: 'Vodič · Gipsarski radovi',
    title: 'Gipsarski radovi, pregradni zidovi i spušteni plafoni – Novi Sad i Inđija',
    excerpt:
      'Popravka rupa i pukotina na gipsu, sanacija plafona posle vlage, zvučna izolacija pregrada i spušteni plafoni sa LED rasvetom.',
    accent: 'slate' as const,
  },
  {
    to: '/gletovanje-krecenje-stanova',
    category: 'Vodič · Gletovanje i moleraj',
    title: 'Mašinsko gletovanje i krečenje stanova i lokala – Novi Sad i Inđija',
    excerpt:
      'Zašto je kvalitetno gletovanje presudno pre farbanja, kako teče uredno krečenje i u kojim mestima izlazimo na teren.',
    accent: 'slate' as const,
  },
  {
    to: '/sanacija-krova-na-zgradi',
    category: 'Visinski radovi · Stambene zajednice',
    title: 'Sanacija krova na zgradi – cena, ravni krovovi i procedura za stambene zajednice',
    excerpt:
      'Detaljan vodič za upravnike zgrada i stanare: koliko košta popravka ili zamena krova, kako se podnosi zahtev i kako izdajemo predmer i račun.',
    accent: 'amber' as const,
  },
  {
    to: '/prokisnjavanje-krova-i-plafona',
    category: 'Visinski radovi · Hidroizolacija',
    title: 'Prokišnjavanje krova i plafona – kako pronaći fleku i trajno zaštititi krov',
    excerpt:
      'Zašto crep ili limeni krov propušta vodu, kako zakrpiti limeni krov i zašto trajni hidroizolacioni premaz pobeđuje privremene sprejeve.',
    accent: 'amber' as const,
  },
  {
    to: '/popravka-oluka-na-visini',
    category: 'Visinski radovi · Limarija bez skele',
    title: 'Popravka oluka na visini – kada oluk curi, zapuši se ili korodira',
    excerpt:
      'Alpinističko čišćenje, dihtovanje spojeva i zamena oštećenih delova oluka na višespratnicama bez skupe skele i dizalice.',
    accent: 'amber' as const,
  },
  {
    to: '/sanacija-pukotina-u-zidu',
    category: 'Gipsarski radovi · Moleraj',
    title: 'Sanacija pukotina u zidu – opasne pukotine, sleganje i pravilno bandažiranje',
    excerpt:
      'Kako razlikovati površinsku pukotinu od sleganja objekta, kada koristiti bandaž traku i koju masu ili Beorol ispunu izabrati.',
    accent: 'slate' as const,
  },
  {
    to: '/popunjavanje-rupa-u-zidu',
    category: 'Gipsarski radovi · Suva gradnja',
    title: 'Popunjavanje rupa u zidu – gips, lepak za pločice, silikon i velike rupe',
    excerpt:
      'Kompletno poređenje materijala za krpljenje malih i velikih rupa u zidu od cigle, betona i gips-kartona bez naknadnog pucanja.',
    accent: 'slate' as const,
  },
  {
    to: '/uklanjanje-budji-sa-zidova',
    category: 'Moleraj · Sanacija vlage',
    title: 'Uklanjanje buđi sa zidova – crna buđ, kućni preparati i trajna zaštita',
    excerpt:
      'Zašto se javlja buđ u kupatilu i ćoškovima, poređenje DM/Moldex sprejeva i prirodnih sredstava sa dubinskim premazom i rešavanjem vlage.',
    accent: 'slate' as const,
  },
];

const SAVETI_FAQS: ServiceFaqItem[] = [
  {
    question: 'Da li dajete besplatnu procenu na terenu u Novom Sadu, Inđiji i okolnim mestima?',
    answer:
      'Da. Naš tim dolazi na lice mesta u Novi Sad, Petrovaradin, Sremsku Kamenicu, Sremske Karlovce, Veternik, Futog, Inđiju, Bešku, Čortanovce, Maradik, Staru i Novu Pazovu i Rumu kako bismo utvrdili tačan uzrok problema i dali precizan predmer radova.',
  },
  {
    question: 'Koji broj da pozovem ako imam problem sa krovom, olukom ili curenjem, a koji za zidove?',
    answer:
      'Za sve spoljašnje visinske radove, prokišnjavanje krova, oluke i sanacije za stambene zajednice pozovite 065 355 8890. Za unutrašnje radove — gips, pukotine, rupe u zidu, buđ i moleraj — pozovite 064 959 5795.',
  },
  {
    question: 'Možete li prvo da zaustavite curenje spolja, a zatim sredite gips i moleraj unutra?',
    answer:
      'Upravo to je naša najveća prednost. Ekipa za visinske radove trajno zatvara spoljni uzrok vode na krovu, limariji ili fasadi, a nakon sušenja naš unutrašnji tim sanira oštećeni gipsani zid, uklanja buđ i kreči prostoriju.',
  },
  {
    question: 'Da li izdajete račun i predmer radova za stambene zajednice i firme?',
    answer:
      'Da. Redovno sarađujemo sa upravnicima stambenih zajednica, javnim i privatnim preduzećima, uz uredan predmer radova, račun i garanciju na izvedene radove.',
  },
];

export function SavetiPage() {
  return (
    <>
      <SeoHead
        title="Saveti i Rešenja – Krovovi, curenje, oluci, zidovi i buđ | Kety-Anđo"
        description="Stručni vodiči firme Kety-Anđo za Novi Sad i Inđiju: sanacija krova na zgradi, prokišnjavanje, popravka oluka, pukotine i rupe u zidu i uklanjanje buđi."
        path="/saveti"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-amber-700 tracking-wide">
              Stručni vodiči · Novi Sad, Inđija i okolina
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
              Saveti i rešenja za krovove, fasade i unutrašnje zidove
            </h1>
            <p className="text-lg text-slate-700 leading-relaxed mt-4">
              Sakupili smo praktična objašnjenja iz višegodišnjeg iskustva na terenu u Novom Sadu, Inđiji i okolnim mestima. Saznajte kako nastaju kvarovi, koji materijali zaista traju i kada je potreban izlazak stručne ekipe.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Izaberite temu koja vam je potrebna
            </h2>
            <p className="text-base sm:text-lg text-slate-700 mt-2">
              Svaki vodič sadrži konkretne korake, poređenje materijala i odgovore na najčešća pitanja.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GUIDES.map((guide) => (
                <article
                  key={guide.to}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div
                      className={`text-xs font-bold tracking-wide ${
                        guide.accent === 'amber' ? 'text-amber-700' : 'text-slate-600'
                      }`}
                    >
                      {guide.category}
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-slate-900 mt-2 leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-base text-slate-700 mt-3 leading-relaxed">
                      {guide.excerpt}
                    </p>
                  </div>

                  <Link
                    to={guide.to}
                    className={`min-h-[48px] px-4 py-2.5 rounded-lg font-bold text-sm inline-flex items-center justify-between transition-colors ${
                      guide.accent === 'amber'
                        ? 'bg-amber-600 text-white hover:bg-amber-700'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    <span>Pročitaj ceo vodič</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Lokalne usluge – Novi Sad, Inđija i okolina
            </h2>
            <p className="text-base sm:text-lg text-slate-700 mt-2">
              Detaljne stranice o radovima po gradovima i naseljima u kojima svakodnevno izlazimo na teren.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LOCAL_SERVICE_PAGES.map((page) => {
                const isAmber = page.department === 'visinski';
                return (
                  <article
                    key={page.path}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <div
                        className={`text-xs font-bold tracking-wide ${
                          isAmber ? 'text-amber-700' : 'text-slate-600'
                        }`}
                      >
                        {page.eyebrow}
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-slate-900 mt-2 leading-snug">
                        {page.h1}
                      </h3>
                      <p className="text-base text-slate-700 mt-3 leading-relaxed">
                        {page.cardSummary}
                      </p>
                    </div>

                    <Link
                      to={page.path}
                      className={`min-h-[48px] px-4 py-2.5 rounded-lg font-bold text-sm inline-flex items-center justify-between transition-colors ${
                        isAmber
                          ? 'bg-amber-600 text-white hover:bg-amber-700'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <span>Otvori stranicu</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Najčešći problemi sa zidovima, vlagom i curenjem
            </h2>
            <p className="text-base sm:text-lg text-slate-700 mt-2">
              Praktična uputstva kako prepoznati uzrok kvara i kojim redosledom rešavamo probleme u stanovima i kućama.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROBLEM_GUIDE_PAGES.map((page) => {
                const isAmber = page.department === 'visinski';
                return (
                  <article
                    key={page.path}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <div
                        className={`text-xs font-bold tracking-wide ${
                          isAmber ? 'text-amber-700' : 'text-slate-600'
                        }`}
                      >
                        {page.eyebrow}
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-slate-900 mt-2 leading-snug">
                        {page.h1}
                      </h3>
                      <p className="text-base text-slate-700 mt-3 leading-relaxed">
                        {page.cardSummary}
                      </p>
                    </div>

                    <Link
                      to={page.path}
                      className={`min-h-[48px] px-4 py-2.5 rounded-lg font-bold text-sm inline-flex items-center justify-between transition-colors ${
                        isAmber
                          ? 'bg-amber-600 text-white hover:bg-amber-700'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <span>Pročitaj rešenje</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Zašto je važna prava dijagnoza pre početka radova?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Najčešća greška vlasnika stanova i kuća je lečenje posledica umesto uzroka. Ako fleka na plafonu nastaje zato što curi oluk ili je popustio opšiv na limenom krovu, samo krečenje ili prskanje buđi sprejom donosi kratkotrajno olakšanje od nekoliko nedelja. Isto važi i za pukotine ili velike rupe u zidu: bez pravilne pripreme podloge, bandaž trake i odgovarajućeg materijala, linija pukotine se vraća već prve grejne sezone.
              </p>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Upravo zato Kety-Anđo spaja dva specijalizovana tima. Naš tim za visinske radove i sanaciju curenja pokriva sve spoljašnje zahvate na visini bez skela i dizalica, dok naš tim za gipsarske radove i moleraj rešava unutrašnje sanacije do nivoa spremnog za useljenje.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/visinski-radovi"
                  className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <span>Visinski radovi</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/sanacija-curenja"
                  className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <span>Sanacija curenja</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/gipsarski-radovi"
                  className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <span>Gipsarski radovi</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/moleraj"
                  className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <span>Moleraj</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Brz dolazak u vašem mestu
              </h3>
              <div className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SERVICE_AREAS.join(', ')}.</span>
              </div>
              <div className="space-y-2.5 pt-2">
                <a
                  href="tel:+381653558890"
                  className="w-full min-h-[50px] px-4 py-3 rounded-lg bg-amber-600 text-white hover:bg-amber-700 font-bold text-base flex items-center justify-between"
                >
                  <span>Visinski i krov: 065 355 8890</span>
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="tel:+381649595795"
                  className="w-full min-h-[50px] px-4 py-3 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-bold text-base flex items-center justify-between"
                >
                  <span>Zidovi, gips i buđ: 064 959 5795</span>
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqSection
        heading="Česta pitanja o našim vodičima i izlasku na teren"
        items={SAVETI_FAQS}
        phoneDisplay="065 355 8890"
        phoneHref="tel:+381653558890"
        ctaText="Pozovite za besplatnu konsultaciju"
        accent="amber"
      />
    </>
  );
}

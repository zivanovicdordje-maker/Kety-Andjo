import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import interiorGypsumImg from '../assets/images/service_interior_gypsum_1796341435088.jpg';

const BUDJ_FAQS: ServiceFaqItem[] = [
  {
    question: 'Zašto se crna buđ na zidovima i buđ na plafonu u kupatilu uvek vraćaju posle prskanja sprejem?',
    answer:
      'Sprej za buđ ubija površinske spore i izbeljuje zid, ali ne rešava uzrok vlage — hladan toplotni most na spoljnom zidu, slabu ventilaciju ili skriveno prokišnjavanje krova i fasade. Bez dubinskog fungicidnog premaza i zaustavljanja izvora vlage, buđ se vraća već za nekoliko nedelja.',
  },
  {
    question: 'Kako buđ na zidu utiče na zdravlje ukućana i dece?',
    answer:
      'Spore buđi u vazduhu mogu izazvati iritaciju očiju i grla, hroničan kašalj, zapušen nos, glavobolje i pogoršanje astme ili alergija, posebno kod dece i starijih osoba. Zbog toga crnu buđ u spavaćim sobama i kupatilima treba ukloniti dubinski i trajno, a ne samo prekriti običnom bojom.',
  },
  {
    question: 'Da li je bezbednije prirodno sredstvo protiv buđi na zidovima ili profesionalni dubinski premaz?',
    answer:
      'Prirodno sredstvo protiv buđi na zidovima (soda bikarbona, alkoholno sirće) ili sredstvo protiv buđi bez mirisa mogu poslužiti za blage površinske fleke na pločicama. Međutim, kada je buđ ušla u glet i malter, potrebno je profesionalno dubinsko sredstvo koje uništava koren gljivica u zidu i fungicidna paropropusna boja.',
  },
  {
    question: 'Da li Kety-Anđo rešava i uzrok vlage spolja i uklanjanje buđi unutra?',
    answer:
      'Da. Naš tim za visinske radove (065 355 8890) zatvara pukotine fasade, oluke i prokišnjavanje krova, dok naš unutrašnji tim (064 959 5795) skida zaraženu boju, nanosi dubinski premaz protiv buđi i kreči specijalnim paropropusnim bojama.',
  },
];

export function UklanjanjeBudjiPage() {
  return (
    <>
      <SeoHead
        title="Uklanjanje buđi sa zidova – Crna buđ i trajno rešenje | Kety-Anđo"
        description="Kako ukloniti buđ sa zidova i plafona u kupatilu: uticaj na zdravlje, poređenje sprejeva (DM, Moldex, bez mirisa) sa dubinskim premazom i sanacijom vlage u Novom Sadu i Inđiji."
        path="/uklanjanje-budji-sa-zidova"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Sanacija vlage i moleraj <span aria-hidden="true">·</span> Novi Sad i Inđija
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Uklanjanje buđi sa zidova – trajno rešenje uz sanaciju uzroka vlage
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Crna buđ u ćoškovima soba, iza ormara ili buđ na plafonu u kupatilu nije samo estetski problem, već direktna pretnja po zdravlje i kvalitet vazduha u stanu. Tim Kety-Anđo u Novom Sadu, Inđiji i okolnim mestima kombinuje otkrivanje spoljnog uzroka vlage sa dubinskom dezinfekcijom zidova i završnim krečenjem protiv gljivica.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Pozovite za trajno uklanjanje buđi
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
                alt="uklanjanje budji sa zidova i krecenje Novi Sad i Indjija"
                fallbackTitle="Uklanjanje buđi sa zidova"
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
              Crna buđ na zidovima, buđ na plafonu u kupatilu i kako buđ na zidu utiče na zdravlje
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Zimi u stanovima sa novom PVC stolarijom koja hermetički dihtuje, kao i u objektima sa slabom spoljnom izolacijom u Novom Sadu i Inđiji, para od kuvanja, sušenja veša i tuširanja kondenzuje se na najhladnijim mestima — spoljnim uglovima, oko prozorskih špaletni i kao <strong>buđ na plafonu u kupatilu</strong>. Takođe, ako negde curi krov ili je oštećena fasada, vlaga stalno natapa zid i stvara idealne uslove za širenje gljivica.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Mnogi se pitaju <strong>kako buđ na zidu utiče na zdravlje</strong> i da li je zaista opasna. <strong>Crna buđ na zidovima</strong> (najčešće <em>Aspergillus</em> i <em>Stachybotrys</em>) neprestano otpušta mikroskopske spore i neprijatan miris vlage u vazduh koji udišete dok spavate. Dugotrajna izloženost dokazano izaziva hronične alergije, iritaciju disajnih puteva, svrab očiju, česte bronhitise kod dece, umor i glavobolje. Zato pranje mrlje mokrom krpom na suvo nije dobro — naprotiv, trljanjem se spore samo dodatno raspršuju po sobi.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 pt-4 border-t border-slate-200">
              Kućni sprejevi (DM, Moldex, prirodna sredstva) vs. trajno rešenje
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Kada traže <strong>kako ukloniti buđ sa zidova</strong>, ljudi najčešće prvo kupe gotov <strong>sprej za buđ na zidu</strong> u drogerijama ili farbarama — popularni su <strong>sprej za buđ na zidu dm</strong>, <strong>sredstvo za buđ u kupatilu dm</strong>, razno <strong>sredstvo protiv buđi dm</strong> ili poznati preparat <strong>Moldex za buđ</strong>. Većina ovih brzih sprejeva radi na bazi natrijum-hipohlorita (hlora): oni za 15 minuta izbele crnu fleku na površini, ali imaju jak miris i deluju samo na gornji sloj farbe, bez prodiranja duboko u glet i malter.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Zbog oštrog mirisa hlora, za spavaće i dečje sobe ljudi često traže <strong>prirodno sredstvo protiv buđi na zidovima</strong> (poput sirćeta, sode bikarbone ili etarskog ulja čajevca) ili industrijsko <strong>sredstvo protiv buđi bez mirisa</strong> na bazi aktivnog kiseonika ili kvartarnih amonijumovih jedinjenja. Iako su blaža po disajne puteve i odlična za čišćenje fuga u kupatilu, nijedno površinsko prskanje samo po sebi ne može biti <strong>najbolje sredstvo protiv buđi na zidovima</strong> ako su zidovi već zaraženi ispod stare disperzije ili ako voda i dalje ulazi spolja.
            </p>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 pt-2">
              Dubinski premaz za buđ na zidu i trajno rešenje za buđ uz sanaciju uzroka vlage
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Pravo, <strong>trajno rešenje za buđ na zidu</strong> koje primenjuje Kety-Anđo sastoji se iz tri povezana koraka:
            </p>
            <ol className="list-decimal pl-6 space-y-2.5 text-base sm:text-lg text-slate-800">
              <li>
                <strong>Provera i sanacija uzroka vlage:</strong> Utvrđujemo da li vlaga dolazi spolja (zbog{' '}
                <Link to="/prokisnjavanje-krova-i-plafona" className="font-bold text-amber-700 underline underline-offset-4 hover:text-amber-900">
                  prokišnjavanja krova i plafona
                </Link>, oluka ili pukotine na fasadi — što naš tim odmah rešava sa{' '}
                <Link to="/sanacija-curenja" className="font-bold text-amber-700 underline underline-offset-4 hover:text-amber-900">
                  sanacijom curenja
                </Link>) ili usled unutrašnje kondenzacije na hladnom zidu.
              </li>
              <li>
                <strong>Mehaničko skidanje zaraženog sloja i dubinska dezinfekcija:</strong> Umesto premazivanja preko crne mrlje, struže se naduvena stara boja i glet, a zatim se nanosi profesionalni biocidni <strong>dubinski premaz za buđ na zidu</strong> koji uništava koren gljivica u dubini zida.
              </li>
              <li>
                <strong>Zaštitno gletovanje i moleraj:</strong> Gde je neophodno, obnavljamo oštećeni{' '}
                <Link to="/gipsarski-radovi" className="font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700">
                  gipsani zid
                </Link>{' '}
                i kroz završni{' '}
                <Link to="/moleraj" className="font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700">
                  moleraj
                </Link>{' '}
                nanosimo specijalne paropropusne, fungicidne ili termo-izolacione boje koje greju površinu zida i sprečavaju novo stvaranje kondenza i buđi.
              </li>
            </ol>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Zdrav i suv zid bez mirisa vlage</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Buđ se stalno vraća u stanu ili kupatilu?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite naš tim za unutrašnju sanaciju buđi i moleraj ili visinsku proveru fasade i krova u Novom Sadu i Inđiji.
              </p>
              <a
                href="tel:+381649595795"
                className="w-full min-h-[52px] px-5 py-3 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-bold text-base inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Unutrašnja sanacija: 064 959 5795</span>
              </a>
              <a
                href="tel:+381653558890"
                className="w-full min-h-[52px] px-5 py-3 rounded-lg bg-amber-600 text-white hover:bg-amber-700 font-bold text-base inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Provera krova/fasade: 065 355 8890</span>
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Povezane stranice
              </h3>
              <div className="divide-y divide-slate-100 text-sm font-bold">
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
                  <span>Sanacija curenja krova i fasade</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/moleraj"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Moleraj i fungicidno krečenje</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/gipsarski-radovi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Gipsarski radovi i sanacija ploča</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <ServiceFaqSection
        heading="Česta pitanja za uklanjanje buđi sa zidova"
        items={BUDJ_FAQS}
        phoneDisplay="064 959 5795"
        phoneHref="tel:+381649595795"
        ctaText="Pozovite za uklanjanje buđi"
        accent="slate"
      />
    </>
  );
}

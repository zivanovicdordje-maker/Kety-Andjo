import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from '../components/ServiceFaqSection';
import buildingFacadeImg from '../assets/images/building_community_facade_1796341435058.jpg';

const KROV_ZGRADA_FAQS: ServiceFaqItem[] = [
  {
    question: 'Od čega zavisi sanacija krova na zgradi cena i popravka krova cena?',
    answer:
      'Cena popravke krova zavisi od površine oštećenja, vrste krovnog pokrivača (ravni krov, limeni krov, crep ili bitumenska šindra), obima zamene opšiva i limarije, kao i pristupačnosti objekta. Alpinistički radovi često eliminišu trošak postavljanja skele od više hiljada evra, pa nakon besplatnog pregleda u Novom Sadu ili Inđiji dajemo tačan predmer i fiksnu cenu.',
  },
  {
    question: 'Kako ide procedura kada se radi sanacija krova preko gradskog stambenog ili upravnika zgrade?',
    answer:
      'Za stambene zajednice koje sarađuju sa profesionalnim upravnicima ili podnose zahtev za sanaciju krova (uključujući i program za sanaciju krova preko gradskog stambenog), naš tim vrši izlazak na krov, snima zatečeno stanje, izrađuje detaljan predmer i predračun radova i nakon završetka izdaje uredan račun za pravdanje sredstava sa računa stambene zajednice.',
  },
  {
    question: 'Kada je dovoljna delimična popravka krova na zgradi, a kada zamena krova na zgradi?',
    answer:
      'Ako je konstrukcija krova zdrava i curenje dolazi sa spojeva oko dimnjaka, ventilacija, oluka ili nekoliko oštećenih tabli lima odnosno crepa, dovoljna je ciljana popravka. Kada je pokrivač star decenijama, izolacija natopljena vodom ili je membrana na ravnom krovu potpuno ispucala, preporučujemo kompletnu sanaciju ravnog krova ili zamenu krovnog pokrivača.',
  },
  {
    question: 'Koliko traje sanacija ravnog krova na zgradi i kakvu garanciju dobija stambena zajednica?',
    answer:
      'Manje sanacije na ravnim i kosim krovovima u Novom Sadu, Petrovaradinu i Inđiji završavamo za 1 do 3 dana, dok kompletna sanacija ravnog krova na zgradi traje 3 do 7 radnih dana u zavisnosti od kvadrature i vremenskih uslova. Na ugrađene hidroizolacione sisteme i limarske radove dajemo pisanu garanciju.',
  },
];

export function SanacijaKrovaZgradaPage() {
  return (
    <>
      <SeoHead
        title="Sanacija krova na zgradi cena i procedura | Novi Sad i Inđija – Kety-Anđo"
        description="Sanacija krova na zgradi, popravka krova cena, sanacija ravnog krova, zahtev za sanaciju krova i predmer za upravnike zgrada u Novom Sadu i Inđiji. Pozovite 065 355 8890."
        path="/sanacija-krova-na-zgradi"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-amber-700 tracking-wide">
                  Stambene zajednice <span aria-hidden="true">·</span> Novi Sad, Inđija i okolina
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  Sanacija krova na zgradi – cena, ravni krovovi i procedura za stambene zajednice
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  Prokišnjavanje na poslednjem spratu ili propadanje krovne konstrukcije jedan je od najhitnijih problema svake stambene zajednice u Novom Sadu, Petrovaradinu, Sremskoj Kamenici, Inđiji i Staroj Pazovi. Kety-Anđo obavlja brzu i bezbednu popravku krova na zgradi uz alpinistički pristup bez skupe skele, kao i kompletnu dokumentaciju za upravnike zgrada.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    Predmer i hitan pregled krova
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
                alt="sanacija krova na zgradi Novi Sad i Inđija stambena zajednica"
                fallbackTitle="Sanacija krova na zgradi"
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
              Sanacija krova na zgradi cena i šta utiče na popravku krova
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Jedno od prvih pitanja koje postavljaju stanari i upravnici kada traže rešenje jeste upravo <strong>sanacija krova na zgradi cena</strong> i ukupna <strong>popravka krova cena</strong> po kvadratnom metru ili intervenciji. U praksi ne postoji jedinstvena cena za svaku zgradu, jer se trošak formira na osnovu stanja podloge, površine i vrste radova. Najveću uštedu za budžet stambene zajednice donosi način pristupa: klasično postavljanje fasadne skele ili iznajmljivanje velikih auto-dizalica u uskim gradskim ulicama Novog Sada i Inđije često košta više od same popravke. Korišćenjem sertifikovane alpinističke tehnike naš tim odmah izlazi na krov, pa stambena zajednica plaća isključivo realan rad i kvalitetan materijal.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Kod manjih lokalnih zahvata, kao što su zamena napuklog crepa, pričvršćivanje olabavljenih krovnih opšiva posle olujnog vetra, dihtovanje oko ventilacionih otvora ili zatvaranje spojeva oko dimnjaka, <strong>popravka krova na zgradi</strong> može biti završena u toku jednog dana uz minimalne troškove. Kada se radi obimnija rekonstrukcija, cena se precizno obračunava po kvadratu u predmeru koji dobijate pre početka radova, bez naknadnog menjanja dogovorenog iznosa.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 pt-4 border-t border-slate-200">
              Sanacija ravnog krova na zgradi ili potpuna zamena krova na zgradi
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Višespratnice u Novom Sadu (Liman, Detelinara, Novo Naselje, Grbavica) i starije stambene zgrade u Inđiji i Staroj Pazovi veoma često imaju ravne krovove sa dotrajalom bitumenskom izolacijom. <strong>Sanacija ravnog krova na zgradi</strong> zahteva pažljivu pripremu podloge: čišćenje mahovine i zaostale vode, sečenje nadutih „balona“ u starom kondoru, sanaciju slivnika i atika, nanošenje prajmera i postavljanje novih slojeva hidroizolacione membrane ili elastičnih poliuretanskih premaza otpornih na UV zračenje i ekstremne temperaturne razlike.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Sa druge strane, kada je krovna konstrukcija kosa i pokrivena crepom, salonitnim pločama ili starim limom koji je korodirao na više mesta, parcijalno krpljenje više nije isplativo. Tada se planira <strong>zamena krova na zgradi</strong> koja uključuje demontažu starog pokrivača, kontrolu letvi i rogova, postavljanje paropropusne vodonepropusne folije, ugradnju novog lima ili crepa i kompletnih novih opšiva i snegobrana.
            </p>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 pt-2">
              Procedura za stambene zajednice: zahtev za sanaciju krova, predmer i račun
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Mnoge zgrade pokušavaju da problem reše preko sistema kakav je <strong>sanacija krova gradsko stambeno</strong> ili kroz fond održavanja same stambene zajednice. Bez obzira na to da li zgradu vodi profesionalni upravnik ili upravnik iz reda stanara, prvi korak je podnošenje zvaničnog dokumenta — <strong>zahtev za sanaciju krova</strong> na osnovu prijave stanara kojima prokišnjava plafon. Da bi skupština stambene zajednice mogla da donese odluku većinom glasova i legalno isplati izvođača sa računa zgrade, neophodne su jasne ponude.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Kety-Anđo upravnicima zgrada u Novom Sadu, Inđiji, Petrovaradinu, Veterniku, Futogu i Rumi pruža potpunu podršku: izlazimo na krov, pravimo fotografije oštećenja kao dokaz stanarima, dostavljamo detaljan pisani <strong>predmer i predračun radova</strong> sa jasno navedenim pozicijama i cenama, a po završetku posla vršimo primopredaju i obezbeđujemo uredno <strong>izdavanje računa</strong> i pisanu garanciju. Tako upravnik ima čistu dokumentaciju, a stanari trajno suv krov bez višegodišnjeg čekanja.
            </p>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Podrška za upravnike zgrada</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Treba vam predmer radova za stambenu zajednicu?
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Pozovite nas za besplatan izlazak na krov u Novom Sadu, Inđiji i okolini. Pripremamo precizan opis radova, fotografije i ponudu za skupštinu stanara.
              </p>
              <a
                href="tel:+381653558890"
                className="w-full min-h-[52px] px-5 py-3 rounded-lg bg-amber-600 text-white hover:bg-amber-700 font-bold text-base inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">065 355 8890</span>
              </a>
              <Link
                to="/kontakt"
                className="w-full min-h-[48px] px-5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 font-bold text-sm inline-flex items-center justify-center"
              >
                Pošaljite upit za zgradu
              </Link>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Povezane usluge i vodiči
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
                  to="/popravka-oluka-na-visini"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Popravka oluka na visini</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/visinski-radovi"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Visinski radovi alpinističkom tehnikom</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/sanacija-curenja"
                  className="py-3 flex items-center justify-between text-slate-800 hover:text-amber-700"
                >
                  <span>Sanacija curenja krova i fasade</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <ServiceFaqSection
        heading="Česta pitanja za sanaciju krova na zgradi"
        items={KROV_ZGRADA_FAQS}
        phoneDisplay="065 355 8890"
        phoneHref="tel:+381653558890"
        ctaText="Pozovite za pregled krova"
        accent="amber"
      />
    </>
  );
}

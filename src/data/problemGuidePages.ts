import { GuidePageConfig } from '../components/GuideArticleLayout';

const DEFAULT_AREAS = [
  'Novi Sad',
  'Inđija',
  'Petrovaradin',
  'Sremska Kamenica',
  'Sremski Karlovci',
  'Veternik',
  'Futog',
  'Beška',
  'Stara Pazova',
  'Ruma',
];

export const PROBLEM_GUIDE_PAGES: GuidePageConfig[] = [
  {
    path: '/curenje-vode-sa-plafona-u-stanu',
    group: 'problem',
    cardSummary:
      'Šta odmah uraditi kada kaplje sa plafona ili niz zid u stanu, kako pronaći izvor curenja i kojim redosledom se pravilno sanira šteta.',
    title: 'Curenje vode sa plafona ili zida u stanu – šta uraditi | Kety-Anđo',
    description:
      'Curenje vode sa plafona ili zida u stanu u Novom Sadu i Inđiji: prvi koraci zaštite, pronalaženje izvora curenja i potpuna sanacija plafona i gipsa. 065 355 8890.',
    eyebrow: 'Rešenje problema · Curenje u stanu',
    h1: 'Curenje vode sa plafona ili zida u stanu – šta prvo uraditi i kako se sanira',
    intro:
      'Kada na plafonu ili duž gornje ivice zida primetite kapljice vode ili mokru fleku koja se širi, najvažnije je da ne paničite i ne krečite ništa dok izvor vode ne bude u potpunosti zaustavljen. Brza i pravilna reakcija u prvih nekoliko sati sprečava veću štetu na elektroinstalacijama, nameštaju i parketu.',
    secondaryIntro:
      'U nastavku objašnjavamo tačan redosled poteza koji savetujemo vlasnicima stanova i upravnicima zgrada u Novom Sadu, Inđiji i okolini.',
    imageType: 'rope',
    imageAlt: 'curenje vode sa plafona ili zida u stanu sanacija Novi Sad i Indjija',
    imageFallbackTitle: 'Curenje vode sa plafona u stanu',
    department: 'visinski',
    ctaBoxTitle: 'Voda curi sa plafona ili spoljnog zida?',
    ctaBoxText:
      'Ako sumnjate na krov, terasu, oluk ili fasadni spoj iznad stana, naš tim za visinske radove izlazi na pregled i otkriva tačan izvor curenja.',
    sections: [
      {
        heading: 'Šta uraditi odmah čim primetite curenje u stanu',
        subheading: 'Prvi koraci bezbednosti pre dolaska majstora',
        paragraphs: [
          'Prvo obezbedite instalacije: ukoliko voda curi blizu plafonjere, LED rasvete, razvodne kutije ili utičnica, obavezno isključite osigurač za tu prostoriju. Voda koja putuje kroz plafonske šupljine lako pronalazi put duž električnih bužira.',
          'Zatim zaštitite pod i nameštaj, fotografišite sve dok traje curenje (što pomaže i majstorima i upravniku zgrade odnosno osiguranju) i pokušajte da primetite da li voda kaplje stalno ili isključivo kada pada kiša odnosno kada se topi sneg.',
        ],
        tipsTitle: 'Kako da razlikujete odakle voda najverovatnije dolazi',
        tips: [
          'Kapanje samo za vreme kiše ili vetra: problem je na krovu, oluku, terasi ili spoljnom spoju fasade',
          'Konstantno curenje bez obzira na vreme: problem je najčešće u vodovodnoj ili grejnoj cevi kod komšije iznad',
          'Vlaženje posle tuširanja iznad vas: popustila je odvodna cev, sifon ili fuge oko kade i tuš kabine',
        ],
      },
      {
        heading: 'Kako otkrivamo tačan izvor kada voda dolazi spolja',
        paragraphs: [
          'Voda retko pada vertikalno — na zgradama u Novom Sadu i Inđiji često ulazi na spoju limarije, oko dimnjaka, svetlarnika ili kroz napuklu hidroizolaciju terase, pa se pojavi u stanu na drugoj strani sobe. Naš tim pregleda spoljašnji omotač alpinističkom tehnikom bez čekanja na skelu i pronalazi tačnu pukotinu.',
        ],
      },
      {
        heading: 'Pravilan redosled sanacije zidova i plafona posle curenja',
        paragraphs: [
          'Kada se spoljni prodor vode trajno zatvori, plafon ili zid mora dobro da se osuši. Tek nakon sušenja uklanjamo nabubrelu boju, odvojeni glet ili oštećenu gips-ploču, nanosimo blokator vodenih fleka i tek onda gletujemo i krečimo.',
        ],
      },
    ],
    localContextHeading: 'Brza pomoć za stanove u Novom Sadu, Inđiji i okolini',
    localContextText:
      'Pokrivamo i pronalaženje spoljašnjeg izvora curenja i naknadnu kompletnu gipsarsko-molersku sanaciju unutar stana.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/prokisnjavanje-krova-i-terase-stete', label: 'Prokišnjavanje krova i terase' },
      { to: '/curenje-kod-kupatila-i-vertikale', label: 'Curenje kod kupatila i vertikale' },
      { to: '/fleke-od-vode-na-plafonu', label: 'Kako sanirati fleke od vode na plafonu' },
      { to: '/sanacija-curenja-krov-fasada', label: 'Sanacija curenja krova i fasade' },
    ],
    faqs: [
      {
        question: 'Smem li da probušim mali otvor ako se spušteni plafon naduo od vode?',
        answer:
          'Ako se na gipsanom plafonu stvorio „stomak“ pun vode i preti da se ceo sruši, pažljivo postavljanje posude i kontrolisano bušenje najniže tačke može sprečiti veće rušenje, ali isključite struju pre toga i odmah pozovite majstore za zamenu mokrog dela gipsa.',
      },
      {
        question: 'Koliko treba čekati pre gletovanja i krečenja posle curenja?',
        answer:
          'Zid ili ploča mora biti potpuno suva na dodir i bez tamnog hladnog jezgra — obično 7 do 15 dana uz dobro provetravanje, u zavisnosti od godišnjeg doba i količine vode.',
      },
      {
        question: 'Možete li prvo da zatvorite curenje spolja, a zatim sredite plafon unutra?',
        answer:
          'Da. Naša ekipa za visinske radove zatvara spoljni problem (065 355 8890), a zatim naš unutrašnji tim (064 959 5795) sanira oštećeni gips, gletuje i kreči plafon.',
      },
    ],
  },
  {
    path: '/vlaga-i-kondenzacija-na-zidovima',
    group: 'problem',
    cardSummary:
      'Zašto se zidovi rose i vlaže u stanu ili kući, kako razlikovati kondenzaciju od prokišnjavanja i kako pravilno pripremiti zid za krečenje.',
    title: 'Vlaga i kondenzacija na zidovima – uzroci i priprema za krečenje | Kety-Anđo',
    description:
      'Vlaga i kondenzacija na zidovima u stanu ili kući (Novi Sad i Inđija): kako prepoznati uzrok, osušiti zidove i pripremiti podlogu bez ponovnog ljuštenja boje.',
    eyebrow: 'Rešenje problema · Vlaga i kondenzacija',
    h1: 'Vlaga i kondenzacija na zidovima u stanu ili kući – uzroci, rešavanje i priprema za krečenje',
    intro:
      'Orošena stakla ujutru, hladni spoljni uglovi sobe, tamne vlažne mrlje iza ormara i neprijatan miris vlage čest su problem u stanovima sa novom PVC stolarijom i kućama bez adekvatne termoizolacije. Pre nego što krenete u krečenje, važno je tačno utvrditi da li je u pitanju kondenzacija iz vazduha ili prodor vode spolja.',
    secondaryIntro:
      'Evo kako na terenu razlikujemo kondenzaciju od pravog curenja i kako pripremamo takve zidove da ostanu suvi i čisti.',
    imageType: 'interior',
    imageAlt: 'vlaga i kondenzacija na zidovima u stanu priprema za krecenje',
    imageFallbackTitle: 'Vlaga i kondenzacija na zidovima',
    department: 'gips',
    ctaBoxTitle: 'Imate vlažne uglove i zidove u stanu ili kući?',
    ctaBoxText:
      'Pozovite nas da proverimo stanje zidova, uklonimo oštećene slojeve i pripremimo podlogu paropropusnim materijalima.',
    sections: [
      {
        heading: 'Kondenzacija ili prokišnjavanje — kako prepoznati razliku',
        subheading: 'Termalni mostovi na spoljnim zidovima i betonskim stubovima',
        paragraphs: [
          'Kondenzacija nastaje kada se topao, vlažan vazduh iz prostorije sudari sa hladnim spoljnim zidom, betonskom gredom iznad prozora ili neizolovanim uglom zgrade. Najčešće se pojačava zimi, pri sušenju veša u stanu, kuvanju i slabom provetravanju nakon ugradnje dihtujuće PVC stolarije.',
          'Za razliku od prokišnjavanja koje se širi odozgo posle kiše u vidu jasne žute ili smeđe fleke sa oštrim ivicama, kondenzacija se javlja ravnomerno po hladnim ćoškovima, iza nameštaja naslonjenog na spoljni zid i oko prozorskih špaletni.',
        ],
        tipsTitle: 'Praktični koraci za smanjenje kondenzacije u prostoru',
        tips: [
          'Kratko ali potpuno provetravanje (promaja 5–10 minuta dva do tri puta dnevno) umesto držanja prozora stalno „na kip“',
          'Odmicanje plakara i kreveta barem 5 cm od hladnih spoljnih zidova radi strujanja vazduha',
          'Korišćenje aspiratora pri kuvanju i ventilacije u kupatilu bez ostavljanja pare da ulazi u sobe',
        ],
      },
      {
        heading: 'Kako se vlažan zid pravilno priprema za gletovanje i krečenje',
        paragraphs: [
          'Ako se zid zahvaćen kondenzacijom gletuje običnim gipsanim masama i prefarba gustim, slabo paropropusnim lateks ili akrilnim bojama, vlaga ostaje zarobljena pod bojom i dolazi do bubrenja i nastanka buđi. Zato u takvim sobama najpre uklanjamo stare nepropusne slojeve i dezinfikujemo zid.',
          'Zatim koristimo paropropusne materijale (krečno-cementne ili specijalne termo-izolacione i paropropusne premaze koji dozvoljavaju zidu da „diše“), pa zid duže ostaje topao na dodir i suv.',
        ],
      },
      {
        heading: 'Kada je ipak potrebno spoljno zaptivanje ili termoizolacija',
        paragraphs: [
          'Ukoliko pregled pokaže da hladnoća i vlaženje dolaze zbog oštećene fasade ili otvorenih fuga oko prozora, naš visinski tim rešava taj spoj spolja pre završnog uređenja sobe iznutra.',
        ],
      },
    ],
    localContextHeading: 'Pregled zidova u Novom Sadu, Inđiji i okolini',
    localContextText:
      'Dolazimo u stanove i kuće u Novom Sadu, Inđiji i okolnim mestima kako bismo utvrdili da li je problem kondenzacija ili spoljni prodor vlage.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/budj-na-zidovima-trajno-uklanjanje', label: 'Buđ na zidovima – trajno uklanjanje' },
      { to: '/ljustenje-i-opadanje-boje-sa-zida', label: 'Ljuštenje i opadanje boje sa zida' },
      { to: '/vlaga-u-prizemlju-kuce-i-podrumu', label: 'Vlaga u prizemlju kuće ili podrumu' },
      { to: '/priprema-ostecenih-zidova-pre-krecenja', label: 'Priprema oštećenih zidova pre krečenja' },
    ],
    faqs: [
      {
        question: 'Da li gipsane obloge sa izolacijom mogu da reše hladan spoljni zid?',
        answer:
          'Unutrašnje oblaganje hladnog zida mora biti stručno urađeno sa pravilno postavljenom parnom branom, jer u suprotnom kondenzacija može nastati iza same obloge. Pre takvog zahvata uvek radimo pregled stanja na terenu.',
      },
      {
        question: 'Pomažu li takozvane termo boje protiv kondenzacije?',
        answer:
          'Specijalni paropropusni i termo-reflektujući premazi pomažu da površina zida bude za nijansu toplija i manje sklona rošenju, ali moraju ići na pravilno očišćenu podlogu uz redovno provetravanje.',
      },
      {
        question: 'Sme li se krečiti preko zida koji je blago vlažan?',
        answer:
          'Ne. Zid mora biti potpuno suv pre nanošenja bilo kog gleta ili boje, inače će se novi sloj ubrzo odvojiti.',
      },
    ],
  },
  {
    path: '/budj-na-zidovima-trajno-uklanjanje',
    group: 'problem',
    cardSummary:
      'Zašto običan sprej ne rešava crnu buđ zauvek i kako se sprovodi dubinsko čišćenje, zaštita zida i sprečavanje povratka gljivica.',
    title: 'Buđ na zidovima – kako se trajno uklanja i sprečava | Kety-Anđo',
    description:
      'Trajno uklanjanje buđi sa zidova u Novom Sadu i Inđiji: uklanjanje spora, fungicidni tretman, paropropusna zaštita i rešavanje uzroka vlage. Pozovite 064 959 5795.',
    eyebrow: 'Rešenje problema · Sanacija buđi',
    h1: 'Buđ na zidovima – kako se trajno uklanja i sprečava ponovno pojavljivanje',
    intro:
      'Crne tačkice u uglovima spavaće sobe, na plafonu kupatila ili iza kreveta nisu samo ružan prizor — spore buđi pogoršavaju kvalitet vazduha i izazivaju iritacije disajnih puteva. Većina vlasnika pokuša prvo sa prskanjem preparatima iz prodavnice, ali se crnilo često vrati već sledeće jeseni.',
    secondaryIntro:
      'Razlog je jednostavan: površinsko izbeljivanje ne uklanja dubinski koren gljivice iz gleta niti rešava vlagu koja je buđ stvorila.',
    imageType: 'interior',
    imageAlt: 'trajno uklanjanje budji sa zidova u stanu Novi Sad i Indjija',
    imageFallbackTitle: 'Uklanjanje buđi sa zidova',
    department: 'gips',
    ctaBoxTitle: 'Buđ se uporno vraća na zid ili plafon?',
    ctaBoxText:
      'Naš tim uklanja zaražene slojeve boje i gleta, dubinski tretira podlogu i nanosi antialgične paropropusne premaze uz procenu uzroka vlage.',
    sections: [
      {
        heading: 'Zašto samo brisanje ili prskanje sprejem ne daje trajan rezultat',
        paragraphs: [
          'Preparati na bazi hlora brzo izbele površinu i stvore utisak da je zid čist, ali sama boja i glet u sebi već sadrže spore. Ako je sloj boje počeo da se ljušti ili je gipsani glet natopljen vlagom, gljivice nastavljaju da rastu ispod površine.',
          'Još gora greška je prekrečiti buđ običnom bojom bez dezinfekcije — buđ vrlo brzo probije novi sloj.',
        ],
      },
      {
        heading: 'Postupak za trajno uklanjanje buđi sa zidova i plafona',
        subheading: 'Koraci koje primenjujemo u stanovima i kućama',
        paragraphs: [
          'Naš rad započinje mehaničkim uklanjanjem zaražene boje i oštećenog gleta špahtlom (nikako suvim šmirglanjem pre tretmana, kako se spore ne bi raspršile po stanu). Zatim nanosimo profesionalni fungicidni rastvor dubokog dejstva koji neutrališe preostale mikroorganizme u malteru.',
          'Kada se podloga potpuno osuši, po potrebi gletujemo paropropusnim masama na krečnoj ili mineralnoj bazi i krečimo specijalnim fungicidnim, perivim bojama koje sprečavaju razvoj novih gljivica.',
        ],
        tipsTitle: 'Kako sprečiti da se buđ ponovo pojavi',
        tips: [
          'Otkloniti eventualno curenje sa krova, terase, oluka ili iz cevi pre unutrašnje sanacije',
          'Koristiti boje sa dodatkom fungicida u kupatilima, kuhinjama i hladnim spoljnim uglovima',
          'Obezbediti redovno kratko provetravanje i strujanje vazduha oko nameštaja uz spoljne zidove',
        ],
      },
      {
        heading: 'Poseban slučaj: buđ iza gipsanih ploča ili na spuštenom plafonu',
        paragraphs: [
          'Ako je buđ izbila na gips-kartonu posle curenja vode, površinsko prskanje ne vredi jer se vlaga i buđ najčešće nalaze sa zadnje strane ploče i u vuni. Takav deo ploče bezbedno isecamo, čistimo konstrukciju i postavljamo novu vlagootpornu ploču.',
        ],
      },
    ],
    localContextHeading: 'Uklanjanje buđi u Novom Sadu, Inđiji i okolini',
    localContextText:
      'Saniramo zidove i plafone u stanovima, kućama i kupatilima širom Novog Sada, Inđije i susednih mesta.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/uklanjanje-budji-sa-zidova', label: 'Detaljan vodič o uklanjanju buđi' },
      { to: '/vlaga-i-kondenzacija-na-zidovima', label: 'Vlaga i kondenzacija na zidovima' },
      { to: '/curenje-kod-kupatila-i-vertikale', label: 'Curenje kod kupatila i cevi' },
      { to: '/molerski-radovi-novi-sad', label: 'Molerski radovi u Novom Sadu' },
    ],
    faqs: [
      {
        question: 'Koliko dugo traje sanacija jedne sobe zahvaćene buđi?',
        answer:
          'Samo uklanjanje, fungicidni tretman, sušenje i krečenje jedne sobe obično traje 2 do 3 dana, u zavisnosti od toga da li je potrebno i gletovanje većih površina.',
      },
      {
        question: 'Da li su sredstva koja koristite bezbedna nakon sušenja?',
        answer:
          'Da. Nakon sušenja i provetravanja prostorije, završne boje su bezbedne za boravak porodice i dece u spavaćim i dnevnim sobama.',
      },
      {
        question: 'Šta ako je buđ nastala zbog curenja sa terase ili krova?',
        answer:
          'Prvo naša visinska ekipa zatvara prodor vode spolja, a zatim unutrašnji tim uklanja buđ i sređuje zid.',
      },
    ],
  },
  {
    path: '/pukotine-na-zidovima-i-plafonima',
    group: 'problem',
    cardSummary:
      'Kako razlikovati sitne pukotine od sušenja i sleganja od većih problema i kako ih trajno armirati mrežicom da se ne vrate posle krečenja.',
    title: 'Pukotine na zidovima i plafonima – sanacija i uzroci | Kety-Anđo',
    description:
      'Sanacija pukotina na zidovima i plafonima u Novom Sadu i Inđiji: razlika između površinskih i konstruktivnih pukotina, bandažiranje i gletovanje bez ponovnog pucanja.',
    eyebrow: 'Rešenje problema · Pukotine u zidu',
    h1: 'Pukotine na zidovima i plafonima – sitne pukotine od sleganja/sušenja vs. ozbiljniji problemi i sanacija',
    intro:
      'Tanke linijske pukotine u novogradnji, linije duž spojeva gipsanih ploča ili šire dijagonalne pukotine u starijim kućama često se pojave iznenada i kvare izgled celog prostora. Ako se pukotina samo zagletuje bez otvaranja i armiranja, vratiće se na istom mestu već prve zime kada proradi grejanje.',
    secondaryIntro:
      'Objašnjavamo kako procenjujemo vrstu pukotine i kako sprovodimo trajnu sanaciju zidova i plafona.',
    imageType: 'interior',
    imageAlt: 'sanacija pukotina na zidovima i plafonima bandaziranjem Novi Sad',
    imageFallbackTitle: 'Pukotine na zidovima i plafonima',
    department: 'gips',
    ctaBoxTitle: 'Imate pukotine na zidovima ili spojevima plafona?',
    ctaBoxText:
      'Pozovite nas za procenu na terenu. Utvrđujemo da li je reč o površinskom sleganju i trajno armiramo spojeve pre gletovanja.',
    sections: [
      {
        heading: 'Sitne pukotine od sleganja i sušenja vs. ozbiljnije pukotine',
        subheading: 'Kada je dovoljna molersko-gipsarska sanacija, a kada oprez',
        paragraphs: [
          'Kod novih zgrada u Novom Sadu i Inđiji tokom prvih par godina prirodno dolazi do blagog sleganja objekta i sušenja materijala, pa nastaju takozvane vlasaste pukotine u gletu i na mestima gde se spajaju betonski zid i pregrada od gips-bloka ili gips-kartona.',
          'Sa druge strane, duboke pukotine koje se stalno šire, prolaze kroz ceo zid, prate stepenast oblik duž cigle ili su praćene teškim zatvaranjem vrata i prozora ukazuju na aktivno sleganje temelja i zahtevaju građevinsku proveru pre kozmetičkog sređivanja.',
        ],
        tipsTitle: 'Najčešći uzroci pukotina koje uspešno saniramo',
        tips: [
          'Spoj različitih materijala (beton i cigla ili gips-blok) bez prethodnog armiranja',
          'Nepravilno bandažirani spojevi spuštenih gipsanih plafona i potkrovlja',
          'Predebeo sloj gleta ili suviše brzo sušenje maltera u toku gradnje',
          'Lokalna oštećenja maltera iznad štokova vrata i prozora',
        ],
      },
      {
        heading: 'Pravilna sanacija: otvaranje, armiranje i elastični spojevi',
        paragraphs: [
          'Pukotinu prvo otvaramo u obliku slova „V“ da bismo uklonili sav trošan materijal i omogućili novoj masi da uđe u dubinu. Nakon otprašivanja i nanošenja prajmera, ispunjavamo kanal kvalitetnom elastičnom ili gipsanom ispunom, utiskujemo bandaž traku (mrežicu od staklenih vlakana ili papirnu traku za gips) i preko nje razvlačimo dve ruke gleta u širokom prelazu.',
          'Na uglovima gde se spajaju zid i plafon često koristimo elastični akrilni silikon koji može da se prekreči, a podnosi mikro-pomeranja zgrade bez pucanja.',
        ],
      },
    ],
    localContextHeading: 'Sanacija pukotina na terenu – Novi Sad, Inđija i okolina',
    localContextText:
      'Brzo i uredno saniramo popucale zidove i plafone u stanovima, kućama i poslovnim prostorima.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/sanacija-pukotina-u-zidu', label: 'Detaljan vodič: Sanacija pukotina u zidu' },
      { to: '/ljustenje-i-opadanje-boje-sa-zida', label: 'Ljuštenje i opadanje boje sa zida' },
      { to: '/gipsarski-radovi-novi-sad', label: 'Gipsarski radovi u Novom Sadu' },
      { to: '/priprema-ostecenih-zidova-pre-krecenja', label: 'Priprema oštećenih zidova pre krečenja' },
    ],
    faqs: [
      {
        question: 'Da li mrežica za bandažiranje garantuje da se pukotina neće vratiti?',
        answer:
          'Kod pukotina nastalih od sušenja maltera, spojeva različitih zidova i gips-kartona pravilno utisnuta mrežica u kvalitetnu masu rešava problem trajno. Kod jakih konstruktivnih pomeranja zgrade najpre mora da se zaustavi samo pomeranje.',
      },
      {
        question: 'Možete li sanirati samo pukotine bez krečenja celog stana?',
        answer:
          'Možemo sanirati samo oštećeni zid ili plafon, s tim da za potpuno nevidljiv prelaz najčešće savetujemo da se ceo taj zid ili plafon prekreči od ugla do ugla.',
      },
      {
        question: 'Zašto pucaju uglovi između zida i spuštenog plafona?',
        answer:
          'Zbog različitog termičkog širenja zida i plafonske konstrukcije. Rešenje je pravilno bandažiranje ili završna elastična akrilna fuga pre krečenja.',
      },
    ],
  },
  {
    path: '/ljustenje-i-opadanje-boje-sa-zida',
    group: 'problem',
    cardSummary:
      'Zašto se boja podiže u listićima i glet otpada u komadima sa zida i plafona, i kako se pravilno skida i obnavlja podloga pre krečenja.',
    title: 'Ljuštenje i opadanje boje ili gleta sa zida – sanacija | Kety-Anđo',
    description:
      'Zašto se ljušti boja i otpada glet sa zida u stanu i kako se trajno sanira (Novi Sad i Inđija): struganje starih slojeva, dubinski prajmer, gletovanje i krečenje.',
    eyebrow: 'Rešenje problema · Podloga i boja',
    h1: 'Ljuštenje i opadanje boje ili gleta sa zida – zašto se dešava i kako se pravilno sanira',
    intro:
      'Krenuli ste u krečenje i odjednom se čitave trake stare boje lepe za valjak, ili su se po zidovima i plafonima pojavili klobuci koji pucaju i otpadaju do golog maltera. Ovo je jedan od najčešćih problema u starijim stanovima u Novom Sadu i kućama u Inđiji, i nikako ga ne treba zataškavati novim slojem boje.',
    secondaryIntro:
      'Saznajte zašto dolazi do odvajanja slojeva i kako pripremamo takve zidove da nova boja čvrsto drži godinama.',
    imageType: 'interior',
    imageAlt: 'ljustenje i opadanje boje sa zida priprema podloge i gletovanje',
    imageFallbackTitle: 'Ljuštenje i opadanje boje sa zida',
    department: 'gips',
    ctaBoxTitle: 'Boja vam se ljušti ili otpada glet pri krečenju?',
    ctaBoxText:
      'Pozovite naše molere da uklone nestabilne slojeve, vežu podlogu dubinskom podlogom i ponovo izravnaju zidove pre krečenja.',
    sections: [
      {
        heading: 'Glavni razlozi zbog kojih se boja i glet odvajaju od zida',
        paragraphs: [
          'Najčešći uzrok u stanovima starijim od dvadeset godina jeste višestruko krečenje preko starih slojeva gašenog kreča ili posnih boja bez pranja i bez nanošenja akrilne podloge. Kada se na slab sloj nanese nova, jaka disperziona ili akrilna boja, ona prilikom sušenja „povuče“ donji sloj i odlepi ga od zida.',
          'Drugi čest razlog je ranije prisustvo vlage ili previše prašine na zidu pre gletovanja, zbog čega glet masa nije ostvarila hemijsku i mehaničku vezu sa malterom.',
        ],
        tipsTitle: 'Znaci da zid mora da se struže pre novog krečenja',
        tips: [
          'Pojava „mehura“ ili nadutih delova boje na dodir',
          'Krunjenje ivica kada prođete špahtlom preko postojeće pukotine',
          'Debeli slojevi stare boje koji se odvajaju čim se nakvase valjkom',
        ],
      },
      {
        heading: 'Kako pravilno saniramo zid sa kog otpada boja',
        paragraphs: [
          'Jedini ispravan put jeste temeljno kvašenje i struganje svih nestabilnih slojeva boje i slabog gleta sve do zdrave, tvrde podloge. Nakon toga zid se pere ili detaljno otprašuje i premazuje dubinskim akrilnim prajmerom koji prodire u malter i učvršćuje ga.',
          'Zatim sledi izravnavanje oštećenih prelaza glet masom u dve ruke, brušenje i završno nanošenje nove podloge i boje. Tako urađen zid više nema „slab sloj“ ispod sebe.',
        ],
      },
    ],
    localContextHeading: 'Struganje, gletovanje i krečenje – Novi Sad, Inđija i okolina',
    localContextText:
      'Kompletno obnavljamo stare zidove i plafone uz zaštitu podova i nameštaja od prašine i strugotina.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/priprema-ostecenih-zidova-pre-krecenja', label: 'Priprema oštećenih zidova pre krečenja' },
      { to: '/molerski-radovi-novi-sad', label: 'Molerski radovi u Novom Sadu' },
      { to: '/fleke-od-vode-na-plafonu', label: 'Fleke od vode na plafonu' },
      { to: '/gletovanje-krecenje-stanova', label: 'Vodič: Mašinsko gletovanje i krečenje' },
    ],
    faqs: [
      {
        question: 'Može li se samo premazati prajmer preko boje koja se već delimično ljušti?',
        answer:
          'Ne. Prajmer učvršćuje podlogu na koju direktno legne, ali ne može da „zalepi“ sloj boje koji je već odvojen od zida. Sve što je labavo mora da se sastruže.',
      },
      {
        question: 'Pravi li struganje zida mnogo nereda u stanu?',
        answer:
          'Pre početka pažljivo pokrivamo podove čvrstim kartonom i najlonom i zatvaramo vrata ka ostalim sobama, pa sav otpad od struganja odmah pakujemo u džakove.',
      },
      {
        question: 'Da li nakon struganja mora kompletno gletovanje zida?',
        answer:
          'U većini slučajeva da, barem na delovima gde se skinuo stari glet ili gde je razlika u nivou zida vidljiva — nakon gletovanja u dve ruke zid izgleda potpuno novo.',
      },
    ],
  },
  {
    path: '/fleke-od-vode-na-plafonu',
    group: 'problem',
    cardSummary:
      'Zašto žute i smeđe fleke od curenja uvek ponovo probijaju kroz običnu belu boju i kojim premazom i postupkom se trajno prekrivaju.',
    title: 'Fleke od vode i curenja na plafonu – sanacija | Kety-Anđo',
    description:
      'Kako prekriti i sanirati žute fleke od vode i curenja na plafonu u Novom Sadu i Inđiji: blokirajući premazi, uklanjanje oštećenja i krečenje bez povratka mrlje.',
    eyebrow: 'Rešenje problema · Fleke na plafonu',
    h1: 'Fleke od vode i curenja na plafonu – kako ih prekriti i sanirati nakon otklanjanja uzroka',
    intro:
      'Rešili ste curenje kod komšije ili na krovu, plafon se osušio, ali je na njemu ostala ružna žuta ili braon fleka sa tamnim rubom. Kada pokušate da je prekrečite običnom poludisperzijom ili disperzijom, čim se boja osuši — žutilo ponovo izbije na površinu.',
    secondaryIntro:
      'To se dešava zato što voda u običnim bojama na vodenoj bazi ponovo rastvara soli i nečistoće iz stare mrlje i izvlači ih na lice plafona. Evo kako ih trajno zatvaramo.',
    imageType: 'interior',
    imageAlt: 'sanacija fleke od vode i curenja na plafonu blokirajucom bojom',
    imageFallbackTitle: 'Fleke od vode na plafonu',
    department: 'gips',
    ctaBoxTitle: 'Ostale su vam fleke na plafonu posle curenja?',
    ctaBoxText:
      'Pozovite nas kada curenje prestane — saniramo nabubreni deo, nanosimo blokator fleka i vraćamo plafon u besprekorno belo stanje.',
    sections: [
      {
        heading: 'Prvi uslov: izvor vode mora biti potpuno zaustavljen i plafon suv',
        paragraphs: [
          'Nijedan blokirajući premaz neće držati ako je u ploči iznad i dalje aktivna voda. Zato najpre proveravamo da li je fleka potpuno suva (i na dodir i vizuelno u centru mrlje) i da je kvar na krovu, terasi ili cevi iznad zaista rešen.',
          'Ako se i dalje javlja novo vlaženje posle kiše, najpre izlazi naša ekipa za sanaciju curenja spolja.',
        ],
      },
      {
        heading: 'Koraci kojima trajno uklanjamo žute fleke od vode',
        subheading: 'Blokada mrlje, izravnavanje i ujednačavanje tona plafona',
        paragraphs: [
          'Najpre špahtlom skidamo eventualno podignute delove boje i gleta na rubu fleke. Zatim nanosimo specijalnu izolacionu (blokirajuću) boju za fleke od vode i nikotina (najčešće na bazi šelaka, akrilnih smola ili rastvarača) koja fizički zatvara prolaz žutim pigmentima.',
          'Kada se izolacioni sloj osuši, oštećeno mesto gletujemo da ne bi ostalo ulegnuće ili rub, fino brusimo i na kraju krečimo ceo plafon u dve ruke kvalitetnom belom bojom radi ujednačene beline pod svim uglovima svetla.',
        ],
        tipsTitle: 'Šta ne treba raditi na fleci od vode',
        tips: [
          'Ne nanositi 4–5 ruku obične poludisperzije — mrlja će opet probiti',
          'Ne krečiti samo fleku na sredini plafona bez blokatora i završnog spajanja tona',
          'Ne ostavljati mekan i nadut gips na plafonu — takav deo se mora zameniti',
        ],
      },
    ],
    localContextHeading: 'Sanacija plafona posle curenja – Novi Sad i Inđija',
    localContextText:
      'Brzo dolazimo da sredimo plafone i zidove posle poplava, prokišnjavanja i kvarova kod komšija.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/curenje-vode-sa-plafona-u-stanu', label: 'Šta uraditi kad curi sa plafona' },
      { to: '/prokisnjavanje-krova-i-terase-stete', label: 'Prokišnjavanje krova i terase' },
      { to: '/gipsarski-radovi-spusteni-plafoni', label: 'Zamena oštećenog gipsanog plafona' },
      { to: '/ljustenje-i-opadanje-boje-sa-zida', label: 'Ljuštenje boje sa zida i plafona' },
    ],
    faqs: [
      {
        question: 'Da li blokirajući premaz rešava i fleke od dima ili kafe?',
        answer:
          'Da, kvalitetne izolacione boje uspešno zatvaraju fleke od vode, nikotina, čađi i masnoća tako da završno krečenje ostaje čisto belo.',
      },
      {
        question: 'Mora li da se kreči ceo plafon ili može samo deo gde je bila fleka?',
        answer:
          'Da bi rezultat bio potpuno ujednačen i bez vidljive „zakrpe“ različite nijanse pod dnevnim svetlom, nakon lokalne sanacije i blokiranja fleke uvek preporučujemo krečenje celog plafona u toj prostoriji.',
      },
      {
        question: 'Šta ako je fleka na spuštenom gipsanom plafonu?',
        answer:
          'Ako je gips-ploča ostala čvrsta i ravna nakon sušenja, blokira se i kreči. Ako je omekšala ili se savila, taj segment se iseca i menja novom pločom.',
      },
    ],
  },
  {
    path: '/curenje-kod-kupatila-i-vertikale',
    group: 'problem',
    cardSummary:
      'Posledice vlaženja zida sa druge strane kupatila, oko vodovodne ili kanalizacione vertikale i kako se zid obnavlja posle vodoinstalatera.',
    title: 'Curenje kod kupatila, cevi ili vertikale – sanacija zidova | Kety-Anđo',
    description:
      'Sanacija zidova posle curenja kupatila, cevi ili vertikale u Novom Sadu i Inđiji: uklanjanje nakvašenog gipsa i maltera, tretman buđi, gletovanje i krečenje.',
    eyebrow: 'Rešenje problema · Zidovi oko kupatila',
    h1: 'Curenje kod kupatila, cevi ili vertikale i posledice na okolne zidove',
    intro:
      'Jedna od najčešćih pojava u stanovima jeste da sa zadnje strane kupatilskog zida — u hodniku, spavaćoj sobi ili kuhinji — boja počne da bubri, glet se kruni u beli prah (šalitra), a lajsna uz parket potamni. Uzrok je najčešće mikro-curenje na odvodnoj cevi, propala silikon-fuga oko tuš kabine ili vlaženje u šahtu vertikale.',
    secondaryIntro:
      'Kada vodoinstalater otkloni kvar na instalaciji ili nakon zamene pločica i fugovanja, naš tim preuzima potpunu obnovu oštećenih zidova u okolnim prostorijama.',
    imageType: 'interior',
    imageAlt: 'sanacija zida posle curenja kod kupatila i vertikale Novi Sad',
    imageFallbackTitle: 'Curenje kod kupatila i vertikale',
    department: 'gips',
    ctaBoxTitle: 'Zid iza kupatila ili oko vertikale se kruni od vlage?',
    ctaBoxText:
      'Nakon zaustavljanja curenja cevi dolazimo da očistimo šalitra i buđ, zakrpimo otvore od štemovanja i sredimo zidove gipsom, gletom i krečenjem.',
    sections: [
      {
        heading: 'Zašto zidovi iza kupatila propadaju i kada voda ne kaplje vidljivo',
        paragraphs: [
          'Malter i cigla upijaju vodu kapilarno: i mala količina vlage iz oštećenog sifona, napukle cevi u zidu ili poroznih fuga u tuš kabini polako putuje kroz zid i izbija na suprotnoj strani u sobi ili hodniku.',
          'Vlaga zatim rastvara soli iz cigle i maltera, što na zidu izgleda kao beli puderasti sloj koji gura boju i glet napolje.',
        ],
        tipsTitle: 'Kako pravilno obnoviti zid posle popravke instalacija',
        tips: [
          'Obavezno ostaviti zid ili otvorenu vertikalu da se potpuno isuši nakon intervencije vodoinstalatera',
          'Obijanje i skidanje sveg nakvašenog i rasutog gleta ili omekšalog gipsa do zdrave osnove',
          'Zatvaranje štemovanih kanala i otvora za reviziju vertikale čvrstim malterom ili vlagootpornim gips-kartonom',
          'Tretman protiv gljivica i korišćenje paropropusnih materijala pri ponovnom gletovanju',
        ],
      },
      {
        heading: 'Zatvaranje otvora oko vodovodne i kanalizacione vertikale',
        paragraphs: [
          'Nakon zamene vertikala u starijim zgradama u Novom Sadu i Inđiji često ostaju veliki razbijeni otvori u hodniku, toaletu ili kuhinji. Naš gipsarski tim profesionalno zatvara instalacione šahtove metalnom potkonstrukcijom i vlagootpornim (zelenim) gips-kartonskim pločama, sa ugradnjom revizionih vratanaca radi budućeg pristupa ventilima i vodomerima.',
        ],
      },
    ],
    localContextHeading: 'Brza sanacija zidova posle radova na cevima – Novi Sad i Inđija',
    localContextText:
      'Sređujemo zidove i plafone u stanovima nakon popravke kupatila, štemovanja cevi ili zamene stambenih vertikala.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/curenje-vode-sa-plafona-u-stanu', label: 'Curenje vode sa plafona u stanu' },
      { to: '/popunjavanje-rupa-u-zidu', label: 'Zatvaranje velikih rupa i štemova u zidu' },
      { to: '/budj-na-zidovima-trajno-uklanjanje', label: 'Uklanjanje buđi sa zidova' },
      { to: '/gipsarski-radovi-novi-sad', label: 'Gipsarski radovi u Novom Sadu' },
    ],
    faqs: [
      {
        question: 'Radite li i zamenu vodovodnih cevi u kupatilu?',
        answer:
          'Mi izvodimo gipsarske, molerske, sanacione i visinske radove. Kada vodoinstalater otkloni kvar na cevi, mi zatvaramo otvore, saniramo šalitra i buđ i vraćamo zidove u prvobitno stanje.',
      },
      {
        question: 'Šta da uradimo sa belim prahom koji izbija na zidu iza tuš kabine?',
        answer:
          'Prvo treba proveriti i zadihtovati silikonske spojeve i fuge u tuš kabini ili cev u zidu. Nakon sušenja, taj sloj se skida do zdravog maltera, zid se tretira i tek onda ponovo obrađuje.',
      },
      {
        question: 'Možete li postaviti reviziona vratanca kada zatvarate vertikalu gipsom?',
        answer:
          'Da, standardno ugrađujemo metalna ili gipsana reviziona vratanca dimenzija potrebnih za lak pristup ventilima i vodomeru.',
      },
    ],
  },
  {
    path: '/vlaga-u-prizemlju-kuce-i-podrumu',
    group: 'problem',
    cardSummary:
      'Šta uzrokuje krunjenje maltera pri dnu zida u prizemlju kuće ili podrumu i kako pripremiti takve zidove bez stalnog otpadanja gleta.',
    title: 'Vlaga i oštećenja zidova u prizemlju kuće ili podrumu | Kety-Anđo',
    description:
      'Sanacija oštećenih zidova od vlage u prizemlju kuće ili podrumu u Novom Sadu, Inđiji i okolini: uklanjanje trošnog maltera, sanacioni slojevi i paropropusno krečenje.',
    eyebrow: 'Rešenje problema · Kuće i prizemlje',
    h1: 'Vlaga i oštećenja zidova u prizemlju ili kući / podrumu',
    intro:
      'U porodičnim kućama i prizemnim lokalima u Novom Sadu, Petrovaradinu, Veterniku, Inđiji i sremskim mestima veoma čest problem jeste otpadanje maltera i boje u donjoj zoni zida, do visine od pola metra do metar iznad poda. Takvi zidovi se ne mogu rešiti običnim gipsanim gletom jer gips upija vlagu iz temelja i ubrzo ponovo propada.',
    secondaryIntro:
      'Objašnjavamo kako prepoznati da li vlaga dolazi iz tla ili sa spoljašnjeg cokla i koje materijale koristimo za sanaciju.',
    imageType: 'building',
    imageAlt: 'sanacija vlage i ostecenja zidova u prizemlju kuce i podrumu',
    imageFallbackTitle: 'Vlaga u prizemlju kuće i podrumu',
    department: 'oba',
    ctaBoxTitle: 'Malter se kruni pri dnu zida u prizemlju ili podrumu?',
    ctaBoxText:
      'Pozovite nas za procenu stanja zidova, oluka i cokle oko kuće kako bismo predložili dugotrajno rešenje bez uzaludnog gletovanja.',
    sections: [
      {
        heading: 'Zašto stradaju zidovi u donjem pojasu kuće i podruma',
        paragraphs: [
          'Dva najčešća uzroka su kapilarno penjanje vlage iz tla kod starijih kuća bez horizontalne hidroizolacije i spoljno podlivanje kišnice niz temelj kada oluk curi direktno uz kuću ili je trotoar nagnut prema zidu.',
          'Zbog toga je pre unutrašnjeg sređivanja uvek korisno pregledati oluke, odvodne cevi i spoj trotoara i cokle kuće — često već popravka oluka i odvođenje kišnice dalje od temelja drastično smanjuje vlaženje podruma i prizemlja.',
        ],
      },
      {
        heading: 'Koji se materijali smeju koristiti umesto običnog gleta',
        subheading: 'Sanacioni malteri i krečne boje umesto gipsa',
        paragraphs: [
          'Obična gipsana glet masa i standardna disperzija stvaraju zatvoren film koji vlaga iz zida gura i obara u velikim krpama. Za zidove u prizemlju i podrumu obijamo sav oštećen malter iznad vidljive granice vlage, čistimo fuge i nanosimo paropropusni sanacioni (makroporozni) malter na bazi cementa i kreča.',
          'Takav malter omogućava preostaloj vlazi da polako isparava u vidu vodene pare bez razaranja zida, a završno se boji isključivo silikatnim ili krečnim paropropusnim bojama.',
        ],
        tipsTitle: 'Praktični saveti za zidove u prizemlju',
        tips: [
          'Proveriti da li horizontalni ili vertikalni oluk izliva vodu uz sam temelj kuće',
          'Ne lepiti stiropor ni obične gipsane ploče direktno preko vlažnog zida',
          'Obezbediti stalno provetravanje podruma ili ugradnju odvlaživača u vlažnim mesecima',
        ],
      },
    ],
    localContextHeading: 'Sanacija kuća i prizemlja – Novi Sad, Inđija i Srem',
    localContextText:
      'Izlazimo na teren u porodične kuće u Novom Sadu, Petrovaradinu, Futogu, Veterniku, Inđiji, Beški i Staroj Pazovi.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/molersko-gipsarski-radovi-indjija', label: 'Završni radovi u Inđiji i okolini' },
      { to: '/radovi-okolina-novog-sada-i-indjije', label: 'Radovi u okolini Novog Sada i Inđije' },
      { to: '/popravka-oluka-na-visini', label: 'Popravka oluka koji podlivaju zid' },
      { to: '/vlaga-i-kondenzacija-na-zidovima', label: 'Vlaga i kondenzacija na zidovima' },
    ],
    faqs: [
      {
        question: 'Sme li se vlažan zid u prizemlju sakriti lepljenjem gips-ploča?',
        answer:
          'Nikako direktno na vlažan zid, jer će gips upiti vlagu i razviti se buđ iza ploča. Gips-karton se eventualno koristi samo uz potpunu prethodnu sanaciju vlage i ventilisanu potkonstrukciju.',
      },
      {
        question: 'Možete li proveriti da li oluk uz kuću pravi problem sa vlagom u prizemlju?',
        answer:
          'Da, naš tim može prvo proveriti i sanirati oluke i opšive da kišnica ne bi natapala zidove i temelj.',
      },
      {
        question: 'Koliko visoko iznad fleke treba obiti stari malter?',
        answer:
          'Pravilo struke je da se oštećen malter skida najmanje 30 do 50 centimetara iznad najviše vidljive linije vlage i soli.',
      },
    ],
  },
  {
    path: '/prokisnjavanje-krova-i-terase-stete',
    group: 'problem',
    cardSummary:
      'Kompletan proces od zaustavljanja prokišnjavanja na krovu, limariji ili terasi na visini, do popravke spuštenih plafona i zidova u stanu.',
    title: 'Prokišnjavanje krova ili terase i štete na plafonima | Kety-Anđo',
    description:
      'Rešavamo i spoljašnji uzrok prokišnjavanja krova ili terase (065 355 8890) i sva unutrašnja oštećenja na plafonima i zidovima (064 959 5795) u Novom Sadu i Inđiji.',
    eyebrow: 'Kompletno rešenje · Spolja i iznutra',
    h1: 'Prokišnjavanje krova ili terasa i oštećenja na plafonima i zidovima',
    intro:
      'Najveća frustracija vlasnika stanova na poslednjem spratu i kuća sa krovnim terasama jeste stalno ponavljanje štete: jedan majstor zamaže terasu odozgo, drugi okreči plafon unutra, a sledeća obilna kiša opet pokaže tamne krugove na istom mestu.',
    secondaryIntro:
      'Kety-Anđo spaja obe ekipe pod istim krovom: naš tim za visinske radove i hidroizolaciju zatvara problem spolja bez skele, a naš gipsarsko-molerski tim obnavlja plafone i zidove iznutra.',
    imageType: 'rope',
    imageAlt: 'prokisnjavanje krova ili terase i ostecenja na plafonima Novi Sad',
    imageFallbackTitle: 'Prokišnjavanje krova i terase',
    department: 'visinski',
    ctaBoxTitle: 'Krov ili terasa prokišnjava i uništava plafon?',
    ctaBoxText:
      'Pozovite prvo naš tim za visinske radove i curenje kako bismo pronašli prodor vode i obezbedili zgradu ili kuću pre unutrašnje sanacije.',
    sections: [
      {
        heading: 'Gde najčešće popuštaju krovovi i terase na objektima',
        paragraphs: [
          'Kod terasa iznad stambenog prostora najkritičnije tačke nisu sama sredina ploče, već spojevi pločica i zida (sokla), slivnici na terasi, pukotine u fugama gde ulazi voda i zimi smrzava, kao i mesta na kojima je pričvršćena ograda.',
          'Kod kosih i ravnih krovova voda najčešće ulazi na dotrajalim opšivima dimnjaka, pokidanoj bitumenskoj membrani duž atike, pomerenom crepu posle jakog vetra i zapušenim ili odvojenim olucima.',
        ],
      },
      {
        heading: 'Faza 1: Trajno zaustavljanje vode spolja (visinski tim)',
        paragraphs: [
          'Pristupamo krovu, atici ili spoljnoj ivici terase alpinističkom tehnikom ili direktno sa krova. Čistimo spojeve, menjamo oštećeni lim i šrafove, zaptivamo dilatacije i nanosimo višeslojnu elastičnu hidroizolaciju sa armirajućom mrežicom na kritičnim prevojima.',
        ],
      },
      {
        heading: 'Faza 2: Obnova plafona i zidova unutra (gips i moleraj)',
        paragraphs: [
          'Po sušenju konstrukcije, naš tim za unutrašnje radove skida napukli glet, menja vlagom deformisane delove spuštenog plafona, tretira zid protiv eventualne buđi, blokira zaostale fleke i vrši kompletno gletovanje i krečenje.',
        ],
      },
    ],
    localContextHeading: 'Hitne intervencije i kompletne sanacije – Novi Sad i Inđija',
    localContextText:
      'Radimo za pojedinačne stanove, kuće i stambene zajednice u Novom Sadu, Inđiji i okolnim mestima.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/prokisnjavanje-krova-i-plafona', label: 'Vodič: Prokišnjavanje krova i plafona' },
      { to: '/sanacija-krova-na-zgradi', label: 'Sanacija krova na zgradi za upravnike' },
      { to: '/sanacija-curenja-krov-fasada', label: 'Sanacija curenja krova, terase i fasade' },
      { to: '/fleke-od-vode-na-plafonu', label: 'Sanacija fleka na plafonu posle curenja' },
    ],
    faqs: [
      {
        question: 'Može li se terasa zaptiti bez lupanja svih keramičkih pločica?',
        answer:
          'U velikom broju slučajeva kada su pločice čvrste i podloga ispod njih nije potpuno propala, moguće je očistiti fuge, sanirati spojeve sa zidom i slivnik te naneti transparentnu ili elastičnu poliuretansku hidroizolaciju direktno preko postojeće površine.',
      },
      {
        question: 'Koliko brzo izlazite kada krov prokišnjava za vreme kišnih perioda?',
        answer:
          'Trudimo se da izađemo u najkraćem mogućem roku na pregled, a samu hidroizolaciju nanosimo čim površina bude suva da bi vezivanje materijala bilo potpuno.',
      },
      {
        question: 'Izdajete li račun ako terasu ili krov plaća stambena zajednica?',
        answer:
          'Da, dostavljamo predmer radova za upravnika i izdajemo uredan račun preko računa stambene zajednice.',
      },
    ],
  },
  {
    path: '/priprema-ostecenih-zidova-pre-krecenja',
    group: 'problem',
    cardSummary:
      'Kompletan redosled sanacije zapuštenih ili oštećenih zidova posle skidanja tapeta, štemovanja, rupa i pukotina — pre gletovanja, gipsa i krečenja.',
    title: 'Priprema i sanacija oštećenih zidova pre krečenja | Kety-Anđo',
    description:
      'Priprema i sanacija oštećenih zidova pre gletovanja, gipsa i krečenja u Novom Sadu i Inđiji: skidanje tapeta i stare boje, krpljenje rupa, prajmer i bandažiranje.',
    eyebrow: 'Rešenje problema · Priprema zidova',
    h1: 'Priprema i sanacija oštećenih zidova pre gletovanja, gipsa i krečenja',
    intro:
      'Kvalitet svakog molerskog ili gipsarskog posla određuje se u prvoj fazi — pre nego što se zamuti prva kanta gleta ili otvori boja. Kada su zidovi puni rupa od starih polica, štemova za nove kablove, ostataka lepka od tapeta ili okrunjenih uglova, brzopleto nanošenje gleta samo maskira slabu podlogu.',
    secondaryIntro:
      'Pravilna priprema garantuje da se novi gips, glet i završna boja čvrsto vežu za zid i ostanu postojani godinama.',
    imageType: 'interior',
    imageAlt: 'priprema i sanacija ostecenih zidova pre gletovanja i krecenja',
    imageFallbackTitle: 'Priprema oštećenih zidova',
    department: 'gips',
    ctaBoxTitle: 'Zidovi su u lošem stanju posle adaptacije ili selidbe?',
    ctaBoxText:
      'Prepustite našem timu kompletnu pripremu zidova od grube sanacije do savršeno glatke površine spremne za krečenje.',
    sections: [
      {
        heading: 'Pravilni koraci pripreme oštećenih zidova pre gletovanja i gipsa',
        subheading: 'Od čišćenja i krpljenja do završne podloge',
        paragraphs: [
          'Prva faza je uklanjanje svega što je slabo: skidanje starih tapeta i ostataka lepka toplom vodom, vađenje starih plastičnih tiplova i eksera, te struganje podignute boje sve do zdravog maltera.',
          'Zatim sledi grubo zatvaranje dubokih štemova od instalacija i većih rupa odgovarajućim gipsanim malterom ili lepkom sa mrežicom (nikako glet masom u debelom sloju, jer ona puca pri sušenju). Na oštećene spoljne ćoškove postavljamo aluminijumske ugaone lajsne za ravne i otporne ivice.',
        ],
        tipsTitle: 'Redosled koji garantuje dugotrajan zid',
        tips: [
          '1. Uklanjanje tapeta, labave boje i prašine sa zidova i plafona',
          '2. Nanošenje dubinskog prajmera koji vezuje sitne čestice i ujednačava upojnost',
          '3. Grubo krpljenje dubokih rupa i ugradnja bandaž mrežice preko pukotina',
          '4. Postavljanje ugaonih lajsni i gletovanje u dve do tri ruke sa finim brušenjem',
          '5. Ponovno podlogovanje pre nanošenja završne boje u dve ruke',
        ],
      },
      {
        heading: 'Kada je isplativije zid obložiti gipsom umesto debelog ravnanja',
        paragraphs: [
          'Ako su zidovi u starim kućama u Novom Sadu ili Inđiji izuzetno krivi, sa otpalim malterom na velikoj površini, često je brže, ravnije i dugoročno sigurnije uraditi takozvano suvo malterisanje — lepljenje gips-kartonskih ploča ili postavljanje profila i obloge, pa tek onda gletovanje spojeva i krečenje.',
        ],
      },
    ],
    localContextHeading: 'Kompletna priprema i završni radovi – Novi Sad i Inđija',
    localContextText:
      'Sređujemo stare stanove, lokale i kuće pre useljenja širom Novog Sada, Inđije i okolnih naselja.',
    areas: DEFAULT_AREAS,
    relatedLinks: [
      { to: '/molerski-radovi-novi-sad', label: 'Molerski radovi u Novom Sadu' },
      { to: '/gipsarski-radovi-novi-sad', label: 'Gipsarski radovi u Novom Sadu' },
      { to: '/popunjavanje-rupa-u-zidu', label: 'Kako popuniti velike rupe u zidu' },
      { to: '/sanacija-pukotina-u-zidu', label: 'Sanacija pukotina u zidu' },
    ],
    faqs: [
      {
        question: 'Šta da radimo ako je lepak od starih tapeta ostao na zidu?',
        answer:
          'Sav lepak od tapeta mora da se dobro natopi i sastruže pre prajmera i gletovanja, jer u suprotnom glet masa preko lepka nabubri i odvaja se.',
      },
      {
        question: 'Koliko košta priprema jako oštećenih zidova u odnosu na obično krečenje?',
        answer:
          'Cena zavisi od obima struganja, količine štemova i toga da li je potrebno grubo ravnanje ili ugradnja ugaonih lajsni. Tačan iznos dajemo odmah nakon besplatnog pregleda zidova.',
      },
      {
        question: 'Možete li raditi odmah nakon električara i vodoinstalatera?',
        answer:
          'Da, upravo tada najčešće preuzimamo prostor — zatvaramo sve štemove, ugrađujemo gips, gletujemo i krečimo ceo prostor.',
      },
    ],
  },
];

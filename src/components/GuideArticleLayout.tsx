import { Link } from 'react-router-dom';
import { Phone, ArrowRight, MapPin, ShieldCheck, BookOpen } from 'lucide-react';
import { SeoHead } from './SeoHead';
import { ResilientImage } from './ResilientImage';
import { ServiceFaqSection, ServiceFaqItem } from './ServiceFaqSection';
import heroRopeAccessImg from '../assets/images/hero_rope_access_1796341434091.jpg';
import buildingFacadeImg from '../assets/images/building_community_facade_1796341435058.jpg';
import interiorGypsumImg from '../assets/images/service_interior_gypsum_1796341435088.jpg';

export interface GuideSectionBlock {
  heading: string;
  subheading?: string;
  paragraphs: string[];
  tipsTitle?: string;
  tips?: string[];
}

export interface GuideRelatedLink {
  to: string;
  label: string;
}

export interface GuidePageConfig {
  path: string;
  group: 'local' | 'problem';
  cardSummary: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  secondaryIntro: string;
  imageType: 'rope' | 'building' | 'interior';
  imageAlt: string;
  imageFallbackTitle: string;
  department: 'visinski' | 'gips' | 'oba';
  ctaBoxTitle: string;
  ctaBoxText: string;
  sections: GuideSectionBlock[];
  localContextHeading: string;
  localContextText: string;
  areas: string[];
  relatedLinks: GuideRelatedLink[];
  faqs: ServiceFaqItem[];
}

const IMAGE_MAP = {
  rope: heroRopeAccessImg,
  building: buildingFacadeImg,
  interior: interiorGypsumImg,
};

export function GuideArticleLayout({ page }: { page: GuidePageConfig }) {
  const isAmberPrimary = page.department === 'visinski';
  const primaryPhoneDisplay = isAmberPrimary ? '065 355 8890' : '064 959 5795';
  const primaryPhoneHref = isAmberPrimary ? 'tel:+381653558890' : 'tel:+381649595795';
  const primaryLabel = isAmberPrimary
    ? 'Visinski radovi i curenje'
    : page.department === 'oba'
    ? 'Gips, moleraj i završni radovi'
    : 'Gipsarski radovi i moleraj';

  return (
    <>
      <SeoHead title={page.title} description={page.description} path={page.path} />

      {/* Hero sekcija */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p
                  className={`text-sm font-bold tracking-wide ${
                    isAmberPrimary ? 'text-amber-700' : 'text-slate-600'
                  }`}
                >
                  {page.eyebrow}
                </p>
                <h1 className="font-display text-[clamp(2.15rem,3.8vw,3.25rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
                  {page.h1}
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed mt-4">
                  {page.intro}
                </p>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-3">
                  {page.secondaryIntro}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    {primaryLabel}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                    {primaryPhoneDisplay}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={primaryPhoneHref}
                    className={`min-h-[54px] px-6 py-3.5 rounded-lg text-white font-bold text-base inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap shrink-0 ${
                      isAmberPrimary
                        ? 'bg-amber-600 hover:bg-amber-700'
                        : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">Pozovite {primaryPhoneDisplay}</span>
                  </a>
                  {page.department === 'oba' && (
                    <a
                      href="tel:+381653558890"
                      className="min-h-[54px] px-5 py-3.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">Visinski: 065 355 8890</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 min-h-[260px]">
              <ResilientImage
                src={IMAGE_MAP[page.imageType]}
                alt={page.imageAlt}
                fallbackTitle={page.imageFallbackTitle}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Glavni sadržaj */}
      <article className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
            {page.sections.map((section, idx) => (
              <section
                key={section.heading}
                className={idx === 0 ? 'space-y-4' : 'space-y-4 pt-8 border-t border-slate-200'}
              >
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {section.heading}
                </h2>
                {section.subheading && (
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-800">
                    {section.subheading}
                  </h3>
                )}
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-base sm:text-lg text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.tips && section.tips.length > 0 && (
                  <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-2.5">
                    {section.tipsTitle && (
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                        {section.tipsTitle}
                      </h3>
                    )}
                    <ul className="space-y-2 text-base text-slate-700">
                      {section.tips.map((tip) => (
                        <li key={tip} className="flex items-start gap-2.5">
                          <span
                            className={`font-bold mt-0.5 ${
                              isAmberPrimary ? 'text-amber-700' : 'text-slate-900'
                            }`}
                            aria-hidden="true"
                          >
                            •
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div
                className={`inline-flex items-center gap-2 text-sm font-bold ${
                  isAmberPrimary ? 'text-amber-700' : 'text-slate-700'
                }`}
              >
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Direktan dogovor i procena</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                {page.ctaBoxTitle}
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                {page.ctaBoxText}
              </p>
              <a
                href={primaryPhoneHref}
                className={`w-full min-h-[54px] px-5 py-3 rounded-lg text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors ${
                  isAmberPrimary
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-slate-900 hover:bg-slate-800'
                }`}
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{primaryPhoneDisplay}</span>
              </a>
              {page.department === 'oba' && (
                <a
                  href="tel:+381653558890"
                  className="w-full min-h-[50px] px-5 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Visinski i curenje: 065 355 8890</span>
                </a>
              )}
              <Link
                to="/kontakt"
                className="w-full min-h-[48px] px-5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 font-bold text-sm inline-flex items-center justify-center"
              >
                Pošaljite upit preko forme
              </Link>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 tracking-wide">
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Povezane stranice</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Korisni vodiči i usluge
              </h3>
              <div className="divide-y divide-slate-100 text-sm font-bold">
                {page.relatedLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="py-3 flex items-center justify-between gap-2 text-slate-800 hover:text-amber-700"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Lokalni kontekst i CTA */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-amber-700">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Terenski izlazak i procena</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {page.localContextHeading}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {page.localContextText}
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              {page.areas.map((area) => (
                <span
                  key={area}
                  className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-sm font-semibold text-slate-800 inline-flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                  <span>{area}</span>
                </span>
              ))}
            </div>
          </div>

          <div
            className={`lg:col-span-5 rounded-xl p-6 sm:p-8 space-y-4 border ${
              isAmberPrimary
                ? 'bg-amber-50 border-amber-200'
                : 'bg-white border-slate-300'
            }`}
          >
            <div className="text-sm font-bold text-slate-700">
              Kety-Anđo <span aria-hidden="true">·</span> Novi Sad, Inđija i okolina
            </div>
            <div className="font-display text-2xl font-extrabold text-slate-900">
              Zakažite izlazak ekipe
            </div>
            <p className="text-base text-slate-700 leading-relaxed">
              Pozovite direktno za savet, pregled na terenu i tačnu ponudu pre početka radova.
            </p>
            <div className="space-y-2.5">
              <a
                href={primaryPhoneHref}
                className={`w-full min-h-[54px] px-5 py-3 rounded-lg text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors ${
                  isAmberPrimary
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-slate-900 hover:bg-slate-800'
                }`}
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{primaryLabel}: {primaryPhoneDisplay}</span>
              </a>
              <Link
                to="/saveti"
                className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 font-bold text-sm inline-flex items-center justify-center gap-1.5"
              >
                <span>Svi saveti i vodiči</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqSection
        heading="Česta pitanja iz prakse"
        items={page.faqs}
        phoneDisplay={primaryPhoneDisplay}
        phoneHref={primaryPhoneHref}
        ctaText="Pozovite za dogovor"
        accent={isAmberPrimary ? 'amber' : 'slate'}
      />
    </>
  );
}

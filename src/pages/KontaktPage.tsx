import { Phone, MapPin, Mail, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ContactForm } from '../components/ContactForm';

export function KontaktPage() {
  return (
    <>
      <SeoHead
        title="Kontakt Kety-Anđo – Novi Sad i Inđija | 065 355 8890 · 064 959 5795"
        description="Kontaktirajte Kety-Anđo za visinske radove i sanaciju curenja (065 355 8890) ili gipsarske radove i moleraj (064 959 5795) u Novom Sadu, Inđiji i okolini."
        path="/kontakt"
      />

      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-amber-700 tracking-wide">
              Novi Sad <span aria-hidden="true">·</span> Inđija <span aria-hidden="true">·</span> Okolina
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-slate-900 mt-3 [text-wrap:balance]">
              Kontaktirajte Kety-Anđo za pouzdano partnerstvo
            </h1>
            <p className="text-lg text-slate-700 leading-relaxed mt-4">
              Klikom na broj telefona na mobilnom uređaju odmah pokrećete poziv, ili pošaljite poruku putem Vibera, WhatsApp-a, mejla ili brze forme ispod.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <a
                href="tel:+381653558890"
                className="flex items-center justify-between p-5 rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors duration-150 min-h-[84px]"
              >
                <div>
                  <div className="text-sm font-semibold text-amber-100">
                    Visinski radovi i sanacija curenja
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums mt-0.5">
                    065 355 8890
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-amber-700/60 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" aria-hidden="true" />
                </div>
              </a>

              <a
                href="tel:+381649595795"
                className="flex items-center justify-between p-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors duration-150 min-h-[84px]"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-300">
                    Gipsarski radovi i moleraj
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums mt-0.5">
                    064 959 5795
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" aria-hidden="true" />
                </div>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="viber://chat?number=%2B381653558890"
                  className="min-h-[52px] px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                  <span>Viber poruka</span>
                </a>
                <a
                  href="https://wa.me/381653558890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-slate-800 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <a
                  href="mailto:djordjezivanovic733@gmail.com"
                  className="flex items-center gap-3 text-base font-semibold text-slate-800 hover:text-amber-700"
                >
                  <Mail className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
                  <span className="truncate">djordjezivanovic733@gmail.com</span>
                </a>

                <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Područje rada: Novi Sad, Inđija i okolina
                    </h2>
                    <p className="text-base text-slate-600 mt-1 leading-relaxed">
                      Novi Sad, Petrovaradin, Sremska Kamenica, Sremski Karlovci, Veternik, Futog, Kać, Temerin, Inđija, Beška, Čortanovci, Maradik, Stara i Nova Pazova, Ruma, Irig i okolna mesta.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

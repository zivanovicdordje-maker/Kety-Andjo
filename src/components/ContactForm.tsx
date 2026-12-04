import { FormEvent, useState } from 'react';
import { CheckCircle2, MessageSquare, Phone } from 'lucide-react';

type ServiceChoice = 'visinski' | 'gips-moleraj';

export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Novi Sad');
  const [service, setService] = useState<ServiceChoice>('visinski');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const targetPhoneNumber =
    service === 'gips-moleraj' ? '+381649595795' : '+381653558890';
  const targetPhoneDisplay =
    service === 'gips-moleraj' ? '064 959 5795' : '065 355 8890';

  const serviceLabel =
    service === 'gips-moleraj'
      ? 'Gips i moleraj (unutrašnji radovi)'
      : 'Visinski radovi (alpinistički pristup)';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s\-/()]/g, '');

    if (name.trim().length < 2) {
      setError('Upišite vaše ime ili naziv zgrade.');
      return;
    }

    if (!/^[+\d]{7,15}$/.test(cleanedPhone)) {
      setError('Upišite ispravan broj telefona.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const smsBody = encodeURIComponent(
    `Pozdrav Kety-Andjo, potrebni su mi: ${serviceLabel}, mesto: ${location}. Kontakt: ${name.trim()} (${phone.trim()}).`
  );

  if (submitted) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Poruka je spremna
            </h3>
            <p className="text-base text-slate-700 mt-2 leading-relaxed">
              Kliknite ispod da odmah pozovete ili pošaljete SMS poruku.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <a
            href={`tel:${targetPhoneNumber}`}
            className="w-full min-h-[56px] px-6 py-4 rounded-xl bg-amber-600 text-white font-bold text-base inline-flex items-center justify-center gap-2.5 hover:bg-amber-700 transition-colors"
          >
            <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Pozovite odmah: {targetPhoneDisplay}</span>
          </a>
          <a
            href={`sms:${targetPhoneNumber}?body=${smsBody}`}
            className="w-full min-h-[56px] px-6 py-4 rounded-xl bg-slate-900 text-white font-bold text-base inline-flex items-center justify-center gap-2.5 hover:bg-slate-800 transition-colors"
          >
            <MessageSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Pošaljite SMS poruku</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 text-sm font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
        >
          Nazad na izmenu
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-display text-2xl font-bold text-slate-900">
          Pošaljite brzi upit za poziv
        </h3>
        <p className="text-base text-slate-600 mt-1">
          Izaberite koje radove želite i kliknite dugme ispod.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="p-4 rounded-lg bg-red-50 border border-red-200 text-base text-red-800 font-semibold"
        >
          {error}
        </div>
      )}

      <div>
        <span className="block text-base font-bold text-slate-900 mb-2">
          1. Izaberite vrstu radova
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setService('visinski')}
            className={`min-h-[56px] p-4 rounded-xl border text-left transition-colors cursor-pointer ${
              service === 'visinski'
                ? 'border-amber-600 bg-amber-50 text-slate-900'
                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
            }`}
          >
            <div className="font-bold text-base">Visinski radovi</div>
            <div className="text-sm text-slate-600 tabular-nums mt-0.5">065 355 8890</div>
          </button>

          <button
            type="button"
            onClick={() => setService('gips-moleraj')}
            className={`min-h-[56px] p-4 rounded-xl border text-left transition-colors cursor-pointer ${
              service === 'gips-moleraj'
                ? 'border-slate-900 bg-slate-100 text-slate-900'
                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
            }`}
          >
            <div className="font-bold text-base">Gips i moleraj</div>
            <div className="text-sm text-slate-600 tabular-nums mt-0.5">064 959 5795</div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="client-name" className="block text-base font-bold text-slate-900 mb-1.5">
            2. Vaše ime
          </label>
          <input
            id="client-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Upišite ime"
            className="w-full min-h-[52px] px-4 py-3 rounded-lg border border-slate-300 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
          />
        </div>

        <div>
          <label htmlFor="client-phone" className="block text-base font-bold text-slate-900 mb-1.5">
            3. Vaš broj telefona
          </label>
          <input
            id="client-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="06X XXX XXXX"
            className="w-full min-h-[52px] px-4 py-3 rounded-lg border border-slate-300 text-base text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-slate-900"
          />
        </div>
      </div>

      <div>
        <label htmlFor="city-area" className="block text-base font-bold text-slate-900 mb-1.5">
          4. Mesto
        </label>
        <select
          id="city-area"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full min-h-[52px] px-4 py-3 rounded-lg border border-slate-300 text-base text-slate-900 bg-white focus:outline-none focus:border-slate-900"
        >
          <option value="Novi Sad">Novi Sad</option>
          <option value="Inđija">Inđija</option>
          <option value="Petrovaradin / Sremska Kamenica">Petrovaradin / Sremska Kamenica</option>
          <option value="Sremski Karlovci / Čortanovci / Beška">Sremski Karlovci / Čortanovci / Beška</option>
          <option value="Veternik / Futog / Kać / Temerin">Veternik / Futog / Kać / Temerin</option>
          <option value="Stara Pazova / Nova Pazova">Stara Pazova / Nova Pazova</option>
          <option value="Ruma / Irig / Maradik">Ruma / Irig / Maradik</option>
          <option value="Okolina">Drugo mesto u okolini</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full min-h-[56px] px-6 py-4 rounded-xl bg-slate-900 text-white font-bold text-base hover:bg-slate-800 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
      >
        Pripremi poziv ili SMS poruku
      </button>
    </form>
  );
}

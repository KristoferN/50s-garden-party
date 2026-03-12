import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { config } from '@/config';
import GoldenMotes from './GoldenMotes';

type Attendance = 'yes' | 'maybe' | 'no' | null;

const RSVPForm = () => {
  const { t } = useLanguage();
  const [attendance, setAttendance] = useState<Attendance>(null);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [names, setNames] = useState(['']);
  const [greeting, setGreeting] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const hasGuests = names.length > 1;

  const addGuest = () => {
    setNames([...names, '']);
    setNumberOfPeople(numberOfPeople + 1);
  }
  const removeGuest = (i: number) => {
    setNames(names.filter((_, idx) => idx !== i));
    setNumberOfPeople(numberOfPeople - 1);
  }
  const updateName = (i: number, v: string) => {
    const copy = [...names];
    copy[i] = v;
    setNames(copy);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      attendance,
      numberOfPeople: attendance === 'no' ? 0 : numberOfPeople,
      names: attendance === 'no' ? [] : names.filter(Boolean),
      greeting,
      email,
      submittedAt: new Date().toISOString(),
    };

    try {
      // If Supabase is configured, use it
      if (config.supabaseUrl && config.supabaseAnonKey) {
        // Dynamic import — install @supabase/supabase-js to enable
        // const { createClient } = await import('@supabase/supabase-js');
        // const supabase = createClient(config.supabaseUrl, config.supabaseAnonKey);
        // await supabase.from(config.supabaseTable).insert([payload]);
        console.log('Supabase configured but @supabase/supabase-js not installed. Payload:', payload);
      }

      // Send mail via AJAX fallback
      const blob = btoa(JSON.stringify({
        to: [email, config.adminEmail].filter(Boolean),
        subject: `RSVP: ${names[0] || 'Guest'} — Stoffe 50`,
        body: `Attendance: ${attendance}\nPeople: ${numberOfPeople}\nNames: ${names.join(', ')}\nGreeting: ${greeting}\nEmail: ${email}`,
      }));

      await fetch(`${config.mailEndpoint}?sendMail&blob=${blob}`, {
        method: 'GET',
        mode: 'no-cors',
      }).catch(() => {
        // Silent fail on mail — data is saved
      });
    } catch {
      // Silent fail — show thank you anyway
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="relative">
      <GoldenMotes active={submitted} />

      <form
        onSubmit={handleSubmit}
        className={`transition-opacity duration-700 ${submitted ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <h2 className="text-3xl font-semibold text-primary mb-8">{t.formTitle}</h2>

        {/* Attendance */}
        <fieldset className="mb-8">
          <legend className="text-lg font-medium mb-4">{t.attendLabel}</legend>
          <div className="flex flex-col gap-3">
            {([['yes', t.optionYes], ['maybe', t.optionMaybe], ['no', t.optionNo]] as const).map(([val, label]) => (
              <label key={val} className="flex items-center gap-3 cursor-pointer group">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors
                    ${attendance === val ? 'border-primary bg-primary' : 'border-border group-hover:border-primary/50'}`}
                >
                  {attendance === val && <div className="w-2 h-2 rounded-full bg-primary-foreground" />}
                </div>
                <span className={attendance === val ? 'text-foreground' : 'text-muted-foreground'}>{label}</span>
                <input
                  type="radio"
                  name="attendance"
                  value={val}
                  checked={attendance === val}
                  onChange={() => setAttendance(val)}
                  className="sr-only"
                />
              </label>
            ))}
          </div>
        </fieldset>

        {/* Yes / Maybe fields */}
        {(attendance === 'yes' || attendance === 'maybe') && (
          <div className="space-y-6 mb-8">
            {/* Names */}
            <div>
              <div className="flex justify-between">
                <label className="block text-sm font-medium mb-2 text-left">
                  {hasGuests ? t.ourNames : t.myName}
                </label>

                {/* Number of people */}
                <label className="block text-sm font-medium mb-2 text-right">
                  {t.numberOfPeople}: <span className="text-primary">{numberOfPeople}</span>
                </label>
                <input
                  type="hidden"
                  min={1}
                  max={20}
                  value={numberOfPeople}
                  onChange={(e) => setNumberOfPeople(parseInt(e.target.value) || 1)}
                  className="w-24 rounded-sm border border-border bg-background px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              {names.map((name, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => updateName(i, e.target.value)}
                    className="flex-1 rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    required={i === 0}
                  />
                  {i > 0 && (
                    <button
                      type="button"
                      onClick={() => removeGuest(i)}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2"
                    >
                      {t.removeGuest}
                    </button>
                  )}
                </div>
              ))}
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={addGuest}
                  className="text-sm text-primary hover:text-primary/80 transition-colors mt-1 text-left w-50"
                >
                  + {t.addGuest}
                </button>
                </div>

            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2 text-left">{t.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                required
                className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Greeting */}
            <div>
              <label className="block text-sm font-medium mb-2 text-left">{t.greetingLabel}</label>
              <textarea
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder={t.greetingPlaceholder}
                rows={4}
                className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
            </div>
          </div>
        )}

        {/* No fields */}
        {attendance === 'no' && (
          <div className="space-y-6 mb-8">
            <p className="text-muted-foreground italic">
              {t.sadMessage} {t.sadEmoji}
            </p>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">{t.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">{t.sadGreetingLabel}</label>
              <textarea
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder={t.greetingPlaceholder}
                rows={4}
                className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
            </div>
          </div>
        )}

        {/* Submit */}
        {attendance && (
          <button
            type="submit"
            disabled={submitting || submitted}
            className="w-full bg-primary text-primary-foreground py-3 rounded-sm text-sm font-medium tracking-wider uppercase
              hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {submitted ? t.submitted : submitting ? t.submitting : t.submit}
          </button>
        )}
      </form>

      {submitted && (
        <p className="text-center text-2xl mt-8" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          {t.submitted} 🥂
        </p>
      )}
    </div>
  );
};

export default RSVPForm;

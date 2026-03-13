import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useLanguage } from '@/contexts/LanguageContext';
import { config } from '@/config';
import { insertRSVP, getRsvpByToken, updateRsvpByToken, getErrorMessage, UPDATE_NO_ROWS } from '@/lib/supabase';

type Attendance = 'yes' | 'maybe' | 'no' | null;

function generateEditToken(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 15)}`;
}

const RSVPForm = () => {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlToken = searchParams.get('token');

  const [attendance, setAttendance] = useState<Attendance>(null);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [names, setNames] = useState(['']);
  const [greeting, setGreeting] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot – ska vara tom
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitErrorDetail, setSubmitErrorDetail] = useState<string | null>(null);
  const [editToken, setEditToken] = useState<string | null>(null);
  const [submittedEditToken, setSubmittedEditToken] = useState<string | null>(null);
  const [loadingEdit, setLoadingEdit] = useState(!!urlToken);
  const fieldsSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (attendance) {
      fieldsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [attendance]);

  useEffect(() => {
    if (!urlToken || !config.supabaseUrl || !config.supabaseAnonKey) {
      setLoadingEdit(false);
      return;
    }
    getRsvpByToken(urlToken).then(({ data, error }) => {
      setLoadingEdit(false);
      if (error || !data) return;
      setEditToken(urlToken);
      setAttendance((data.attendance as Attendance) ?? null);
      setNumberOfPeople(Math.max(1, Number(data.numberOfPeople) ?? 1));
      const n = Array.isArray(data.names) ? data.names : [];
      setNames(n.length > 0 ? n : ['']);
      setGreeting(String(data.greeting ?? ''));
      setEmail(String(data.email ?? ''));
    });
  }, [urlToken]);

  const hasGuests = names.length > 1;

  const closeModalAndResetForm = () => {
    setSubmitted(false);
    setSubmittedEditToken(null);
    setSubmitError(null);
    setEditToken(null);
    setAttendance(null);
    setNumberOfPeople(1);
    setNames(['']);
    setGreeting('');
    setEmail('');
    setWebsite('');
    setSearchParams({});
  };

  const fireConfetti = (color: 'gold' | 'gray') => {
    const gold = ['#d4a853', '#c9a227', '#b8860b', '#daa520', '#e6be8a', '#ff5656', '#ffbfbf'];
    const gray = ['#808080', '#666666', '#4d4d4d', '#333333', '#1a1a1a', '#000000'];
    const fire = (opts: confetti.Options) => confetti({ ...opts, colors: color === 'gold' ? gold : gray });
    fire({ particleCount: 250, spread: 70, origin: { x: 0.5, y: 0.45 }, startVelocity: 28, gravity: 1.2, scalar: 0.9 });
    setTimeout(() => fire({ particleCount: 90, spread: 120, origin: { x: 0.4, y: 0.5 }, startVelocity: 22, gravity: 1.3 }), 120);
    setTimeout(() => fire({ particleCount: 90, spread: 120, origin: { x: 0.6, y: 0.5 }, startVelocity: 22, gravity: 1.3 }), 240);
    // Keep confetti above thank-you modal (z-[100])
    const raiseConfettiZ = () => {
      document.querySelectorAll('body > canvas').forEach((el) => {
        (el as HTMLElement).style.zIndex = '110';
      });
    };
    requestAnimationFrame(raiseConfettiZ);
    setTimeout(raiseConfettiZ, 150);
    setTimeout(raiseConfettiZ, 350);
  };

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
    setSubmitError(null);
    setSubmitErrorDetail(null);

    const submittedAt = new Date().toISOString();
    const payload = {
      attendance: attendance!,
      numberOfPeople: attendance === 'no' ? 0 : numberOfPeople,
      names: attendance === 'no' ? names.filter(Boolean).slice(0, 1) : names.filter(Boolean),
      greeting,
      email,
      submittedAt,
    };

    let saveFailed = false;
    let tokenForEmail = '';

    if (config.supabaseUrl && config.supabaseAnonKey) {
      if (editToken) {
        const result = await updateRsvpByToken(editToken, payload);
        if (result.error) {
          saveFailed = true;
          setSubmitErrorDetail(
            result.message === UPDATE_NO_ROWS ? (t.submitErrorNoRowsUpdated ?? '') : (result.message ?? getErrorMessage(result.error))
          );
        }
      } else {
        const token = generateEditToken();
        tokenForEmail = token;
        const { error } = await insertRSVP({ ...payload, edit_token: token });
        if (error) {
          saveFailed = true;
          setSubmitErrorDetail(getErrorMessage(error));
        }
      }
    }

    if (saveFailed) {
      setSubmitting(false);
      setSubmitError(t.submitError);
      return;
    }

    if (!editToken && config.rsvpMailEndpoint && tokenForEmail) {
      try {
        const editBaseUrl = typeof window !== 'undefined' ? `${window.location.origin}/fest` : '';
        await fetch(config.rsvpMailEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            attendance,
            numberOfPeople: payload.numberOfPeople,
            names: payload.names,
            greeting,
            website,
            editToken: tokenForEmail,
            editBaseUrl,
          }),
        }).catch(() => {});
      } catch {
        // Silent fail on mail
      }
    }

    setSubmitting(false);
    setSubmitted(true);
    if (tokenForEmail) setSubmittedEditToken(tokenForEmail);
    else if (editToken) setSubmittedEditToken(editToken);
    fireConfetti(attendance === 'no' ? 'gray' : 'gold');
  };

  if (loadingEdit) {
    return (
      <div className="relative text-center py-12 text-muted-foreground">
        {t.loadingEdit ?? 'Laddar din anmälan...'}
      </div>
    );
  }

  return (
    <div className="relative" role="presentation">
      {editToken && (
        <p className="text-sm text-muted-foreground mb-4">
          {t.editingExisting ?? 'Du redigerar din anmälan. Spara för att uppdatera.'}
        </p>
      )}
      <form
        onSubmit={handleSubmit}
        className={`transition-opacity duration-700 ${submitted ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <h2 className="text-3xl font-semibold text-primary mb-8">{t.formTitle}</h2>

        {/* Honeypot – hidden from users, bots often fill it */}
        <div className="absolute -left-[9999px] w-1 h-1 overflow-hidden" aria-hidden>
          <label htmlFor="website">Lämna tom</label>
          <input
            id="website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {/* Attendance */}
        <fieldset className="mb-8">
          <div className="flex flex-col gap-3 max-w-sm mx-auto">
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
          <div ref={fieldsSectionRef} className="space-y-6 mb-2">
            {/* Yes fields */}
            {attendance === 'yes' && (
            <>
              <h2 className="text-2xl font-bold">{t.headingYes}</h2>
              <p className="text-center !m-0">{t.introYes}</p>
            </>
          )}
            {/* Maybe fields */}
            {attendance === 'maybe' && (
            <>
              <h2 className="text-2xl font-bold">{t.headingMaybe}</h2>
              <p className="text-center !m-0">{t.introMaybe}</p>
            </>
          )}
            {/* Names */}
            <div>
              <div className="flex justify-between">
                <label className="block text-sm font-medium mb-2 text-left">
                  {attendance === 'maybe' ? t.myName : (hasGuests ? t.ourNames : t.myName)}
                </label>

                {/* Number of people — only when "yes" */}
                {attendance === 'yes' && (
                  <>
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
                  </>
                )}
              </div>
              {(attendance === 'maybe' ? names.slice(0, 1) : names).map((name, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => updateName(i, e.target.value)}
                    className="flex-1 rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    required={i === 0}
                  />
                  {attendance === 'yes' && i > 0 && (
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
              {attendance === 'yes' && (
                <div className="flex justify-between">
                <button
                  type="button"
                  onClick={addGuest}
                  className="text-sm text-primary hover:text-primary/80 transition-colors mt-1 text-left w-50"
                >
                  + {t.addGuest}
                </button>
                </div>
              )}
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
          <div ref={fieldsSectionRef} className="space-y-6 mb-2">
            <h2 className="text-2xl font-bold">{t.headingNo}</h2>
            <p className="!m-0">
              {t.introNoLine1}
              <br />
              {t.introNoLine2Before}<em>{t.optionMaybe.toLowerCase()}</em>{t.introNoLine2After}
            </p>

            {/* Name — same as maybe */}
            <div>
              <label className="block text-sm font-medium mb-2 text-left">{t.myName}</label>
              <input
                type="text"
                value={names[0] ?? ''}
                onChange={(e) => updateName(0, e.target.value)}
                className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2 text-left">{t.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-left">{t.sadGreetingLabel}</label>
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

        {submitError && (
          <div className="text-destructive text-sm mt-2 space-y-1" role="alert">
            <p>{submitError}</p>
            {submitErrorDetail && (
              <p className="text-muted-foreground text-xs font-mono break-all">{submitErrorDetail}</p>
            )}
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
            {submitted ? t.submitted : submitting ? t.submitting : editToken ? t.submitEdit : t.submit}
          </button>
        )}
      </form>

      {submitted &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 flex items-center justify-center p-6 z-[100] isolate"
            aria-modal
            role="dialog"
            aria-labelledby="thank-you-title"
          >
            {/* Backdrop — solid + blur so it's always visible and not affected by parent stacking */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />

            {/* Gold paper card with shimmer */}
            <div className="thank-you-gold relative z-10 max-w-md w-full rounded-lg px-8 py-10 text-center shadow-2xl overflow-hidden">
            <button
              type="button"
              onClick={closeModalAndResetForm}
              className="absolute top-2 right-2 z-[2] w-8 h-8 flex items-center justify-center rounded-full text-amber-900/80 hover:text-amber-900 hover:bg-amber-900/10 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-900/40"
              aria-label={t.thankYouClose}
            >
              <span className="text-xl leading-none" aria-hidden>×</span>
            </button>
            {/* Permanent edge glow */}
            <div className="thank-you-edge absolute inset-0 rounded-lg pointer-events-none" aria-hidden />
            {/* Passing band — quick sweep at irregular intervals */}
            <div className="thank-you-sweep absolute inset-0 rounded-lg pointer-events-none" aria-hidden />
            <div className="relative space-y-4">
              <p id="thank-you-title" className="text-2xl font-semibold text-amber-900" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                {editToken ? t.thankYouHeadingUpdated : attendance === 'yes' ? t.thankYouHeadingYes : attendance === 'maybe' ? t.thankYouHeadingMaybe : t.thankYouHeadingNo}
              </p>
              {editToken && (
                <p className="text-amber-900/90 text-sm font-medium">
                  {t.thankYouUpdated}
                </p>
              )}
              {!editToken && (
                <p className="text-amber-900/90 text-sm leading-relaxed">
                  {t[`thankYouInfo${attendance!.charAt(0).toUpperCase() + attendance!.slice(1)}`]}
                </p>
              )}
              {(submittedEditToken || editToken) && (
                <p className="text-amber-900/90 text-sm leading-relaxed">
                  {t.thankYouEditLinkIntro}{' '}
                  <a
                    href={typeof window !== 'undefined' ? `${window.location.origin}/fest?token=${submittedEditToken || editToken}` : '#'}
                    className="text-amber-900 underline font-medium"
                  >
                    {t.thankYouEditLink}
                  </a>
                </p>
              )}
              {!editToken && attendance === 'yes' && (
                <p className="text-amber-900/90 text-sm leading-relaxed">
                  {t.moreGuestsPrompt}{' '}
                  <button
                    type="button"
                    onClick={closeModalAndResetForm}
                    className="text-black/80 underline"
                  >
                    {t.thankYouSubmitAnother}
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>,
        document.body
        )}
    </div>
  );
};

export default RSVPForm;

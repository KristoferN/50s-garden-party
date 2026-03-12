import LanguageToggle from '@/components/LanguageToggle';
import Countdown from '@/components/Countdown';
import RSVPForm from '@/components/RSVPForm';
import { useLanguage } from '@/contexts/LanguageContext';

const Index = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle />
      <Countdown />

      <main className="mx-auto max-w-[700px] px-6 py-20 pb-32">
        {/* Hero */}
        <section className="text-center mb-20">
          <div className="text-9xl mb-6"><span className="animate-wiggle">{t.heroEmoji}</span></div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-primary leading-tight mb-4">
            <div dangerouslySetInnerHTML={{ __html: t.headline }} />
          </h1>
          <p className="text-xl sm:text-2xl text-foreground font-light mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            {t.subheadline}
          </p>
          <p className="text-lg text-muted-foreground tracking-widest uppercase text-sm">
            {t.location}
          </p>
        </section>

        {/* Decorative line */}
        <div className="flex justify-center mb-20">
          <div className="w-16 h-px bg-primary/40" />
        </div>

        {/* RSVP Form */}
        <section>
          <RSVPForm />
        </section>
      </main>
    </div>
  );
};

export default Index;

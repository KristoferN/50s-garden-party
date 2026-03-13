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
        <section className="text-center mb-10">
          <div className="text-9xl mb-6"><span className="animate-wiggle">{t.heroEmoji}</span></div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary leading-tight mb-4">
            <span className="inline-block scale-x-[-1]">🎉</span> {t.headline}! <span className="inline-block scale-x-[1]">🎉</span>
          </h1>
          <p className="text-xl sm:text-2xl text-foreground font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Den 27/5 fyller jag 50 år! Därför vill jag bjuda in dig till en härlig trädgårdsfest i Bandhagen <strong className="underline font-bold">lördagen den 30/5</strong>!<br /><br />
            Vi börjar kl 15 med familjevänlig atmosfär och fortsätter så länge som vi orkar och vill. 
            Det kommer serveras dryck, tilltugg, lite mat och säkert något att dansa till i härliga vänners sällskap.
            <br /><br />
            Kom som du är, kanske för en stund, kanske hela kvällen!
            <br />
            OSA redan nu, eller senast 16/5, jag hoppas att vi ses! 🥂
            <br /><br />
            <em>PS. Du får självklart ta med dig respektive eller familj, men lägg gärna till deras namn nedan så att vi vet hur många vi planerar för.</em>
          </p>
          <p className="text-muted-foreground tracking-widest uppercase text-sm">
            När? 30/5 kl 15<br />
            Var? {t.location}
          </p>
        </section>

        {/* Decorative line */}
        <div className="flex justify-center mb-10">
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

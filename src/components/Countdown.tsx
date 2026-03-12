import { useEffect, useState } from 'react';
import { config } from '@/config';
import { useLanguage } from '@/contexts/LanguageContext';

const Countdown = () => {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const diff = config.eventDate.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="fixed bg-background/50 backdrop-blur-sm rounded-full p-2 bottom-6 right-6 z-50 text-right" style={{ fontFamily: 'Lato, sans-serif' }}>
      <div className="flex gap-3 text-xs tracking-widest text-muted-foreground">
        <div className="flex flex-col items-center">
          <span className="text-lg font-light text-foreground tabular-nums">{pad(timeLeft.days)}</span>
          <span>{t.days}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-lg font-light text-foreground tabular-nums">{pad(timeLeft.hours)}</span>
          <span>{t.hours}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-lg font-light text-foreground tabular-nums">{pad(timeLeft.minutes)}</span>
          <span>{t.minutes}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-lg font-light text-foreground tabular-nums">{pad(timeLeft.seconds)}</span>
          <span>{t.seconds}</span>
        </div>
      </div>
    </div>
  );
};

export default Countdown;

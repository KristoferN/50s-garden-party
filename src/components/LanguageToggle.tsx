import { useLanguage } from '@/contexts/LanguageContext';

const LanguageToggle = () => {
  const { lang, setLang } = useLanguage();

  // No language toggle at the moment
  return <></>;
  return (
    <div className="fixed top-6 right-6 z-50 flex gap-1 text-sm font-light tracking-wider" style={{ fontFamily: 'Lato, sans-serif' }}>
      <button
        onClick={() => setLang('sv')}
        className={`px-1 transition-colors ${lang === 'sv' ? 'text-foreground font-normal' : 'text-muted-foreground hover:text-foreground'}`}
      >
        SV
      </button>
      <span className="text-muted-foreground">/</span>
      <button
        onClick={() => setLang('en')}
        className={`px-1 transition-colors ${lang === 'en' ? 'text-foreground font-normal' : 'text-muted-foreground hover:text-foreground'}`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageToggle;

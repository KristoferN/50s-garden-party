import { useEffect, useState } from 'react';

interface Mote {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
}

const GoldenMotes = ({ active }: { active: boolean }) => {
  const [motes, setMotes] = useState<Mote[]>([]);

  useEffect(() => {
    if (!active) return;
    const newMotes: Mote[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.8,
      duration: 1.5 + Math.random() * 2,
      size: 3 + Math.random() * 5,
    }));
    setMotes(newMotes);
  }, [active]);

  if (!active || motes.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {motes.map((m) => (
        <div
          key={m.id}
          className="absolute rounded-full"
          style={{
            left: `${m.x}%`,
            bottom: '-10px',
            width: m.size,
            height: m.size,
            background: 'hsl(37 56% 58% / 0.7)',
            animation: `mote-rise ${m.duration}s ease-out ${m.delay}s forwards`,
          }}
        />
      ))}
      <style>{`
        @keyframes mote-rise {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-100vh) scale(0.3); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default GoldenMotes;

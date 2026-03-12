  import { useEffect, useRef, useState } from 'react';

  interface Bubble {
    id: number;
    x: number;
    delay: number;
    duration: number;
    size: number;
  }

  const spawnBubble = (id: number): Bubble => ({
    id,
    x: Math.random() * 100,
    delay: Math.random() * 0.8,
    duration: 1.5 + Math.random() * 2,
    size: 3 + Math.random() * 5,
  });

  const GoldenBubbles = ({ active }: { active: boolean }) => {
    const [Bubbles, setBubbles] = useState<Bubble[]>([]);
    const nextIdRef = useRef(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

    useEffect(() => {
      if (!active) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        timeoutsRef.current.forEach(clearTimeout);
        timeoutsRef.current = [];
        setBubbles([]);
        return;
      }

      const addBubbles = (count: number) => {
        const newBubbles: Bubble[] = Array.from({ length: count }, () => {
          const Bubble = spawnBubble(nextIdRef.current++);
          const removeAt = (Bubble.duration + Bubble.delay + 0.3) * 1000;
          const t = setTimeout(() => {
            timeoutsRef.current = timeoutsRef.current.filter((id) => id !== t);
            setBubbles((prev) => prev.filter((m) => m.id !== Bubble.id));
          }, removeAt);
          timeoutsRef.current.push(t);
          return Bubble;
        });
        setBubbles((prev) => [...prev, ...newBubbles]);
      };

      // Bubbly start
      addBubbles(200);

      intervalRef.current = setInterval(() => {
        addBubbles(10 + Math.floor(Math.random() * 3));
      }, Math.floor(Math.random() * 300) + 600);

      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        timeoutsRef.current.forEach(clearTimeout);
        timeoutsRef.current = [];
      };
    }, [active]);

    if (!active || Bubbles.length === 0) return null;

    return (
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden mx-auto max-w-[700px]">
        {Bubbles.map((m) => (
          <div
            key={m.id}
            className="absolute rounded-full"
            style={{
              left: `${m.x}%`,
              bottom: '-10px',
              width: m.size,
              height: m.size,
              background: 'hsl(37 56% 58% / 0.7)',
              animation: `Bubble-rise ${m.duration}s ease-out ${m.delay}s forwards`,
            }}
          />
        ))}
      </div>
    );
  };

  export default GoldenBubbles;

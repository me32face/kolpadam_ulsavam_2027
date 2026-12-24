import { useEffect } from 'react';

const PETALS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7 + (i % 5) * 4) % 96}%`,
  delay: `${(i % 7) * 0.14}s`,
  duration: `${3.2 + (i % 5) * 0.55}s`,
  size: `${11 + (i % 4) * 4}px`,
  color: i % 3 === 0 ? '#FF8C00' : i % 3 === 1 ? '#F5D061' : '#D92638',
  drift: i % 2 === 0 ? 'petal-left' : 'petal-right',
}));

export default function PetalShower({ active, lang, onDone }) {
  const isMl = lang === 'ml';

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => {
      onDone();
    }, 4800);
    return () => clearTimeout(timer);
  }, [active, onDone]);

  if (!active) return null;

  return (
    <div className="petal-overlay" aria-hidden="true">
      {PETALS.map((p) => (
        <span
          key={p.id}
          className={`petal ${p.drift}`}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
      <div className="blessing-toast" role="status" aria-live="polite">
        <span aria-hidden="true">ॐ</span>
        <span>
          {isMl
            ? 'ഓം ഭദ്രകാളിയേ നമഃ — പുഷ്പാർച്ചന സമർപ്പിച്ചു'
            : 'Om Bhadrakaliye Namah — Pushparchana Offered'}
        </span>
      </div>
    </div>
  );
}

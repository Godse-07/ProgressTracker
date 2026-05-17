import { useEffect, useRef } from 'react';

const COLORS = ['#6366f1','#a78bfa','#a3e635','#fbbf24','#f87171','#38bdf8','#fb923c','#e879f9'];

export default function Confetti({ active, onDone }) {
  const pieces = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    color: COLORS[i % COLORS.length],
    left: Math.random() * 100,
    delay: Math.random() * 1.2,
    size: 6 + Math.random() * 8,
    shape: Math.random() > 0.5 ? '50%' : '2px',
  }));

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(onDone, 3500);
    return () => clearTimeout(t);
  }, [active, onDone]);

  if (!active) return null;

  return (
    <div className="confetti-container">
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            top: '-20px',
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: p.shape,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

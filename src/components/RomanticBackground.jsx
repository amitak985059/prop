import React, { useMemo } from 'react';

export default function RomanticBackground({ intense = false }) {
  const petals = useMemo(() => {
    const count = intense ? 26 : 16;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 11) % 98}%`,
      size: `${11 + ((i * 7) % 12)}px`,
      duration: `${10 + ((i * 5) % 11)}s`,
      delay: `${-((i * 2.3) % 14)}s`,
      drift: `${(i % 2 === 0 ? 1 : -1) * (35 + ((i * 13) % 75))}px`,
      maxOpacity: intense ? 0.72 : 0.45,
    }));
  }, [intense]);

  const risingHearts = useMemo(() => {
    const count = intense ? 18 : 10;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 41 + 8) % 94}%`,
      size: `${12 + ((i * 5) % 14)}px`,
      duration: `${9 + ((i * 3) % 8)}s`,
      delay: `${-((i * 1.9) % 11)}s`,
      sway: `${(i % 2 === 0 ? 1 : -1) * (18 + ((i * 7) % 34))}px`,
    }));
  }, [intense]);

  const sparkles = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      top: `${(i * 29 + 7) % 94}%`,
      left: `${(i * 43 + 5) % 96}%`,
      duration: `${2.8 + (i % 4)}s`,
      delay: `${(i * 0.45) % 4}s`,
    }));
  }, []);

  return (
    <div className="bg-layer" aria-hidden="true">
      <div className="aurora-glow" />
      <div className="bokeh-orb bokeh-1" />
      <div className="bokeh-orb bokeh-2" />
      <div className="bokeh-orb bokeh-3" />

      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle-dot"
          style={{
            top: s.top,
            left: s.left,
            '--duration': s.duration,
            '--delay': s.delay,
          }}
        />
      ))}

      {risingHearts.map((h) => (
        <span
          key={h.id}
          className="rising-heart"
          style={{
            '--left': h.left,
            '--size': h.size,
            '--duration': h.duration,
            '--delay': h.delay,
            '--sway': h.sway,
          }}
        >
          ♥
        </span>
      ))}

      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            '--left': p.left,
            '--size': p.size,
            '--duration': p.duration,
            '--delay': p.delay,
            '--drift': p.drift,
            '--max-opacity': p.maxOpacity,
          }}
        />
      ))}
    </div>
  );
}

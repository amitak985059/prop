import React, { useCallback, useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CalendarHeart,
  Coffee,
  Film,
  Heart,
  Sparkles,
  Sunset,
  Utensils,
} from 'lucide-react';

const DATE_VIBES = [
  {
    id: 'dinner',
    title: 'Candlelit Dinner',
    subtitle: 'Soft lights & delicious food',
    icon: Utensils,
  },
  {
    id: 'coffee',
    title: 'Coffee & Stargazing',
    subtitle: 'Warm cups & midnight talks',
    icon: Coffee,
  },
  {
    id: 'sunset',
    title: 'Sunset Picnic',
    subtitle: 'Golden skies & sweet desserts',
    icon: Sunset,
  },
  {
    id: 'movie',
    title: 'Movie & Gelato',
    subtitle: 'Cozy seats & late-night treats',
    icon: Film,
  },
];

const DAY_OPTIONS = [
  'This Friday Evening',
  'This Saturday Evening',
  'This Sunday Afternoon',
  'Surprise Me!',
];

export default function CelebrationView({ onSparkle }) {
  const [selectedVibe, setSelectedVibe] = useState(DATE_VIBES[0]);
  const [selectedDay, setSelectedDay] = useState(DAY_OPTIONS[0]);

  const fireRomanticConfetti = useCallback(() => {
    const colors = ['#e11d48', '#fb7185', '#fda4af', '#f5d0a9', '#fff1f2'];

    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.62 },
      colors,
      scalar: 1.05,
    });

    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 58,
        origin: { x: 0.08, y: 0.68 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 58,
        origin: { x: 0.92, y: 0.68 },
        colors,
      });
    }, 220);
  }, []);

  useEffect(() => {
    fireRomanticConfetti();
  }, [fireRomanticConfetti]);

  const handleCelebrateMore = () => {
    fireRomanticConfetti();
    onSparkle?.();
  };

  return (
    <main className="romantic-card celebration-card stage-enter">
      <div className="celebration-header">
        <div className="emblem-badge" aria-hidden="true">
          <CalendarHeart size={36} color="#ffe4e6" strokeWidth={1.6} />
        </div>
        <span className="script-accent font-script">She Said Yes!</span>
        <h1 className="invite-title font-serif">
          You just made my whole week.
        </h1>
        <p className="invite-message" style={{ marginBottom: 0 }}>
          I am already counting down the moments until I get to see your smile.
          Pick your favorite vibe below and I will handle every detail.
        </p>
      </div>

      <span className="section-label">Choose Our Date Vibe</span>
      <div className="vibe-grid">
        {DATE_VIBES.map((vibe) => {
          const IconComponent = vibe.icon;
          const isActive = selectedVibe.id === vibe.id;
          return (
            <button
              key={vibe.id}
              type="button"
              className={`vibe-option ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedVibe(vibe)}
            >
              <span className="vibe-icon">
                <IconComponent size={19} />
              </span>
              <span>
                <span className="vibe-title">{vibe.title}</span>
                <span className="vibe-sub">{vibe.subtitle}</span>
              </span>
            </button>
          );
        })}
      </div>

      <span className="section-label">When Works Best?</span>
      <div className="day-pills">
        {DAY_OPTIONS.map((day) => (
          <button
            key={day}
            type="button"
            className={`day-pill ${selectedDay === day ? 'active' : ''}`}
            onClick={() => setSelectedDay(day)}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="keepsake-ticket">
        <div className="keepsake-header">
          <span>Official Date Pass</span>
          <Heart size={15} fill="#fb7185" color="#fb7185" />
          <span>Admit Two</span>
        </div>
        <div className="keepsake-details">
          <p className="keepsake-main font-serif">{selectedVibe.title}</p>
          <p className="keepsake-meta">
            {selectedDay} &bull; Dress code: Your prettiest smile
          </p>
        </div>
      </div>

      <button
        type="button"
        className="btn-secondary-glow"
        onClick={handleCelebrateMore}
      >
        <Sparkles size={17} />
        <span>Shower More Hearts</span>
      </button>
    </main>
  );
}

import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

const BURST_HEARTS = [
  { id: 1, tx: '-72px', ty: '-115px', delay: '0s', scale: 1.05 },
  { id: 2, tx: '-26px', ty: '-140px', delay: '0.07s', scale: 0.9 },
  { id: 3, tx: '24px', ty: '-148px', delay: '0.12s', scale: 1.15 },
  { id: 4, tx: '74px', ty: '-118px', delay: '0.05s', scale: 0.95 },
  { id: 5, tx: '0px', ty: '-165px', delay: '0.15s', scale: 1.25 },
];

export default function EnvelopeIntro({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 860);
  };

  return (
    <div className="envelope-wrapper stage-enter">
      <div>
        <p className="envelope-eyebrow">A Private Note For You</p>
        <h1 className="envelope-heading font-serif">
          Something special awaits inside...
        </h1>
      </div>

      <button
        type="button"
        className={`envelope-stage ${isOpening ? 'opening' : 'floating-idle'}`}
        onClick={handleOpen}
        aria-label="Open romantic invitation envelope"
      >
        {isOpening && (
          <div className="envelope-heart-burst" aria-hidden="true">
            {BURST_HEARTS.map((h) => (
              <span
                key={h.id}
                className="burst-heart"
                style={{
                  '--tx': h.tx,
                  '--ty': h.ty,
                  '--delay': h.delay,
                  '--scale': h.scale,
                }}
              >
                ♥
              </span>
            ))}
          </div>
        )}

        <div className="envelope-body">
          <div className="envelope-letter-peek">
            <span className="font-script" style={{ fontSize: '1.7rem' }}>
              For You
            </span>
            <Heart size={18} fill="#e11d48" color="#e11d48" />
          </div>
          <div className="envelope-pocket" />
          <div className="envelope-bottom-fold" />
          <div className="envelope-flap" />
        </div>
        <div className="wax-seal">
          <Heart size={24} fill="currentColor" />
        </div>
      </button>

      <p className="envelope-hint">
        <Sparkles size={15} color="#f5d0a9" />
        <span>Tap the wax seal to open</span>
        <Sparkles size={15} color="#f5d0a9" />
      </p>
    </div>
  );
}

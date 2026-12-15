import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function EnvelopeIntro({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 780);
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
        className={`envelope-stage ${isOpening ? 'opening' : ''}`}
        onClick={handleOpen}
        aria-label="Open romantic invitation envelope"
      >
        <div className="envelope-body">
          <div className="envelope-letter-peek">
            <span className="font-script" style={{ fontSize: '1.65rem' }}>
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

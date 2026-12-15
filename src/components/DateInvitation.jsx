import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Heart, Sparkles } from 'lucide-react';

const MAX_DODGES = 6;

const NO_BUTTON_LABELS = [
  'No',
  'Are you sure? 🥺',
  'Really sure? 💭',
  'Pretty please? ✨',
  'My heart! 💔',
  'Just one date? 🌹',
];

const ROMANTIC_PLEAS = [
  'I promise good food, warm conversation, and my undivided attention.',
  'Wait—did your cursor just slip? Let me move that out of your way.',
  'Even the universe is gently nudging you toward Yes.',
  'I already have a surprise place in mind just for us...',
  'You are making my heart race, and I have not even picked you up yet.',
  'Almost there... I knew you could not resist forever.',
  'Looks like "No" officially retired. Only one sweet answer remains!',
];

export default function DateInvitation({ onAccept, onDodge }) {
  const [dodgeCount, setDodgeCount] = useState(0);
  const [floatingPos, setFloatingPos] = useState(null);
  const [puffs, setPuffs] = useState([]);

  const yesBtnRef = useRef(null);
  const noBtnRef = useRef(null);
  const lastDodgeTimeRef = useRef(0);

  const isConvertedToYes = dodgeCount >= MAX_DODGES;

  const spawnDodgePuff = useCallback((x, y) => {
    const id = Date.now() + Math.random();
    setPuffs((prev) => [...prev.slice(-5), { id, x, y }]);
    setTimeout(() => {
      setPuffs((prev) => prev.filter((p) => p.id !== id));
    }, 750);
  }, []);

  const computeSafePosition = useCallback((pointerX, pointerY) => {
    const padding = 24;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const noRect = noBtnRef.current?.getBoundingClientRect();
    const btnWidth = noRect ? Math.max(noRect.width, 160) : 175;
    const btnHeight = noRect ? Math.max(noRect.height, 48) : 52;

    const maxX = Math.max(padding, vw - btnWidth - padding);
    const maxY = Math.max(padding, vh - btnHeight - padding);

    const yesRect = yesBtnRef.current?.getBoundingClientRect();

    let bestCandidate = { x: padding, y: padding, score: -1 };

    for (let i = 0; i < 28; i += 1) {
      const x = padding + Math.random() * Math.max(1, maxX - padding);
      const y = padding + Math.random() * Math.max(1, maxY - padding);

      if (yesRect) {
        const margin = 28;
        const overlapsYes =
          x < yesRect.right + margin &&
          x + btnWidth > yesRect.left - margin &&
          y < yesRect.bottom + margin &&
          y + btnHeight > yesRect.top - margin;
        if (overlapsYes) continue;
      }

      const centerX = x + btnWidth / 2;
      const centerY = y + btnHeight / 2;

      const distFromPointer =
        typeof pointerX === 'number' && typeof pointerY === 'number'
          ? Math.hypot(centerX - pointerX, centerY - pointerY)
          : 200;

      if (distFromPointer > bestCandidate.score) {
        bestCandidate = { x, y, score: distFromPointer };
      }

      if (distFromPointer > 170) {
        return { x, y };
      }
    }

    return { x: bestCandidate.x, y: bestCandidate.y };
  }, []);

  const triggerDodge = useCallback(
    (event) => {
      if (isConvertedToYes) return;

      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }

      const now = Date.now();
      if (now - lastDodgeTimeRef.current < 140) return;
      lastDodgeTimeRef.current = now;

      // Spawn a little heart puff right where the No button vanished from
      const currentRect = noBtnRef.current?.getBoundingClientRect();
      if (currentRect) {
        spawnDodgePuff(
          currentRect.left + currentRect.width / 2,
          currentRect.top + currentRect.height / 2
        );
      }

      const nextCount = dodgeCount + 1;
      setDodgeCount(nextCount);
      onDodge?.();

      if (nextCount >= MAX_DODGES) {
        setFloatingPos(null);
        return;
      }

      const pointerX = event?.clientX ?? event?.touches?.[0]?.clientX;
      const pointerY = event?.clientY ?? event?.touches?.[0]?.clientY;

      const nextPos = computeSafePosition(pointerX, pointerY);
      setFloatingPos(nextPos);
    },
    [computeSafePosition, dodgeCount, isConvertedToYes, onDodge, spawnDodgePuff]
  );

  useEffect(() => {
    if (!floatingPos) return undefined;

    const handleResize = () => {
      setFloatingPos((prev) => {
        if (!prev) return null;
        const padding = 20;
        const btnWidth = noBtnRef.current?.offsetWidth || 170;
        const btnHeight = noBtnRef.current?.offsetHeight || 50;
        return {
          x: Math.min(
            Math.max(padding, prev.x),
            Math.max(padding, window.innerWidth - btnWidth - padding)
          ),
          y: Math.min(
            Math.max(padding, prev.y),
            Math.max(padding, window.innerHeight - btnHeight - padding)
          ),
        };
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [floatingPos]);

  const yesScale = 1 + Math.min(dodgeCount, MAX_DODGES) * 0.045;
  const currentNoLabel = isConvertedToYes
    ? 'Yes, obviously! 💖'
    : NO_BUTTON_LABELS[Math.min(dodgeCount, NO_BUTTON_LABELS.length - 1)];
  const currentPlea =
    ROMANTIC_PLEAS[Math.min(dodgeCount, ROMANTIC_PLEAS.length - 1)];

  const handleAcceptClick = () => {
    onAccept(dodgeCount);
  };

  const noButtonElement = (
    <button
      ref={noBtnRef}
      type="button"
      className={`btn-no ${floatingPos ? 'floating' : ''} ${
        isConvertedToYes ? 'converted-yes' : ''
      }`}
      style={
        floatingPos
          ? {
              left: `${floatingPos.x}px`,
              top: `${floatingPos.y}px`,
            }
          : undefined
      }
      onMouseEnter={!isConvertedToYes ? triggerDodge : undefined}
      onPointerEnter={!isConvertedToYes ? triggerDodge : undefined}
      onTouchStart={!isConvertedToYes ? triggerDodge : undefined}
      onFocus={!isConvertedToYes ? triggerDodge : undefined}
      onClick={isConvertedToYes ? handleAcceptClick : triggerDodge}
    >
      {isConvertedToYes && <Heart size={17} fill="currentColor" />}
      <span>{currentNoLabel}</span>
    </button>
  );

  return (
    <main className="romantic-card card-glow-ring stage-enter">
      <div className="emblem-badge" aria-hidden="true">
        <Heart size={36} fill="#fb7185" color="#ffe4e6" strokeWidth={1.6} />
      </div>

      <span className="script-accent font-script">My Dearest,</span>
      <h1 className="invite-title font-serif">
        Will you go on a date with me?
      </h1>

      <p className="invite-message">
        Every moment feels a little warmer and brighter when you are around. Let
        me plan a surprise evening of laughter, sweet stories, and memories made
        just for the two of us.
      </p>

      <div className="plea-banner" aria-live="polite">
        <Sparkles size={15} />
        <span>{currentPlea}</span>
      </div>

      <div className="actions-row">
        <button
          ref={yesBtnRef}
          type="button"
          className="btn-yes"
          style={{ transform: `scale(${yesScale})` }}
          onClick={handleAcceptClick}
        >
          <Heart size={19} fill="currentColor" />
          <span>Yes, I&apos;d love to!</span>
        </button>

        {floatingPos
          ? createPortal(noButtonElement, document.body)
          : noButtonElement}
      </div>

      {puffs.length > 0 &&
        createPortal(
          <>
            {puffs.map((puff) => (
              <span
                key={puff.id}
                className="dodge-puff"
                style={{ left: `${puff.x}px`, top: `${puff.y}px` }}
                aria-hidden="true"
              >
                💕
              </span>
            ))}
          </>,
          document.body
        )}
    </main>
  );
}

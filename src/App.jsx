import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import RomanticBackground from './components/RomanticBackground';
import EnvelopeIntro from './components/EnvelopeIntro';
import DateInvitation from './components/DateInvitation';
import CelebrationView from './components/CelebrationView';
import { playRomanticChime } from './utils/chime';

export default function App() {
  const [stage, setStage] = useState('envelope'); // 'envelope' | 'invite' | 'celebration'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [dodgeCount, setDodgeCount] = useState(0);

  const handleOpenEnvelope = () => {
    if (soundEnabled) playRomanticChime('open');
    setStage('invite');
  };

  const handleDodge = () => {
    if (soundEnabled) playRomanticChime('dodge');
  };

  const handleAccept = (attempts = 0) => {
    setDodgeCount(attempts);
    if (soundEnabled) playRomanticChime('celebrate');
    setStage('celebration');
  };

  const handleSparkle = () => {
    if (soundEnabled) playRomanticChime('celebrate');
  };

  return (
    <div className="app-shell">
      <RomanticBackground intense={stage === 'celebration'} />

      <button
        type="button"
        className="sound-toggle"
        onClick={() => setSoundEnabled((prev) => !prev)}
        aria-label={soundEnabled ? 'Mute gentle chimes' : 'Enable gentle chimes'}
        title={soundEnabled ? 'Mute gentle chimes' : 'Enable gentle chimes'}
      >
        {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>

      {stage === 'envelope' && <EnvelopeIntro onOpen={handleOpenEnvelope} />}

      {stage === 'invite' && (
        <DateInvitation onAccept={handleAccept} onDodge={handleDodge} />
      )}

      {stage === 'celebration' && (
        <CelebrationView dodgeCount={dodgeCount} onSparkle={handleSparkle} />
      )}
    </div>
  );
}

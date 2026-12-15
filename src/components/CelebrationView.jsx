import React, { useCallback, useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CalendarHeart,
  Check,
  Clock,
  Copy,
  Heart,
  MapPin,
  MessageCircleHeart,
  Send,
  Share2,
  Sparkles,
} from 'lucide-react';
import { INVITE_CONFIG } from '../config';

const DAY_PRESETS = ['This Friday', 'This Saturday', 'This Sunday', 'Pick a Date'];
const TIME_PRESETS = ['5:30 PM', '6:30 PM', '7:30 PM', '8:30 PM', 'Custom Time'];

function formatDateReadable(isoDate) {
  if (!isoDate) return 'A Day Soon';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

function formatTime12Hour(time24) {
  if (!time24) return '7:30 PM';
  const [hourStr, minStr] = time24.split(':');
  const hourNum = Number(hourStr);
  if (Number.isNaN(hourNum)) return time24;
  const period = hourNum >= 12 ? 'PM' : 'AM';
  const hour12 = hourNum % 12 || 12;
  return `${hour12}:${minStr || '00'} ${period}`;
}

export default function CelebrationView({ dodgeCount = 0, onSparkle }) {
  const [selectedDayPreset, setSelectedDayPreset] = useState(DAY_PRESETS[0]);
  const [customDate, setCustomDate] = useState('');
  const [selectedTimePreset, setSelectedTimePreset] = useState(TIME_PRESETS[2]);
  const [customTime, setCustomTime] = useState('19:30');
  const [sweetNote, setSweetNote] = useState('');

  const [copied, setCopied] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState('idle'); // 'idle' | 'sending' | 'sent'

  const resolvedDay =
    selectedDayPreset === 'Pick a Date'
      ? formatDateReadable(customDate)
      : selectedDayPreset;

  const resolvedTime =
    selectedTimePreset === 'Custom Time'
      ? formatTime12Hour(customTime)
      : selectedTimePreset;

  const summaryMessage = useMemo(() => {
    const lines = [
      'I said YES to our date! 💕',
      `📅 Day: ${resolvedDay}`,
      `⏰ Time: ${resolvedTime}`,
      '📍 Place: Your surprise! ✨',
    ];
    if (sweetNote.trim()) {
      lines.push(`💌 Note: ${sweetNote.trim()}`);
    }
    if (dodgeCount > 0) {
      lines.push(
        `(P.S. I tried clicking "No" ${dodgeCount} ${
          dodgeCount === 1 ? 'time' : 'times'
        }, haha 😄)`
      );
    }
    return lines.join('\n');
  }, [dodgeCount, resolvedDay, resolvedTime, sweetNote]);

  const fireRomanticConfetti = useCallback(() => {
    const colors = ['#e11d48', '#fb7185', '#fda4af', '#f5d0a9', '#fff1f2'];

    confetti({
      particleCount: 95,
      spread: 80,
      origin: { y: 0.6 },
      colors,
      scalar: 1.08,
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 60,
        origin: { x: 0.06, y: 0.68 },
        colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 60,
        origin: { x: 0.94, y: 0.68 },
        colors,
      });
    }, 240);
  }, []);

  useEffect(() => {
    fireRomanticConfetti();
  }, [fireRomanticConfetti]);

  const sendToWebhookIfConfigured = useCallback(async () => {
    if (!INVITE_CONFIG.webhookUrl) return;
    try {
      setWebhookStatus('sending');
      await fetch(INVITE_CONFIG.webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          accepted: true,
          day: resolvedDay,
          time: resolvedTime,
          note: sweetNote.trim() || '(none)',
          noAttempts: dodgeCount,
          submittedAt: new Date().toISOString(),
        }),
      });
      setWebhookStatus('sent');
    } catch {
      setWebhookStatus('idle');
    }
  }, [dodgeCount, resolvedDay, resolvedTime, sweetNote]);

  const handleSendWhatsApp = () => {
    sendToWebhookIfConfigured();
    fireRomanticConfetti();
    onSparkle?.();

    const encoded = encodeURIComponent(summaryMessage);
    const cleanedNumber = (INVITE_CONFIG.whatsappNumber || '').replace(/\D/g, '');
    const waUrl = cleanedNumber
      ? `https://wa.me/${cleanedNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyAnswer = async () => {
    sendToWebhookIfConfigured();
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback copy method
      const textarea = document.createElement('textarea');
      textarea.value = summaryMessage;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleNativeShare = async () => {
    sendToWebhookIfConfigured();
    if (!navigator.share) {
      handleCopyAnswer();
      return;
    }
    try {
      await navigator.share({
        title: 'I said YES! 💕',
        text: summaryMessage,
      });
    } catch {
      // User cancelled share dialog
    }
  };

  const handleCelebrateMore = () => {
    fireRomanticConfetti();
    onSparkle?.();
  };

  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <main className="romantic-card celebration-card card-glow-ring stage-enter">
      <div className="celebration-header">
        <div className="emblem-badge" aria-hidden="true">
          <CalendarHeart size={36} color="#ffe4e6" strokeWidth={1.6} />
        </div>
        <span className="script-accent font-script">She Said Yes!</span>
        <h1 className="invite-title font-serif">
          You just made my whole week.
        </h1>
        <p className="invite-message" style={{ marginBottom: 0 }}>
          Just tell me which day and time work best for you—leave the place to
          me, I&apos;m planning a special surprise just for us.
        </p>
      </div>

      {/* Day Picker */}
      <div className="picker-block">
        <span className="section-label">1. Pick a Day</span>
        <div className="day-pills">
          {DAY_PRESETS.map((day) => (
            <button
              key={day}
              type="button"
              className={`day-pill ${selectedDayPreset === day ? 'active' : ''}`}
              onClick={() => setSelectedDayPreset(day)}
            >
              {day}
            </button>
          ))}
        </div>
        {selectedDayPreset === 'Pick a Date' && (
          <div className="custom-input-wrap">
            <input
              type="date"
              className="romantic-input"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              aria-label="Choose a specific date"
            />
          </div>
        )}
      </div>

      {/* Time Picker */}
      <div className="picker-block">
        <span className="section-label">2. Pick a Time</span>
        <div className="day-pills">
          {TIME_PRESETS.map((timeSlot) => (
            <button
              key={timeSlot}
              type="button"
              className={`day-pill ${
                selectedTimePreset === timeSlot ? 'active' : ''
              }`}
              onClick={() => setSelectedTimePreset(timeSlot)}
            >
              <Clock size={13} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {timeSlot}
            </button>
          ))}
        </div>
        {selectedTimePreset === 'Custom Time' && (
          <div className="custom-input-wrap">
            <input
              type="time"
              className="romantic-input"
              value={customTime}
              onChange={(e) => setCustomTime(e.target.value)}
              aria-label="Choose a specific time"
            />
          </div>
        )}
      </div>

      {/* Optional Note */}
      <div className="picker-block">
        <span className="section-label">3. Anything Else? (Optional)</span>
        <input
          type="text"
          className="romantic-input full-width"
          placeholder="e.g. Pick me up at 7, or a song you love..."
          value={sweetNote}
          maxLength={120}
          onChange={(e) => setSweetNote(e.target.value)}
        />
      </div>

      {/* Official Date Pass */}
      <div className="keepsake-ticket ticket-shimmer">
        <div className="keepsake-header">
          <span>Official Date Pass</span>
          <Heart size={15} fill="#fb7185" color="#fb7185" />
          <span>Admit Two</span>
        </div>
        <div className="keepsake-details">
          <p className="keepsake-main font-serif">
            {resolvedDay} &bull; {resolvedTime}
          </p>
          <p className="keepsake-location">
            <MapPin size={14} />
            <span>{INVITE_CONFIG.locationMessage}</span>
          </p>
          {sweetNote.trim() && (
            <p className="keepsake-note">&ldquo;{sweetNote.trim()}&rdquo;</p>
          )}
        </div>
      </div>

      {/* Send Selection to Him */}
      <div className="send-section">
        <p className="send-caption">
          Tap below so I know the exact day &amp; time you picked:
        </p>

        <div className="send-actions">
          <button
            type="button"
            className="btn-yes btn-send-primary"
            onClick={handleSendWhatsApp}
          >
            <MessageCircleHeart size={19} />
            <span>Send to Me on WhatsApp</span>
          </button>

          <div className="send-secondary-row">
            <button
              type="button"
              className="btn-secondary-glow"
              onClick={handleCopyAnswer}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Copied! Paste & Send 💕' : 'Copy My Answer'}</span>
            </button>

            {supportsNativeShare && (
              <button
                type="button"
                className="btn-secondary-glow"
                onClick={handleNativeShare}
              >
                <Share2 size={16} />
                <span>Share</span>
              </button>
            )}

            <button
              type="button"
              className="btn-secondary-glow"
              onClick={handleCelebrateMore}
              title="Shower more hearts"
            >
              <Sparkles size={16} />
              <span>More Hearts</span>
            </button>
          </div>
        </div>

        {webhookStatus === 'sent' && (
          <p className="webhook-confirmed">
            <Send size={13} />
            <span>Your date &amp; time were sent to him automatically!</span>
          </p>
        )}
      </div>
    </main>
  );
}

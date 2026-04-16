// InterventionCard.jsx
import React, { useState, useEffect } from 'react';

const urgencyColors = {
  high:   '#FF3D5A',
  medium: '#FFB800',
  low:    '#00F5A0',
};

export default function InterventionCard({ intervention, onDismiss, onAccept }) {
  const [accepted, setAccepted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [sendPaused, setSendPaused] = useState(false);
  const [pauseCount, setPauseCount] = useState(3);
  const color = urgencyColors[intervention.urgency];

  // Handle the pause_send action for Compose Mode
  useEffect(() => {
    if (accepted && intervention.action === 'pause_send') {
      setSendPaused(true);
      setPauseCount(3);
      const interval = setInterval(() => {
        setPauseCount(p => {
          if (p <= 1) { clearInterval(interval); setSendPaused(false); return 0; }
          return p - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [accepted, intervention.action]);

  if (dismissed) return null;

  const handleAccept = () => {
    setAccepted(true);
    if (intervention.action !== 'pause_send') {
      setTimeout(() => {
        setDismissed(true);
        onAccept && onAccept(intervention.id);
      }, 1500);
    } else {
      setTimeout(() => {
        setDismissed(true);
        onAccept && onAccept(intervention.id);
      }, 4000);
    }
  };

  return (
    <div style={{
      background: `linear-gradient(135deg, ${color}12, ${color}05)`,
      border: `1px solid ${color}30`,
      borderRadius: 14,
      padding: '16px 18px',
      marginBottom: 10,
      transition: 'opacity 0.3s ease',
      opacity: accepted ? 0.6 : 1,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: `${color}20`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          color,
          fontFamily: "'Space Mono'",
          flexShrink: 0,
        }}>
          {intervention.icon}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color }}>
              {intervention.title}
            </span>
            <span style={{
              fontFamily: "'Space Mono'",
              fontSize: 9,
              color,
              opacity: 0.6,
              background: `${color}15`,
              padding: '2px 6px',
              borderRadius: 4,
            }}>
              {intervention.duration}
            </span>
          </div>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: 'rgba(255,255,255,0.5)',
            margin: 0,
            lineHeight: 1.5,
          }}>
            {intervention.desc}
          </p>
        </div>
      </div>

      {!accepted && (
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button
            onClick={handleAccept}
            style={{
              flex: 1,
              padding: '8px',
              background: `${color}20`,
              border: `1px solid ${color}50`,
              borderRadius: 8,
              color,
              fontFamily: "'Space Mono'",
              fontSize: 11,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            INITIATE
          </button>
          <button
            onClick={() => { setDismissed(true); onDismiss && onDismiss(intervention.id); }}
            style={{
              padding: '8px 14px',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              color: 'rgba(255,255,255,0.25)',
              fontFamily: "'Space Mono'",
              fontSize: 11,
              cursor: 'pointer',
            }}
          >
            SKIP
          </button>
        </div>
      )}

      {accepted && intervention.action === 'pause_send' && sendPaused && (
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            fontFamily: "'Space Mono'",
            fontSize: 22,
            fontWeight: 700,
            color,
            minWidth: 28,
          }}>
            {pauseCount}
          </div>
          <div style={{
            flex: 1,
            height: 3,
            background: 'rgba(255,255,255,0.08)',
            borderRadius: 2,
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${(pauseCount / 3) * 100}%`,
              height: '100%',
              background: color,
              borderRadius: 2,
              transition: 'width 0.9s ease',
            }} />
          </div>
          <div style={{ fontFamily: "'Space Mono'", fontSize: 10, color, opacity: 0.6 }}>SEND PAUSED</div>
        </div>
      )}

      {accepted && (!sendPaused || intervention.action !== 'pause_send') && (
        <div style={{
          marginTop: 12,
          textAlign: 'center',
          fontFamily: "'Space Mono'",
          fontSize: 11,
          color,
        }}>
          ◆ PROTOCOL INITIATED
        </div>
      )}
    </div>
  );
}

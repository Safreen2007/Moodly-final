// InterventionCard.jsx
import React, { useState, useEffect, useRef } from 'react';

const urgencyColors = {
  high:   '#FF3D5A',
  medium: '#FFB800',
  low:    '#00F5A0',
};

export default function InterventionCard({ intervention, onDismiss, onAccept }) {
  const [accepted, setAccepted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [sendPaused, setSendPaused] = useState(false);
  const [pauseCount, setPauseCount] = useState(7); // Updated from 3 to 7
  const color = urgencyColors[intervention.urgency];
  
  const timerRef = useRef(null);

  // Handle the pause_send action for Compose Mode with useEffect cleanup
  useEffect(() => {
    if (accepted && intervention.action === 'pause_send') {
      setSendPaused(true);
      setPauseCount(7); // Updated from 3 to 7

      timerRef.current = setInterval(() => {
        setPauseCount(p => {
          if (p <= 1) { 
            clearInterval(timerRef.current); 
            setSendPaused(false); 
            return 0; 
          }
          return p - 1;
        });
      }, 1000);
      
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [accepted, intervention.action]);

  // Clean-up timeout refs
  const acceptTimeoutRef = useRef(null);
  useEffect(() => {
    return () => {
      if (acceptTimeoutRef.current) clearTimeout(acceptTimeoutRef.current);
    }
  }, []);

  if (dismissed) return null;

  const handleAccept = () => {
    setAccepted(true);
    // Updated timers to 7000ms
    if (intervention.action !== 'pause_send') {
      acceptTimeoutRef.current = setTimeout(() => {
        setDismissed(true);
        onAccept && onAccept(intervention.id);
      }, 7000);
    } else {
      acceptTimeoutRef.current = setTimeout(() => {
        setDismissed(true);
        onAccept && onAccept(intervention.id);
      }, 7000);
    }
  };

  return (
    <div style={{
      background: `linear-gradient(135deg, ${color}15, ${color}05)`,
      border: `1px solid ${color}40`,
      borderRadius: 14,
      padding: '16px 18px',
      marginBottom: 10,
      transition: 'opacity 0.3s ease',
      opacity: accepted ? 0.6 : 1,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: `${color}25`,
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
              opacity: 0.8,
              background: `${color}20`,
              padding: '2px 6px',
              borderRadius: 4,
            }}>
              7s {/* All durations are 7s now based on prompt */}
            </span>
          </div>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: 'var(--text)',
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
              background: `${color}25`,
              border: `1px solid ${color}60`,
              borderRadius: 8,
              color,
              fontFamily: "'Space Mono'",
              fontSize: 11,
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontWeight: 'bold'
            }}
          >
            INITIATE
          </button>
          <button
            onClick={() => { setDismissed(true); onDismiss && onDismiss(intervention.id); }}
            style={{
              padding: '8px 14px',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 8,
              color: 'var(--text)',
              fontFamily: "'Space Mono'",
              fontSize: 11,
              cursor: 'pointer',
              transition: 'all 0.2s',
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
            height: 4,
            background: 'var(--border)',
            borderRadius: 2,
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${(pauseCount / 7) * 100}%`,
              height: '100%',
              background: color,
              borderRadius: 2,
              transition: 'width 1s linear',
            }} />
          </div>
          <div style={{ fontFamily: "'Space Mono'", fontSize: 10, color, opacity: 0.8, fontWeight: 'bold' }}>SEND PAUSED</div>
        </div>
      )}

      {accepted && (!sendPaused || intervention.action !== 'pause_send') && (
        <div style={{
          marginTop: 12,
          textAlign: 'center',
          fontFamily: "'Space Mono'",
          fontSize: 11,
          color,
          fontWeight: 'bold'
        }}>
          ◆ PROTOCOL INITIATED (7s)
        </div>
      )}
    </div>
  );
}

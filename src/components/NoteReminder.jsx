import React from 'react';

export default function NoteReminder({ note, isVisible }) {
  if (!isVisible || !note) return null;

  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(255, 61, 90, 0.1), rgba(255, 61, 90, 0.02))',
      border: '1px solid rgba(255, 61, 90, 0.3)',
      borderRadius: '14px',
      padding: '20px',
      marginBottom: '16px',
      animation: 'pulseGlow 2s infinite alternate',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <span style={{ fontSize: '18px' }}>📌</span>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', fontWeight: 'bold', color: '#FF3D5A', letterSpacing: '0.05em' }}>
          PERSONAL REMINDER
        </span>
      </div>
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '15px',
        color: 'var(--text-h)',
        margin: 0,
        lineHeight: 1.5,
        fontStyle: 'italic'
      }}>
        "{note}"
      </p>
      <style>{`
        @keyframes pulseGlow {
          from { box-shadow: 0 0 0px rgba(255, 61, 90, 0); }
          to { box-shadow: 0 0 15px rgba(255, 61, 90, 0.15); }
        }
      `}</style>
    </div>
  );
}

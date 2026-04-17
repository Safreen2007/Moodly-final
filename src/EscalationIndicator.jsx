// EscalationIndicator.jsx
import React from 'react';
import { getEscalationState, computeEscalationScore } from './CognitiveDriftEngine';

export default function EscalationIndicator({ signals }) {
  const state = getEscalationState(signals);
  const score = computeEscalationScore(signals);

  return (
    <div style={{
      background: `var(--code-bg)`,
      border: `1px solid var(--border)`,
      borderRadius: '16px',
      padding: '20px 24px',
      marginBottom: '16px',
      transition: 'border-color 0.3s'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '11px',
          letterSpacing: '0.15em',
          color: 'var(--text)',
          textTransform: 'uppercase',
          fontWeight: 'bold'
        }}>
          Escalation State
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '24px',
            fontWeight: 'bold',
            color: state.color,
          }}>
            {score}
          </span>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '12px',
            fontWeight: 'bold',
            color: '#16171d',
            background: state.color,
            padding: '4px 8px',
            borderRadius: '6px',
            letterSpacing: '0.05em',
          }}>
            {state.level}
          </span>
        </div>
      </div>

      <div style={{
        position: 'relative',
        height: '10px',
        background: 'var(--border)',
        borderRadius: '5px',
        marginBottom: '16px',
      }}>
        {/* Active gradient fill */}
        <div style={{
          width: `${score}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #00F5A0 0%, #FFB800 50%, #FF3D5A 100%)',
          borderRadius: '5px',
          transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: `0 0 12px ${state.color}80`
        }} />
        
        {/* Dot indicator */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: `${score}%`,
          transform: 'translate(-50%, -50%)',
          width: '14px',
          height: '14px',
          background: 'var(--bg)',
          border: `3px solid ${state.color}`,
          borderRadius: '50%',
          transition: 'left 0.4s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.4s',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2), inset 0 0 0 2px var(--bg)'
        }} />
      </div>

      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '13px',
        color: 'var(--text)',
        marginBottom: '12px'
      }}>
        {state.desc}
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        {[
          { label: 'Calm',   color: '#00F5A0', range: '0–30'  },
          { label: 'Rising', color: '#FFB800', range: '30–70' },
          { label: 'High',   color: '#FF3D5A', range: '70+'   },
        ].map(({ label, color, range }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ 
              width: '6px', 
              height: '6px', 
              borderRadius: '50%', 
              background: color, 
              opacity: state.level === label.toUpperCase() ? 1 : 0.2,
              transition: 'opacity 0.3s'
            }} />
            <span style={{ 
              fontFamily: "'DM Sans', sans-serif", 
              fontSize: '12px', 
              color: state.level === label.toUpperCase() ? color : 'var(--text)',
              fontWeight: state.level === label.toUpperCase() ? 'bold' : 'normal',
              transition: 'color 0.3s'
            }}>
              {label} ({range})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

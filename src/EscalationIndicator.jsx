// EscalationIndicator.jsx
import React, { useEffect, useRef } from 'react';
import { getEscalationState, computeEscalationScore } from './CognitiveDriftEngine';

export default function EscalationIndicator({ signals }) {
  const state = getEscalationState(signals);
  const score = computeEscalationScore(signals);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // track
    ctx.beginPath();
    ctx.roundRect(0, H / 2 - 3, W, 6, 3);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fill();

    // fill
    const fillW = (score / 100) * W;
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0,    '#00F5A0');
    grad.addColorStop(0.45, '#FFB800');
    grad.addColorStop(1,    '#FF3D5A');
    ctx.beginPath();
    ctx.roundRect(0, H / 2 - 3, fillW, 6, 3);
    ctx.fillStyle = grad;
    ctx.fill();

    // cursor dot
    ctx.beginPath();
    ctx.arc(fillW, H / 2, 7, 0, Math.PI * 2);
    ctx.fillStyle = state.color;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(fillW, H / 2, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#080C14';
    ctx.fill();
  }, [score, state]);

  return (
    <div style={{
      background: `${state.color}10`,
      border: `1px solid ${state.color}30`,
      borderRadius: 14,
      padding: '14px 18px',
      marginBottom: 12,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.18em',
          color: 'rgba(255,255,255,0.3)',
          textTransform: 'uppercase',
        }}>
          Escalation State
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 18,
            fontWeight: 700,
            color: state.color,
          }}>
            {score}
          </span>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            fontWeight: 700,
            color: state.color,
            background: `${state.color}18`,
            padding: '3px 8px',
            borderRadius: 5,
            letterSpacing: '0.1em',
          }}>
            {state.level}
          </span>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={300}
        height={20}
        style={{ width: '100%', display: 'block', marginBottom: 8 }}
      />

      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 12,
        color: 'rgba(255,255,255,0.35)',
      }}>
        {state.desc}
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
        {[
          { label: 'Calm',   color: '#00F5A0', range: '0–30'  },
          { label: 'Rising', color: '#FFB800', range: '30–70' },
          { label: 'High',   color: '#FF3D5A', range: '70+'   },
        ].map(({ label, color, range }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: color, opacity: state.level === label.toUpperCase() ? 1 : 0.3 }} />
            <span style={{ fontFamily: "'DM Sans'", fontSize: 11, color: state.level === label.toUpperCase() ? color : 'rgba(255,255,255,0.2)' }}>
              {label} {range}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

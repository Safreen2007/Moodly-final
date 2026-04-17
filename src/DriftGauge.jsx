// DriftGauge.jsx
import React from 'react';
import { getDriftState } from './CognitiveDriftEngine';

export default function DriftGauge({ score }) {
  const state = getDriftState(score);
  
  // SVG dimensions & calculations
  const radius = 80;
  const stroke = 18;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * Math.PI;
  // Map score (0-100) to stroke-dashoffset (circumference to 0)
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* Redesigned Gauge Graphic */}
      <div style={{ position: 'relative', width: 200, height: 100, overflow: 'hidden' }}>
        <svg
          height={100}
          width={200}
          style={{ position: 'absolute', bottom: 0, left: 10 }}
        >
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00F5A0" />
              <stop offset="45%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#FF3D5A" />
            </linearGradient>
          </defs>
          
          {/* Background Track Arc */}
          <path
            d={`M ${stroke} 100 A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${180 - stroke} 100`}
            fill="transparent"
            stroke="var(--border)"
            strokeWidth={stroke}
            strokeLinecap="round"
          />

          {/* Active Gradient Arc */}
          <path
            d={`M ${stroke} 100 A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${180 - stroke} 100`}
            fill="transparent"
            stroke="url(#gaugeGradient)"
            strokeWidth={stroke}
            strokeLinecap="round"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: strokeDashoffset,
              transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </svg>
      </div>

      {/* Numeric Score moved OUTSIDE the gauge */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '16px' }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '48px',
          fontWeight: 700,
          color: state.color,
          lineHeight: 1,
          transition: 'color 0.8s ease'
        }}>
          {score}
        </div>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '12px',
          color: 'var(--text)',
          marginTop: '6px',
          letterSpacing: '0.15em',
          fontWeight: 'bold'
        }}>
          DRIFT SCORE
        </div>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '14px',
          fontWeight: 700,
          background: `${state.color}15`,
          color: state.color,
          padding: '4px 12px',
          borderRadius: '8px',
          marginTop: '12px',
          letterSpacing: '0.05em'
        }}>
          {state.label}
        </div>
      </div>
    </div>
  );
}

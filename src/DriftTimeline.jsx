// DriftTimeline.jsx
import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { getDriftState } from './CognitiveDriftEngine';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const score = payload[0].value;
  const state = getDriftState(score);
  return (
    <div style={{
      background: '#0F1520',
      border: `1px solid ${state.color}40`,
      borderRadius: 8,
      padding: '8px 12px',
    }}>
      <div style={{ fontFamily: "'Space Mono'", fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{label}</div>
      <div style={{ fontFamily: "'Space Mono'", fontSize: 16, fontWeight: 700, color: state.color }}>{score}</div>
      <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: state.color, opacity: 0.8 }}>{state.label}</div>
    </div>
  );
};

export default function DriftTimeline({ data, currentScore }) {
  const filteredData = data.filter((_, i) => i % 2 === 0 || i === data.length - 1);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 16,
      padding: '20px 16px 12px',
    }}>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 11,
        letterSpacing: '0.15em',
        color: 'rgba(255,255,255,0.3)',
        marginBottom: 16,
        paddingLeft: 8,
        textTransform: 'uppercase',
      }}>Drift Timeline — 24h</div>

      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={filteredData} margin={{ top: 5, right: 8, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id="driftGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FFB800" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#FFB800" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis
            dataKey="label"
            tick={{ fontFamily: "'Space Mono'", fontSize: 9, fill: 'rgba(255,255,255,0.2)' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontFamily: "'Space Mono'", fontSize: 9, fill: 'rgba(255,255,255,0.2)' }}
            tickLine={false}
            axisLine={false}
            ticks={[0, 30, 70, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={30} stroke="#00F5A040" strokeDasharray="4 4" />
          <ReferenceLine y={70} stroke="#FF3D5A40" strokeDasharray="4 4" />
          <Area
            type="monotone"
            dataKey="score"
            stroke="#FFB800"
            strokeWidth={2}
            fill="url(#driftGrad)"
            dot={false}
            activeDot={{ r: 4, fill: '#FFB800', stroke: '#080C14', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div style={{ display: 'flex', gap: 16, paddingLeft: 8, marginTop: 8 }}>
        {[
          { color: '#00F5A0', label: 'Stable (0–30)' },
          { color: '#FFB800', label: 'Drifting (30–70)' },
          { color: '#FF3D5A', label: 'Critical (70+)' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: color }} />
            <span style={{ fontFamily: "'DM Sans'", fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

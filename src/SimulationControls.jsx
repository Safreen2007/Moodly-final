// SimulationControls.jsx
import React, { useState, useEffect, useRef } from 'react';

const SCENARIOS = [
  {
    id: 'normal',
    label: 'Normal',
    icon: '◆',
    color: '#00F5A0',
    desc: 'Baseline cognitive state',
    signals: {
      typingSpeedVariance: 0.15,
      errorRate: 0.12,
      appSwitchFreq: 0.20,
      sessionFragmentation: 0.18,
      lateNightActivity: 0.05,
      focusSessionLength: 0.85,
      emotionalIntensity: 0.10,
      messageVolatility: 0.08,
      capsLockUsage: 0.05,
      typingBurstSpeed: 0.12,
      pauseCollapse: 0.08,
      backspaceSpike: 0.10,
    },
  },
  {
    id: 'drifting',
    label: 'Drifting',
    icon: '◈',
    color: '#FFB800',
    desc: 'Cognitive load rising',
    signals: {
      typingSpeedVariance: 0.52,
      errorRate: 0.55,
      appSwitchFreq: 0.60,
      sessionFragmentation: 0.58,
      lateNightActivity: 0.45,
      focusSessionLength: 0.42,
      emotionalIntensity: 0.40,
      messageVolatility: 0.38,
      capsLockUsage: 0.30,
      typingBurstSpeed: 0.45,
      pauseCollapse: 0.42,
      backspaceSpike: 0.35,
    },
  },
  {
    id: 'critical',
    label: 'Critical',
    icon: '◉',
    color: '#FF3D5A',
    desc: 'Intervention required',
    signals: {
      typingSpeedVariance: 0.85,
      errorRate: 0.82,
      appSwitchFreq: 0.88,
      sessionFragmentation: 0.80,
      lateNightActivity: 0.90,
      focusSessionLength: 0.15,
      emotionalIntensity: 0.30,
      messageVolatility: 0.25,
      capsLockUsage: 0.20,
      typingBurstSpeed: 0.28,
      pauseCollapse: 0.22,
      backspaceSpike: 0.18,
    },
  },
  {
    id: 'recovering',
    label: 'Recovery',
    icon: '◌',
    color: '#00B4D8',
    desc: 'Post-intervention recovery',
    signals: {
      typingSpeedVariance: 0.28,
      errorRate: 0.22,
      appSwitchFreq: 0.30,
      sessionFragmentation: 0.25,
      lateNightActivity: 0.10,
      focusSessionLength: 0.70,
      emotionalIntensity: 0.15,
      messageVolatility: 0.12,
      capsLockUsage: 0.08,
      typingBurstSpeed: 0.18,
      pauseCollapse: 0.10,
      backspaceSpike: 0.14,
    },
  },
  {
    id: 'escalation',
    label: 'Escalation',
    icon: '◬',
    color: '#FF3D5A',
    desc: 'Communication drift detected',
    signals: {
      typingSpeedVariance: 0.45,
      errorRate: 0.40,
      appSwitchFreq: 0.38,
      sessionFragmentation: 0.35,
      lateNightActivity: 0.30,
      focusSessionLength: 0.55,
      emotionalIntensity: 0.85,
      messageVolatility: 0.75,
      capsLockUsage: 0.80,
      typingBurstSpeed: 0.90,
      pauseCollapse: 0.85,
      backspaceSpike: 0.70,
    },
  },
];

export { SCENARIOS };

export default function SimulationControls({ onScenarioChange, currentScenario }) {
  const [autoPlay, setAutoPlay] = useState(false);
  const autoRef = useRef(null);
  const stepRef = useRef(0);

  useEffect(() => {
    if (autoPlay) {
      autoRef.current = setInterval(() => {
        const next = SCENARIOS[stepRef.current % SCENARIOS.length];
        onScenarioChange(next);
        stepRef.current++;
      }, 3000);
    } else {
      clearInterval(autoRef.current);
    }
    return () => clearInterval(autoRef.current);
  }, [autoPlay, onScenarioChange]);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 16,
      padding: '20px 24px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          letterSpacing: '0.15em',
          color: 'rgba(255,255,255,0.3)',
          textTransform: 'uppercase',
        }}>
          Simulation Mode
        </div>
        <button
          onClick={() => setAutoPlay(p => !p)}
          style={{
            padding: '5px 12px',
            background: autoPlay ? 'rgba(0,245,160,0.15)' : 'rgba(255,255,255,0.05)',
            border: `1px solid ${autoPlay ? '#00F5A040' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: 6,
            color: autoPlay ? '#00F5A0' : 'rgba(255,255,255,0.3)',
            fontFamily: "'Space Mono'",
            fontSize: 10,
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          {autoPlay ? '◼ STOP' : '▶ AUTO'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {SCENARIOS.map(scenario => (
          <button
            key={scenario.id}
            onClick={() => onScenarioChange(scenario)}
            style={{
              padding: '12px',
              background: currentScenario?.id === scenario.id
                ? `${scenario.color}18`
                : 'rgba(255,255,255,0.03)',
              border: `1px solid ${currentScenario?.id === scenario.id
                ? scenario.color + '50'
                : 'rgba(255,255,255,0.07)'}`,
              borderRadius: 10,
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.25s ease',
            }}
          >
            <div style={{ fontFamily: "'Space Mono'", fontSize: 13, color: scenario.color, marginBottom: 4 }}>
              {scenario.icon} {scenario.label}
            </div>
            <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
              {scenario.desc}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// SignalPanel.jsx
import React from 'react';
import { SIGNAL_LABELS, ESCALATION_SIGNAL_LABELS } from './CognitiveDriftEngine';

const styles = {
  panel: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16,
    padding: '20px 24px',
  },
  sectionTitle: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    letterSpacing: '0.15em',
    color: 'rgba(255,255,255,0.3)',
    textTransform: 'uppercase',
    marginBottom: 18,
  },
  subTitle: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.18em',
    color: 'rgba(255,255,255,0.18)',
    textTransform: 'uppercase',
    marginTop: 20,
    marginBottom: 14,
    paddingTop: 14,
    borderTop: '1px solid rgba(255,255,255,0.05)',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 14,
    gap: 12,
  },
  label: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
    width: 160,
    flexShrink: 0,
  },
  track: {
    flex: 1,
    height: 5,
    background: 'rgba(255,255,255,0.07)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  val: {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
    width: 36,
    textAlign: 'right',
  },
};

function getBarColor(value) {
  if (value < 0.35) return '#00F5A0';
  if (value < 0.65) return '#FFB800';
  return '#FF3D5A';
}

function SignalRow({ label, value }) {
  const color = getBarColor(value);
  return (
    <div style={styles.row}>
      <div style={styles.label}>{label}</div>
      <div style={styles.track}>
        <div style={{
          width: `${Math.round(value * 100)}%`,
          height: '100%',
          background: color,
          borderRadius: 3,
          transition: 'width 0.6s ease',
        }} />
      </div>
      <div style={styles.val}>{Math.round(value * 100)}</div>
    </div>
  );
}

export default function SignalPanel({ signals }) {
  const driftKeys = Object.keys(SIGNAL_LABELS);
  const escalationKeys = Object.keys(ESCALATION_SIGNAL_LABELS);

  return (
    <div style={styles.panel}>
      {/* ── Cognitive Drift Signals ── */}
      <div style={styles.sectionTitle}>Behavioral Signals</div>
      {driftKeys.map(key => {
        const raw = key === 'focusSessionLength' ? signals[key] ?? 1 : signals[key] ?? 0;
        const displayVal = key === 'focusSessionLength' ? 1 - raw : raw;
        return <SignalRow key={key} label={SIGNAL_LABELS[key]} value={displayVal} />;
      })}

      {/* ── Communication / Escalation Signals ── */}
      <div style={styles.subTitle}>Communication Signals</div>
      {escalationKeys.map(key => {
        const value = signals[key] ?? 0;
        return <SignalRow key={key} label={ESCALATION_SIGNAL_LABELS[key]} value={value} />;
      })}
    </div>
  );
}

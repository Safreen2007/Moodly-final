// App.js — Moodly main shell with Escalation layer
import React, { useState, useCallback } from 'react';
import DriftGauge from './DriftGauge';
import SignalPanel from './SignalPanel';
import DriftTimeline from './DriftTimeline';
import InterventionCard from './InterventionCard';
import SimulationControls, { SCENARIOS } from './SimulationControls';
import CohortDashboard from './CohortDashboard';
import EscalationIndicator from './EscalationIndicator';
import {
  computeDriftScore,
  generateInterventions,
  generateDriftTimeline,
  generateEscalationInterventions,
} from './CognitiveDriftEngine';

const TABS = ['Individual', 'Cohort'];

export default function App() {
  const [tab, setTab] = useState('Individual');
  const [scenario, setScenario] = useState(SCENARIOS[0]);
  const signals = scenario.signals;
  const driftScore = computeDriftScore(signals);
  const timeline = generateDriftTimeline(driftScore);
  const driftInterventions = generateInterventions(driftScore, signals);
  const escalationInterventions = generateEscalationInterventions(signals);

  // merge — escalation cards come first when escalation scenario is active
  const allInterventions = scenario.id === 'escalation'
    ? [...escalationInterventions, ...driftInterventions]
    : [...driftInterventions, ...escalationInterventions];

  const handleScenario = useCallback((s) => setScenario(s), []);

  return (
    <div style={{
      background: '#080C14',
      minHeight: '100vh',
      fontFamily: "'DM Sans', sans-serif",
      color: '#fff',
    }}>
      {/* Header */}
      <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: "'Space Mono'", fontSize: 16, fontWeight: 700, color: '#00F5A0' }}>◈</span>
          <span style={{ fontFamily: "'Space Mono'", fontSize: 14, fontWeight: 700, letterSpacing: '0.05em' }}>MOODLY</span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '6px 16px',
                background: tab === t ? 'rgba(0,245,160,0.12)' : 'transparent',
                border: `1px solid ${tab === t ? '#00F5A040' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: 8,
                color: tab === t ? '#00F5A0' : 'rgba(255,255,255,0.35)',
                fontFamily: "'Space Mono'",
                fontSize: 11,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>

        {tab === 'Individual' && (
          <>
            {/* Gauge */}
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16,
              padding: '24px',
            }}>
              <DriftGauge score={driftScore} />
            </div>

            {/* Escalation Indicator */}
            <EscalationIndicator signals={signals} />

            {/* Interventions — drift + escalation merged */}
            {allInterventions.length > 0 && (
              <div>
                {allInterventions.map(iv => (
                  <InterventionCard
                    key={iv.id}
                    intervention={iv}
                    onAccept={(id) => console.log('accepted', id)}
                    onDismiss={(id) => console.log('dismissed', id)}
                  />
                ))}
              </div>
            )}

            {/* Timeline */}
            <DriftTimeline data={timeline} currentScore={driftScore} />

            {/* Signal Panel — now shows both drift + escalation signals */}
            <SignalPanel signals={signals} />
          </>
        )}

        {tab === 'Cohort' && <CohortDashboard />}

        {/* Simulation Controls — always visible */}
        <SimulationControls onScenarioChange={handleScenario} currentScenario={scenario} />

        {/* Privacy note */}
        <div style={{
          fontFamily: "'DM Sans'",
          fontSize: 11,
          color: 'rgba(255,255,255,0.18)',
          textAlign: 'center',
          padding: '8px 0 4px',
        }}>
          All signal processing is on-device. Only your drift score — a single number — is ever transmitted.
        </div>
      </div>
    </div>
  );
}

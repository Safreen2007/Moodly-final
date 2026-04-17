// App.js — Moodly main shell with Escalation layer
import React, { useState, useCallback, useEffect } from 'react';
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
  computeEscalationScore,
  getEscalationState
} from './CognitiveDriftEngine';

import { useAuth } from './contexts/AuthContext';
import { useProfile } from './contexts/ProfileContext';
import { useNote } from './contexts/NoteContext';
import { useNotification } from './contexts/NotificationContext';
import AuthScreen from './components/AuthScreen';
import ThemeToggle from './components/ThemeToggle';
import ProfileSwitcher from './components/ProfileSwitcher';
import NoteModal from './components/NoteModal';
import NoteReminder from './components/NoteReminder';
import ToastContainer from './components/ToastContainer';
import MoodlyLogo from './components/MoodlyLogo';

const TABS = ['Individual', 'Cohort'];

export default function App() {
  const { isAuthenticated, logout } = useAuth();
  const { activeProfile } = useProfile();
  const { hasSetNote, note } = useNote();
  const { addNotification } = useNotification();
  
  const [tab, setTab] = useState('Individual');
  const [scenario, setScenario] = useState(SCENARIOS[0]);

  // Use dynamic active profile properties
  const signals = scenario.signals;
  // Apply a mock efficiency/focus modifier based on profile for demonstration
  const profileModifier = activeProfile ? (100 - activeProfile.metrics.efficiency) / 100 : 0;
  
  const driftScore = Math.min(100, Math.max(0, computeDriftScore(signals) + profileModifier * 20));
  const escalationScore = computeEscalationScore(signals);

  const timeline = generateDriftTimeline(driftScore);
  const driftInterventions = generateInterventions(driftScore, signals);
  const escalationInterventions = generateEscalationInterventions(signals);

  const allInterventions = scenario.id === 'escalation'
    ? [...escalationInterventions, ...driftInterventions]
    : [...driftInterventions, ...escalationInterventions];

  // Watch for escalation score boundaries to trigger Notifications
  useEffect(() => {
    if (!isAuthenticated || !hasSetNote) return;

    if (escalationScore >= 70) {
      addNotification({ 
        title: 'Critical Escalation', 
        message: 'High conflict probability detected.', 
        type: 'critical' 
      });
    } else if (escalationScore >= 30) {
      addNotification({ 
        title: 'Escalation Detected', 
        message: 'Communication intensity is rising.', 
        type: 'warning' 
      });
    }
  }, [escalationScore, addNotification, isAuthenticated, hasSetNote]);

  const handleScenario = useCallback((s) => setScenario(s), []);

  if (!isAuthenticated) return <AuthScreen />;
  if (!hasSetNote) return <NoteModal />;

  return (
    <div style={{
      background: 'var(--bg)',
      minHeight: '100vh',
      fontFamily: "'DM Sans', sans-serif",
      color: 'var(--text-h)',
      transition: 'background 0.3s, color 0.3s'
    }}>
      <ToastContainer />
      
      {/* Header */}
      <div style={{
        borderBottom: '1px solid var(--border)',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <MoodlyLogo size="small" showText={false} />
          <span style={{ fontFamily: "'Space Mono'", fontSize: 16, fontWeight: 700, color: activeProfile?.accentColor || 'var(--accent)' }}>◈</span>
          <span style={{ fontFamily: "'Space Mono'", fontSize: 14, fontWeight: 700, letterSpacing: '0.05em' }}>MOODLY</span>
        </div>
        
        <div style={{ display: 'flex', gap: 6, flex: 1, justifyContent: 'center' }}>
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '6px 16px',
                background: tab === t ? 'var(--accent-bg)' : 'transparent',
                border: `1px solid ${tab === t ? 'var(--accent-border)' : 'transparent'}`,
                borderRadius: 8,
                color: tab === t ? 'var(--accent)' : 'var(--text)',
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

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button 
            onClick={() => localStorage.removeItem('hasSetNote') || window.location.reload()}
            style={{ 
              background: 'transparent', border: '1px solid var(--border)', borderRadius: '8px',
              padding: '6px 12px', color: 'var(--text)', cursor: 'pointer', fontSize: '12px',
              fontFamily: "'Space Mono'"
            }}
            title="Edit your personal note"
          >
            EDIT NOTE
          </button>
          <ThemeToggle />
          <ProfileSwitcher />
          <button 
            onClick={logout}
            style={{ 
              background: 'transparent', border: '1px solid var(--border)', borderRadius: '8px',
              padding: '6px 12px', color: 'var(--text)', cursor: 'pointer', fontSize: '12px',
              fontFamily: "'Space Mono'"
            }}>
            LOGOUT
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Personal Note Reminder - Shows up when escalation is High */}
        <NoteReminder note={note} isVisible={escalationScore >= 70} />

        {/* Profile Recommendation Banner */}
        {activeProfile && (
          <div style={{
            background: 'var(--code-bg)',
            border: '1px solid var(--border)',
            borderLeft: `4px solid ${activeProfile.accentColor}`,
            padding: '12px 16px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ fontSize: '20px' }}>💡</span>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text)', fontWeight: 'bold' }}>AI Recommendation for {activeProfile.name}</div>
              <div style={{ fontSize: '14px', color: 'var(--text-h)' }}>{activeProfile.recommendation}</div>
            </div>
          </div>
        )}

        {tab === 'Individual' && (
          <>
            <div style={{
              background: 'var(--code-bg)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              padding: '24px',
            }}>
              <DriftGauge score={driftScore} />
            </div>

            <EscalationIndicator signals={signals} />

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

            <DriftTimeline data={timeline} currentScore={driftScore} />
            <SignalPanel signals={signals} />
          </>
        )}

        {tab === 'Cohort' && <CohortDashboard />}
        <SimulationControls onScenarioChange={handleScenario} currentScenario={scenario} />

        <div style={{
          fontFamily: "'DM Sans'",
          fontSize: 11,
          color: 'var(--text)',
          textAlign: 'center',
          padding: '8px 0 4px',
        }}>
          All signal processing is on-device. Only your drift score — a single number — is ever transmitted.
        </div>
      </div>
    </div>
  );
}

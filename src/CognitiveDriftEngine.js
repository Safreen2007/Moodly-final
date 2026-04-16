// CognitiveDriftEngine.js
// Core behavioral analysis engine for Moodly

export const DRIFT_STATES = {
  STABLE: { label: 'STABLE', range: [0, 30], color: '#00F5A0', bg: 'rgba(0,245,160,0.08)', desc: 'Performing optimally' },
  DRIFTING: { label: 'DRIFTING', range: [30, 70], color: '#FFB800', bg: 'rgba(255,184,0,0.08)', desc: 'Cognitive load rising' },
  CRITICAL: { label: 'CRITICAL', range: [70, 100], color: '#FF3D5A', bg: 'rgba(255,61,90,0.08)', desc: 'Intervention recommended' },
};

export function getDriftState(score) {
  if (score < 30) return DRIFT_STATES.STABLE;
  if (score < 70) return DRIFT_STATES.DRIFTING;
  return DRIFT_STATES.CRITICAL;
}

export function computeDriftScore(signals) {
  const {
    typingSpeedVariance = 0,
    errorRate = 0,
    appSwitchFreq = 0,
    sessionFragmentation = 0,
    lateNightActivity = 0,
    focusSessionLength = 1,
  } = signals;

  const weights = {
    typingSpeedVariance: 0.20,
    errorRate: 0.20,
    appSwitchFreq: 0.18,
    sessionFragmentation: 0.18,
    lateNightActivity: 0.14,
    focusSessionLength: 0.10,
  };

  const raw =
    typingSpeedVariance * weights.typingSpeedVariance +
    errorRate * weights.errorRate +
    appSwitchFreq * weights.appSwitchFreq +
    sessionFragmentation * weights.sessionFragmentation +
    lateNightActivity * weights.lateNightActivity +
    (1 - focusSessionLength) * weights.focusSessionLength;

  return Math.min(100, Math.max(0, Math.round(raw * 100)));
}

// ── NEW: Escalation Engine ──────────────────────────────────────────────────

export function computeEscalationScore(signals) {
  const {
    emotionalIntensity = 0,
    messageVolatility = 0,
    capsLockUsage = 0,
    typingBurstSpeed = 0,
    pauseCollapse = 0,
    backspaceSpike = 0,
  } = signals;

  const raw =
    emotionalIntensity  * 0.25 +
    messageVolatility   * 0.20 +
    capsLockUsage       * 0.15 +
    typingBurstSpeed    * 0.15 +
    pauseCollapse       * 0.15 +
    backspaceSpike      * 0.10;

  return Math.min(100, Math.max(0, Math.round(raw * 100)));
}

export function getEscalationState(signals) {
  const score = computeEscalationScore(signals);
  if (score < 30) return { level: 'CALM',   color: '#00F5A0', score, desc: 'Communication patterns nominal' };
  if (score < 70) return { level: 'RISING', color: '#FFB800', score, desc: 'Intensity spike detected' };
  return              { level: 'HIGH',   color: '#FF3D5A', score, desc: 'Response friction elevated' };
}

export function generateEscalationInterventions(signals) {
  const interventions = [];
  const {
    capsLockUsage = 0,
    typingBurstSpeed = 0,
    pauseCollapse = 0,
    backspaceSpike = 0,
    messageVolatility = 0,
  } = signals;

  const escalationScore = computeEscalationScore(signals);

  if (escalationScore >= 70) {
    interventions.push({
      id: 'compose_mode',
      icon: '◧',
      title: 'Compose Mode',
      desc: 'Switching to structured response mode. Send button paused for 3s.',
      duration: '3s',
      urgency: 'high',
      action: 'pause_send',
    });
  }

  if (typingBurstSpeed > 0.7 && pauseCollapse > 0.6) {
    interventions.push({
      id: 'pause_before_send',
      icon: '◎',
      title: 'Pause Before Send',
      desc: 'Quick response detected. Take a moment before sending.',
      duration: '5s',
      urgency: 'high',
    });
  }

  if (capsLockUsage > 0.6) {
    interventions.push({
      id: 'tone_check',
      icon: '◈',
      title: 'Tone Check',
      desc: 'High intensity detected in message tone. Consider softening phrasing.',
      duration: '10s',
      urgency: 'medium',
    });
  }

  if (backspaceSpike > 0.6 && messageVolatility > 0.6) {
    interventions.push({
      id: 'reframe_suggestion',
      icon: '◌',
      title: 'Reframe Suggestion',
      desc: 'Frequent edits detected. Try simplifying your message.',
      duration: '15s',
      urgency: 'medium',
    });
  }

  return interventions;
}

export function suggestCalmRewrite(text) {
  const rewrites = [
    [/I CAN'T BELIEVE/gi,       "I wasn't expecting"],
    [/THIS IS RIDICULOUS/gi,    "This is surprising to me"],
    [/YOU ALWAYS/gi,            "Sometimes it feels like you"],
    [/YOU NEVER/gi,             "I haven't seen you"],
    [/WHY WOULD YOU/gi,         "Can you help me understand why you"],
    [/WHAT WERE YOU THINKING/gi,"Can we clarify what happened with"],
    [/!!!+/g,                   '.'],
    [/\b([A-Z]{4,})\b/g,        (m) => m.charAt(0) + m.slice(1).toLowerCase()],
  ];
  let result = text;
  rewrites.forEach(([pattern, replacement]) => {
    result = result.replace(pattern, replacement);
  });
  return result.trim();
}

// ── Existing helpers ────────────────────────────────────────────────────────

export function generateInterventions(score, signals) {
  const interventions = [];
  const { lateNightActivity, errorRate, appSwitchFreq, typingSpeedVariance } = signals;

  if (score >= 70) {
    interventions.push({
      id: 'cognitive_reset',
      icon: '⬡',
      title: 'Cognitive Reset',
      desc: '90-second guided breathing to restore baseline focus',
      duration: '90s',
      urgency: 'high',
    });
  }
  if (lateNightActivity > 0.6) {
    interventions.push({
      id: 'sleep_gate',
      icon: '◐',
      title: 'Sleep Gate Active',
      desc: 'Late-night usage detected. Screen dimming in 10 min.',
      duration: '10m',
      urgency: 'medium',
    });
  }
  if (errorRate > 0.5) {
    interventions.push({
      id: 'focus_mode',
      icon: '◈',
      title: 'Focus Mode',
      desc: 'High error rate detected. Switching to distraction-free layout.',
      duration: '30s',
      urgency: 'medium',
    });
  }
  if (appSwitchFreq > 0.6) {
    interventions.push({
      id: 'distraction_lock',
      icon: '◫',
      title: 'Distraction Lock',
      desc: 'Rapid context switching detected. Temporary focus lock.',
      duration: '60s',
      urgency: 'low',
    });
  }
  if (typingSpeedVariance > 0.5 && interventions.length === 0) {
    interventions.push({
      id: 'micro_break',
      icon: '◌',
      title: 'Micro Break',
      desc: 'Typing pattern irregular. A 30s stretch could help.',
      duration: '30s',
      urgency: 'low',
    });
  }
  return interventions;
}

export function generateDriftTimeline(baseScore, steps = 24) {
  const timeline = [];
  let current = baseScore;
  const now = new Date();
  for (let i = steps - 1; i >= 0; i--) {
    const time = new Date(now - i * 60 * 60 * 1000);
    const hour = time.getHours();
    const isNight = hour >= 23 || hour <= 4;
    const isAfternoon = hour >= 13 && hour <= 16;
    let delta = (Math.random() - 0.48) * 8;
    if (isNight) delta += 5;
    if (isAfternoon) delta += 2;
    if (hour >= 9 && hour <= 11) delta -= 3;
    current = Math.min(100, Math.max(2, current + delta));
    timeline.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      hour: time.getHours(),
      score: Math.round(current),
      label: hour % 3 === 0 ? time.toLocaleTimeString([], { hour: '2-digit' }) : '',
    });
  }
  return timeline;
}

export const SIGNAL_LABELS = {
  typingSpeedVariance: 'Typing variance',
  errorRate: 'Error rate',
  appSwitchFreq: 'App switching',
  sessionFragmentation: 'Session fragmentation',
  lateNightActivity: 'Late-night activity',
  focusSessionLength: 'Focus session depth',
};

export const ESCALATION_SIGNAL_LABELS = {
  emotionalIntensity:  'Emotional intensity',
  messageVolatility:   'Message volatility',
  capsLockUsage:       'Caps usage',
  typingBurstSpeed:    'Typing burst speed',
  pauseCollapse:       'Pause collapse',
  backspaceSpike:      'Backspace spike',
};

// CohortDashboard.jsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const cohortData = [
  { dept: 'CS-A', stable: 42, drifting: 28, critical: 8 },
  { dept: 'CS-B', stable: 35, drifting: 31, critical: 12 },
  { dept: 'ECE', stable: 51, drifting: 22, critical: 5 },
  { dept: 'MBA', stable: 28, drifting: 38, critical: 16 },
  { dept: 'MED', stable: 18, drifting: 35, critical: 24 },
];

const weekTrend = [
  { day: 'MON', avg: 28 },
  { day: 'TUE', avg: 32 },
  { day: 'WED', avg: 41 },
  { day: 'THU', avg: 38 },
  { day: 'FRI', avg: 55 },
  { day: 'SAT', avg: 48 },
  { day: 'SUN', avg: 36 },
];

function StatCard({ label, value, color, sub }) {
  return (
    <div style={{
      background: `${color}10`,
      border: `1px solid ${color}25`,
      borderRadius: 12,
      padding: '16px',
      flex: 1,
    }}>
      <div style={{ fontFamily: "'Space Mono'", fontSize: 26, fontWeight: 700, color }}>{value}</div>
      <div style={{ fontFamily: "'DM Sans'", fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color, marginTop: 6, opacity: 0.7 }}>{sub}</div>}
    </div>
  );
}

export default function CohortDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      <div style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        padding: '20px 24px',
      }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          letterSpacing: '0.15em',
          color: 'rgba(255,255,255,0.3)',
          marginBottom: 16,
          textTransform: 'uppercase',
        }}>
          Cohort Risk Overview — Anonymous
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <StatCard label="Stable" value="174" color="#00F5A0" sub="52% of cohort" />
          <StatCard label="Drifting" value="154" color="#FFB800" sub="46% of cohort" />
          <StatCard label="Critical" value="65" color="#FF3D5A" sub="Need attention" />
        </div>

        <div style={{
          fontFamily: "'Space Mono'",
          fontSize: 10,
          color: 'rgba(255,255,255,0.2)',
          marginBottom: 8,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}>
          Risk by Department
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={cohortData} barSize={14} barGap={2}>
            <XAxis
              dataKey="dept"
              tick={{ fontFamily: "'Space Mono'", fontSize: 9, fill: 'rgba(255,255,255,0.3)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{ background: '#0F1520', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontFamily: "'Space Mono'", fontSize: 11 }}
              labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
            />
            <Bar dataKey="stable" stackId="a" fill="#00F5A030" radius={[0, 0, 0, 0]} />
            <Bar dataKey="drifting" stackId="a" fill="#FFB80050" />
            <Bar dataKey="critical" stackId="a" fill="#FF3D5A80" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        padding: '20px 24px',
      }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          letterSpacing: '0.15em',
          color: 'rgba(255,255,255,0.3)',
          marginBottom: 12,
          textTransform: 'uppercase',
        }}>
          Avg Drift This Week
        </div>
        <ResponsiveContainer width="100%" height={100}>
          <BarChart data={weekTrend} barSize={22}>
            <XAxis
              dataKey="day"
              tick={{ fontFamily: "'Space Mono'", fontSize: 9, fill: 'rgba(255,255,255,0.3)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide domain={[0, 100]} />
            <Bar dataKey="avg" radius={[4, 4, 0, 0]}>
              {weekTrend.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.avg < 30 ? '#00F5A060' : entry.avg < 70 ? '#FFB80080' : '#FF3D5A90'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{
        background: 'rgba(255,61,90,0.06)',
        border: '1px solid rgba(255,61,90,0.2)',
        borderRadius: 12,
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
      }}>
        <div style={{ fontSize: 20, color: '#FF3D5A', fontFamily: "'Space Mono'" }}>◉</div>
        <div>
          <div style={{ fontFamily: "'Space Mono'", fontSize: 11, color: '#FF3D5A', marginBottom: 3 }}>HIGH RISK ALERT</div>
          <div style={{ fontFamily: "'DM Sans'", fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
            MBA dept avg drift rose 34% this week. Consider proactive outreach.
          </div>
        </div>
      </div>
    </div>
  );
}

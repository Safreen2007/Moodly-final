import React, { useState } from 'react';
import { useProfile } from '../contexts/ProfileContext';

export default function ProfileSwitcher() {
  const { activeProfile, setActiveProfile, profiles } = useProfile();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          background: 'var(--accent-bg, rgba(255,255,255,0.05))',
          border: `1px solid var(--border)`,
          borderRadius: '20px',
          color: 'var(--text-h)',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '14px',
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
      >
        <div style={{
          width: '24px', height: '24px', borderRadius: '50%',
          background: activeProfile?.accentColor || '#ccc'
        }} />
        <span>{activeProfile?.name}</span>
        <span style={{ fontSize: '10px' }}>▼</span>
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          right: 0,
          background: 'var(--code-bg)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          boxShadow: 'var(--shadow)',
          zIndex: 10,
          minWidth: '200px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
        }}>
          {profiles.map(p => (
            <button
              key={p.id}
              onClick={() => {
                setActiveProfile(p);
                setIsOpen(false);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                background: activeProfile?.id === p.id ? 'var(--accent-bg)' : 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--border)',
                cursor: 'pointer',
                textAlign: 'left',
              }}
              onMouseOver={(e) => { if(activeProfile?.id !== p.id) e.currentTarget.style.background = 'rgba(128,128,128,0.05)' }}
              onMouseOut={(e) => { if(activeProfile?.id !== p.id) e.currentTarget.style.background = 'transparent' }}
            >
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: p.accentColor, flexShrink: 0
              }} />
              <div>
                <div style={{ color: 'var(--text-h)', fontWeight: 'bold', fontSize: '14px' }}>{p.name}</div>
                <div style={{ color: 'var(--text)', fontSize: '12px' }}>{p.department}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

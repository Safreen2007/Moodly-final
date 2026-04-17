import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import MoodlyLogo from './MoodlyLogo';

export default function AuthScreen() {
  const { login } = useAuth();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'var(--bg)',
      color: 'var(--text-h)',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <div style={{
        background: 'var(--code-bg)',
        border: '1px solid var(--border)',
        borderRadius: '24px',
        padding: '48px',
        width: '100%',
        maxWidth: '400px',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '32px' }}>
          <MoodlyLogo size="medium" />
          <span style={{ fontFamily: "'Space Mono'", fontSize: 24, fontWeight: 700, letterSpacing: '0.05em' }}>MOODLY</span>
        </div>

        <h2 style={{ marginBottom: '8px', fontSize: '24px', fontWeight: 'bold' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text)', marginBottom: '32px', textAlign: 'center' }}>
          Enter your credentials to access the Cognitive Dashboard.
        </p>

        <input 
          type="text" 
          placeholder="Enterprise ID" 
          style={{
            width: '100%',
            padding: '12px 16px',
            marginBottom: '16px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
            background: 'var(--bg)',
            color: 'var(--text-h)',
            fontSize: '16px',
            outline: 'none',
            boxSizing: 'border-box'
          }}
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          style={{
            width: '100%',
            padding: '12px 16px',
            marginBottom: '32px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
            background: 'var(--bg)',
            color: 'var(--text-h)',
            fontSize: '16px',
            outline: 'none',
            boxSizing: 'border-box'
          }}
        />

        <button
          onClick={login}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            width: '100%',
            padding: '14px',
            background: isHovered ? 'var(--text-h)' : 'var(--accent, #aa3bff)',
            color: isHovered ? 'var(--bg)' : '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}

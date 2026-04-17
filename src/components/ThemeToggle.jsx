import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '18px',
        padding: '6px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 0.2s',
      }}
      title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
      onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(128,128,128,0.1)' }}
      onMouseOut={(e) => { e.currentTarget.style.background = 'transparent' }}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}

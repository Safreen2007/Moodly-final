import React, { useState } from 'react';
import { useNote } from '../contexts/NoteContext';

export default function NoteModal() {
  const { note, saveNote } = useNote();
  const [localNote, setLocalNote] = useState(note);

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(8, 12, 20, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10000,
      padding: '20px'
    }}>
      <div style={{
        background: 'var(--code-bg)',
        border: '1px solid var(--border)',
        borderRadius: '24px',
        padding: '40px',
        width: '100%',
        maxWidth: '480px',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <h2 style={{ fontSize: '24px', marginBottom: '8px', fontFamily: "'DM Sans', sans-serif" }}>Note to Yourself</h2>
        <p style={{ color: 'var(--text)', marginBottom: '24px', fontSize: '14px', lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif" }}>
          Before you begin, write a short personal reminder. We'll show this to you if your cognitive load rises or escalation is high.
        </p>
        
        <textarea
          value={localNote}
          onChange={e => setLocalNote(e.target.value)}
          placeholder="e.g. Remember to breathe and not take things personally."
          rows={4}
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid var(--border)',
            background: 'var(--bg)',
            color: 'var(--text-h)',
            fontSize: '15px',
            outline: 'none',
            resize: 'none',
            marginBottom: '24px',
            boxSizing: 'border-box',
            fontFamily: "'DM Sans', sans-serif"
          }}
        />

        <button
          onClick={() => saveNote(localNote)}
          disabled={!localNote.trim()}
          style={{
            width: '100%',
            padding: '14px',
            background: localNote.trim() ? 'var(--accent)' : 'var(--border)',
            color: localNote.trim() ? '#fff' : 'var(--text)',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: localNote.trim() ? 'pointer' : 'not-allowed',
            transition: 'background 0.2s',
            fontFamily: "'DM Sans', sans-serif"
          }}
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}

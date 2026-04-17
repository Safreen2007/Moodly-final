import React from 'react';
import { useNotification } from '../contexts/NotificationContext';

export default function ToastContainer() {
  const { notifications, removeNotification } = useNotification();

  return (
    <div style={{
      position: 'fixed',
      top: '24px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      alignItems: 'center',
      pointerEvents: 'none'
    }}>
      {notifications.map(n => (
        <div key={n.id} style={{
          background: n.type === 'critical' ? '#FF3D5A' : '#FFB800',
          color: '#16171d',
          padding: '12px 20px',
          borderRadius: '8px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          fontFamily: "'DM Sans', sans-serif",
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          pointerEvents: 'auto',
          minWidth: '320px',
          maxWidth: '90vw',
          animation: 'slideDownFadeIn 0.3s ease-out forwards',
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '4px' }}>{n.title}</div>
            <div style={{ fontSize: '13px', opacity: 0.8 }}>{n.message}</div>
          </div>
          <button 
            onClick={() => removeNotification(n.id)}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: '#16171d', 
              cursor: 'pointer', 
              fontSize: '20px', 
              lineHeight: 1,
              opacity: 0.6,
              padding: '0 4px'
            }}
            title="Dismiss"
          >
            ×
          </button>
        </div>
      ))}
      <style>{`
        @keyframes slideDownFadeIn {
          from { opacity: 0; transform: translateY(-20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

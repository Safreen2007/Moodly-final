import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

const NotificationContext = createContext();
export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const counters = useRef({});

  const addNotification = useCallback(({ title, message, type = 'warning' }) => {
    // Debounce to prevent duplicate consecutive toasts within a timeframe
    const key = `${title}-${message}`;
    const now = Date.now();
    if (counters.current[key] && now - counters.current[key] < 5000) {
      return; 
    }
    counters.current[key] = now;

    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, title, message, type }]);

    // Auto-dismiss safely using closure state over 'id'
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000); 
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, removeNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

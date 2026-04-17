import React, { createContext, useState, useEffect, useContext } from 'react';

const ProfileContext = createContext();

export const useProfile = () => useContext(ProfileContext);

export const PROFILES = [
  {
    id: 'p1',
    name: 'Arjun',
    department: 'Engineering',
    accentColor: '#00F5A0',
    metrics: { efficiency: 92, focus: 85 },
    recommendation: 'Take a 5 minute screen break.',
  },
  {
    id: 'p2',
    name: 'Sarah',
    department: 'Design',
    accentColor: '#FF6B6B',
    metrics: { efficiency: 88, focus: 90 },
    recommendation: 'Review the latest moodboard.',
  },
  {
    id: 'p3',
    name: 'Dev',
    department: 'Product',
    accentColor: '#4DABF7',
    metrics: { efficiency: 95, focus: 82 },
    recommendation: 'Prioritize upcoming sprint tickets.',
  }
];

export const ProfileProvider = ({ children }) => {
  const [activeProfile, setActiveProfile] = useState(() => {
    const savedId = localStorage.getItem('activeProfileId');
    const profile = PROFILES.find(p => p.id === savedId);
    return profile || PROFILES[0];
  });

  useEffect(() => {
    if (activeProfile) {
      localStorage.setItem('activeProfileId', activeProfile.id);
    }
  }, [activeProfile]);

  return (
    <ProfileContext.Provider value={{ activeProfile, setActiveProfile, profiles: PROFILES }}>
      {children}
    </ProfileContext.Provider>
  );
};

import React from 'react';

export default function MoodlyLogo({ size = "medium" }) {
  const sizeMap = {
    small: { height: 40, width: 80 },
    medium: { height: 60, width: 120 },
    large: { height: 100, width: 200 },
  };

  const dimensions = sizeMap[size] || sizeMap.medium;

  return (
    <svg 
      width={dimensions.width} 
      height={dimensions.height} 
      viewBox="0 0 120 60" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="waveGradient" x1="10" y1="0" x2="90" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#20E3B2"/>
          <stop offset="50%" stopColor="#FFD84D"/>
          <stop offset="100%" stopColor="#FF4D6D"/>
        </linearGradient>

        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Soft circle */}
      <circle cx="38" cy="30" r="24" fill="#161B2E"/>

      {/* Wave */}
      <path
        d="M14 30
           Q 22 18, 30 30
           T 46 30
           T 62 30
           T 78 30"
        stroke="url(#waveGradient)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        filter="url(#glow)"
      />

      {/* Dot */}
      <circle cx="58" cy="30" r="4.5" fill="#FF4D6D"/>
    </svg>
  );
}

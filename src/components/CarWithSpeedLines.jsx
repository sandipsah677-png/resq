import React from 'react';

export default function CarWithSpeedLines({ className = '' }) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Subtle golden speed streaks behind the car matching Screens 1 & 5 */}
      <svg
        viewBox="0 0 320 120"
        className="absolute inset-0 w-full h-full pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M18 46H92" stroke="#F5C428" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        <path d="M6 62H74" stroke="#F5C428" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
        <path d="M225 40H306" stroke="#F5C428" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        <path d="M242 56H314" stroke="#F5C428" strokeWidth="2.2" strokeLinecap="round" opacity="0.45" />
        <path d="M235 72H296" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      </svg>

      <img
        src={`${import.meta.env.BASE_URL}images/white-sedan.jpg`}
        alt="White Sedan Vehicle"
        className="relative z-10 w-[86%] max-w-[290px] h-auto object-contain mix-blend-multiply drop-shadow-[0_10px_14px_rgba(0,0,0,0.08)]"
      />
    </div>
  );
}

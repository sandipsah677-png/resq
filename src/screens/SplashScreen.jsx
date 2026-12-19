import React, { useEffect } from 'react';
import { ResQLogo } from '../components/Icons';
import CarWithSpeedLines from '../components/CarWithSpeedLines';

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2600);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      onClick={onFinish}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onFinish();
      }}
      className="relative w-full min-h-[760px] h-full flex flex-col justify-between overflow-hidden bg-white cursor-pointer select-none"
      aria-label="ResQ2 Splash Screen - Click to enter"
    >
      {/* Background highway sunrise image fading cleanly into white top */}
      <img
        src={`${import.meta.env.BASE_URL}images/splash-highway.jpg`}
        alt="Highway at sunrise"
        className="absolute inset-0 w-full h-full object-cover object-bottom"
      />
      <div className="absolute inset-x-0 top-0 h-[52%] bg-gradient-to-b from-white via-white/95 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-black/60 via-black/25 to-transparent pointer-events-none" />

      {/* Top Car + Logo + Tagline */}
      <div className="relative z-10 pt-10 px-6 flex flex-col items-center">
        <CarWithSpeedLines className="w-full max-w-[270px]" />
        <div className="-mt-2">
          <ResQLogo size="lg" showTagline />
        </div>
      </div>

      {/* Bottom Tagline + Loading Ring */}
      <div className="relative z-10 pb-10 px-6 flex flex-col items-center text-center">
        <div className="font-display font-bold text-[26px] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
          <span className="text-white">Drive </span>
          <span className="text-[#F7D147]">Worry Free</span>
        </div>

        <div className="mt-5 relative w-11 h-11 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-[3.5px] border-white/30 border-t-[#F7D147] border-r-white animate-splash-ring shadow-[0_0_16px_rgba(247,209,71,0.45)]" />
        </div>
        <span className="mt-2.5 text-[11px] font-medium text-white/80 tracking-wide">
          Tap anywhere to continue
        </span>
      </div>
    </div>
  );
}

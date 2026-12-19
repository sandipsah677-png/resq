import React from 'react';

/**
 * Exact ResQ² brand logo matching Splash & Home header:
 * Bold dark italic "Res" + Golden "Q" with road motif + rounded gold superscript "2"
 */
export function ResQLogo({ size = 'md', showTagline = false }) {
  const scaleClass =
    size === 'lg'
      ? 'scale-100'
      : size === 'sm'
      ? 'scale-[0.48] origin-center'
      : 'scale-75';

  return (
    <div className="inline-flex flex-col items-center select-none">
      <div className={`relative inline-flex items-baseline ${scaleClass}`}>
        <span
          className="font-display font-black italic tracking-tight text-[#14171F] leading-none"
          style={{ fontSize: '58px' }}
        >
          Res
        </span>

        {/* Stylized Golden Q with Highway Tail */}
        <svg
          width="66"
          height="64"
          viewBox="0 0 66 64"
          fill="none"
          className="-ml-1 -mb-2.5 shrink-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="qGold" x1="8" y1="6" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE14D" />
              <stop offset="55%" stopColor="#F5BD1F" />
              <stop offset="100%" stopColor="#D99B07" />
            </linearGradient>
          </defs>
          {/* Outer Q ring */}
          <path
            d="M32 7C17.6 7 7 17.2 7 30.8C7 44.4 17.6 54.5 32 54.5C46.4 54.5 57 44.4 57 30.8C57 17.2 46.4 7 32 7ZM32 43.2C23.9 43.2 18.2 37.9 18.2 30.8C18.2 23.7 23.9 18.3 32 18.3C40.1 18.3 45.8 23.7 45.8 30.8C45.8 37.9 40.1 43.2 32 43.2Z"
            fill="url(#qGold)"
          />
          {/* Winding road tail cutting through bottom-right of Q */}
          <path
            d="M33 38C39.5 40.5 45.5 46 57.5 58.5L47.5 59.5C39.5 51.5 35.5 46.5 29.5 42.5L33 38Z"
            fill="#14171F"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          {/* Dashed center line on road tail */}
          <path
            d="M34 41.5L41 47.5M44.5 50.8L51 56.5"
            stroke="#F7D147"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        {/* Superscript Gold Badge "2" */}
        <span
          className="ml-0.5 self-start -mt-1 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFE055] via-[#F4B91A] to-[#D99B07] text-white font-display font-black text-xl shadow-sm border border-white/60"
        >
          2
        </span>
      </div>

      {showTagline && (
        <div className="mt-1.5 text-center">
          <div className="font-display font-extrabold tracking-[0.14em] text-[15px] text-[#14171F] uppercase">
            QUICK AND QUANTUM
          </div>
          <div className="mt-0.5 flex items-center justify-center gap-2">
            <span className="h-[1.5px] w-5 bg-[#E0B020]" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#4B5563] uppercase">
              ROADSIDE ASSISTANCE
            </span>
            <span className="h-[1.5px] w-5 bg-[#E0B020]" />
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Illustrated Gold & Charcoal Service Icons matching Screens 2, 4, 5, 6, 7
 */
export function TowTruckIcon({ className = 'w-11 h-11' }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      {/* Flatbed & crane arm */}
      <path d="M6 31H42V36H6V31Z" fill="#1E232B" />
      <path d="M10 26L25 14L28 17L15 28" stroke="#1E232B" strokeWidth="2.6" strokeLinecap="round" />
      {/* Carried car silhouette on flatbed */}
      <path
        d="M11 26L14.5 21H26L30.5 25.5V29.5H10V26H11Z"
        fill="#F4C430"
        stroke="#1E232B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M15.5 22H24.8L27.2 25H13.6L15.5 22Z" fill="#1E232B" />
      {/* Tow truck cab */}
      <path
        d="M42 18H51.5L57 25.5V36H42V18Z"
        fill="#F4C430"
        stroke="#1E232B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M44.5 20.5H50.5L54.2 25.5H44.5V20.5Z" fill="#1E232B" />
      {/* Beacon */}
      <rect x="44" y="14.5" width="5" height="3.5" rx="1.5" fill="#F59E0B" stroke="#1E232B" strokeWidth="1.2" />
      {/* Wheels */}
      <circle cx="15" cy="36.5" r="4.5" fill="#1E232B" />
      <circle cx="15" cy="36.5" r="1.8" fill="#E5E7EB" />
      <circle cx="33" cy="36.5" r="4.5" fill="#1E232B" />
      <circle cx="33" cy="36.5" r="1.8" fill="#E5E7EB" />
      <circle cx="50" cy="36.5" r="4.5" fill="#1E232B" />
      <circle cx="50" cy="36.5" r="1.8" fill="#E5E7EB" />
    </svg>
  );
}

export function BatteryIcon({ className = 'w-11 h-11' }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      {/* Terminals */}
      <rect x="16" y="10" width="8" height="4" rx="1" fill="#F4C430" stroke="#1E232B" strokeWidth="1.5" />
      <rect x="40" y="10" width="8" height="4" rx="1" fill="#F4C430" stroke="#1E232B" strokeWidth="1.5" />
      {/* Top plate */}
      <rect x="11" y="14" width="42" height="5" rx="1.5" fill="#F4C430" stroke="#1E232B" strokeWidth="1.6" />
      {/* Body */}
      <rect x="12" y="19" width="40" height="22" rx="2.5" fill="#1E232B" />
      {/* Minus & Plus */}
      <path d="M18 29H24" stroke="#F4C430" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M40 29H46M43 26V32" stroke="#F4C430" strokeWidth="2.6" strokeLinecap="round" />
      {/* Center lightning bolt */}
      <path d="M33 22L28 30H32.5L30.5 37L36.5 28.5H32L33 22Z" fill="#F7D147" />
    </svg>
  );
}

export function FuelIcon({ className = 'w-11 h-11' }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      {/* Fuel pump */}
      <rect x="14" y="8" width="22" height="33" rx="2.5" fill="#1E232B" />
      <rect x="18" y="12" width="14" height="9" rx="1.5" fill="#F7D147" />
      <rect x="12" y="40" width="26" height="3" rx="1" fill="#1E232B" />
      {/* Hose */}
      <path
        d="M36 16H41C42.5 16 43.5 17 43.5 18.5V33C43.5 35.5 41.5 37 39.5 37H36"
        stroke="#F4C430"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Jerrycan accent */}
      <rect x="38" y="21" width="15" height="19" rx="2.5" fill="#F4C430" stroke="#1E232B" strokeWidth="1.6" />
      <path d="M42 26L49 34M49 26L42 34" stroke="#1E232B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function TyreIcon({ className = 'w-11 h-11' }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <circle cx="28" cy="28" r="21" fill="#1E232B" />
      <circle cx="28" cy="28" r="18" stroke="#374151" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="28" cy="28" r="12.5" fill="#E5E7EB" stroke="#F4C430" strokeWidth="2.2" />
      <circle cx="28" cy="28" r="4.5" fill="#1E232B" />
      {/* Spokes */}
      <path d="M28 16V23.5M28 32.5V40M16 28H23.5M32.5 28H40M19.5 19.5L24.8 24.8M31.2 31.2L36.5 36.5M36.5 19.5L31.2 24.8M24.8 31.2L19.5 36.5" stroke="#1E232B" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function LockoutIcon({ className = 'w-11 h-11' }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      {/* Shackle */}
      <path
        d="M19 25V18C19 13 23 9 28 9C33 9 37 13 37 18V25"
        stroke="#1E232B"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Lock body */}
      <rect x="14" y="24" width="28" height="22" rx="4" fill="#F4C430" stroke="#1E232B" strokeWidth="2" />
      {/* Keyhole */}
      <circle cx="28" cy="33" r="3" fill="#1E232B" />
      <path d="M28 35V40" stroke="#1E232B" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function MinorRepairsIcon({ className = 'w-11 h-11' }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      {/* Screwdriver */}
      <path d="M16 40L36 20" stroke="#1E232B" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M35 21L41 12L44 15L35 21Z" fill="#1E232B" />
      <path d="M12 44L19 37L21 39L14 46C13 47 11 45 12 44Z" fill="#F4C430" stroke="#1E232B" strokeWidth="1.5" />
      {/* Wrench */}
      <path
        d="M15 17C13.5 14 14.5 10.5 17.5 9C20 7.8 23 8.5 24.5 10.5L21 14L24 17L27.5 13.5C29.5 15 30.2 18 29 20.5C27.5 23.5 24 24.5 21 23L39 41C40.5 42.5 40.5 45 39 46.5C37.5 48 35 48 33.5 46.5L15.5 28.5"
        fill="#F4C430"
        stroke="#1E232B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CrownIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 56 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 35L5 14L18 24L28 10L38 24L51 14L48 35H8Z"
        fill="url(#crownGrad)"
        stroke="#1E232B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="8" y="37" width="40" height="4.5" rx="2" fill="#1E232B" />
      <circle cx="5" cy="12" r="2.5" fill="#F5BD1F" />
      <circle cx="28" cy="8" r="3" fill="#F5BD1F" />
      <circle cx="51" cy="12" r="2.5" fill="#F5BD1F" />
      <defs>
        <linearGradient id="crownGrad" x1="8" y1="10" x2="48" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE055" />
          <stop offset="100%" stopColor="#D99B07" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SupportAgentIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      {/* Headphone band */}
      <path
        d="M15 27V23C15 15.8 20.8 10 28 10C35.2 10 41 15.8 41 23V27"
        stroke="#1E232B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <rect x="11" y="23" width="6" height="10" rx="3" fill="#1E232B" />
      <rect x="39" y="23" width="6" height="10" rx="3" fill="#1E232B" />
      {/* Mic boom */}
      <path d="M41 31C41 35 37 37 32 37" stroke="#1E232B" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="31" cy="37" r="2" fill="#1E232B" />
      {/* Head & shoulders */}
      <circle cx="28" cy="24" r="6.5" fill="#F4C430" stroke="#1E232B" strokeWidth="1.8" />
      <path
        d="M16 46C16 39.5 21.4 35.5 28 35.5C34.6 35.5 40 39.5 40 46"
        fill="#F4C430"
        stroke="#1E232B"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ShieldCheckIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 48 52" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 4L7 11V24C7 35.5 14.3 44.8 24 48C33.7 44.8 41 35.5 41 24V11L24 4Z"
        fill="#1E232B"
        stroke="#F4C430"
        strokeWidth="2"
      />
      <path
        d="M24 8.5L11 14V24C11 33.2 16.5 40.8 24 43.6C31.5 40.8 37 33.2 37 24V14L24 8.5Z"
        fill="#FFFFFF"
      />
      <circle cx="24" cy="25" r="8" fill="#F7D147" />
      <path d="M20.2 25.2L22.8 27.8L28.2 22.4" stroke="#1E232B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FiveYearShieldBadge({ className = 'w-20 h-24' }) {
  return (
    <svg viewBox="0 0 88 98" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="shieldGoldOuter" x1="12" y1="8" x2="76" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE875" />
          <stop offset="50%" stopColor="#F5BD1F" />
          <stop offset="100%" stopColor="#B87E04" />
        </linearGradient>
        <linearGradient id="shieldInnerDark" x1="20" y1="16" x2="68" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2210" />
          <stop offset="100%" stopColor="#14110A" />
        </linearGradient>
      </defs>
      {/* Sparkles */}
      <circle cx="14" cy="20" r="2" fill="#FFE875" />
      <circle cx="76" cy="22" r="2.2" fill="#FFE875" />
      <circle cx="12" cy="70" r="1.5" fill="#F5BD1F" />
      <circle cx="74" cy="76" r="1.8" fill="#F5BD1F" />
      {/* Shield */}
      <path
        d="M44 8L14 19V45C14 66.5 26.8 83.2 44 90C61.2 83.2 74 66.5 74 45V19L44 8Z"
        fill="url(#shieldGoldOuter)"
      />
      <path
        d="M44 14L20 23V45C20 63 30.2 76.8 44 82.6C57.8 76.8 68 63 68 45V23L44 14Z"
        fill="url(#shieldInnerDark)"
        stroke="#FFE066"
        strokeWidth="1.5"
      />
      {/* Car inside shield */}
      <path
        d="M27 48L31.5 39H56.5L61 48V56H27V48Z"
        fill="#F7D147"
      />
      <path d="M33 41H55L57.8 46.5H30.2L33 41Z" fill="#1E1B12" />
      <circle cx="33" cy="51.5" r="2.2" fill="#1E1B12" />
      <circle cx="55" cy="51.5" r="2.2" fill="#1E1B12" />
      <rect x="38" y="50" width="12" height="2.5" rx="1" fill="#1E1B12" />
    </svg>
  );
}

export function ProfileAvatarIcon({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#E8F1FC" />
      <circle cx="32" cy="24" r="10.5" fill="#F2C28B" />
      <path d="M22 22C22 16 26.5 13 32 13C37.5 13 42 16 42 22C40 19.5 36.5 18 32 18C27.5 18 24 19.5 22 22Z" fill="#2A4A7F" />
      <path d="M13 54C15.5 43.5 23 38 32 38C41 38 48.5 43.5 51 54" fill="#3B82F6" />
      <path d="M27 38L32 45L37 38" fill="#F5BD1F" />
    </svg>
  );
}

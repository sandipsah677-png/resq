import React from 'react';
import { Home, FileText, Crown, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'requests', label: 'My Requests', Icon: FileText },
  { id: 'subscription', label: 'Subscription', Icon: Crown },
  { id: 'profile', label: 'Profile', Icon: User },
];

export default function BottomNav({ activeScreen, onNavigate }) {
  return (
    <nav
      aria-label="Primary Bottom Navigation"
      className="sticky bottom-0 z-30 w-full bg-white/95 backdrop-blur-md border-t border-[#ECEEF2] px-2 pt-1.5 pb-2.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(17,24,39,0.04)]"
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeScreen === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            className={`group flex flex-col items-center justify-center min-w-[74px] py-1.5 px-2.5 rounded-2xl transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-[#FFF5D1] text-[#D49B00]'
                : 'text-[#1F242D] hover:bg-[#F7F8FA]'
            }`}
          >
            <Icon
              className={`w-[21px] h-[21px] mb-0.5 transition-transform duration-200 group-active:scale-95 ${
                isActive ? 'text-[#EAB308] stroke-[2.3]' : 'text-[#2B303A] stroke-[1.8]'
              }`}
            />
            <span
              className={`text-[10.5px] leading-tight tracking-tight ${
                isActive ? 'font-bold text-[#B8860B]' : 'font-medium text-[#374151]'
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

import React from 'react';
import {
  Home,
  Users,
  CreditCard,
  Wrench,
  UserCog,
  Wallet,
  Bell,
  Tag,
  BarChart3,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { ResQLogo } from '../components/Icons';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', Icon: Home },
  { id: 'customers', label: 'Customers', Icon: Users },
  { id: 'subscriptions', label: 'Subscriptions', Icon: CreditCard },
  { id: 'requests', label: 'Service Requests', Icon: Wrench },
  { id: 'mechanics', label: 'Mechanics', Icon: UserCog },
  { id: 'payments', label: 'Payments', Icon: Wallet },
  { id: 'notifications', label: 'Notifications', Icon: Bell },
  { id: 'offers', label: 'Offers & Plans', Icon: Tag },
  { id: 'reports', label: 'Reports', Icon: BarChart3 },
  { id: 'settings', label: 'Settings', Icon: Settings },
  { id: 'logout', label: 'Logout', Icon: LogOut },
];

export default function AdminSidebar({
  activeTab,
  onSelectTab,
  isOpen,
  onClose,
  onLogout,
}) {
  const baseUrl = import.meta.env.BASE_URL;

  const content = (
    <aside className="w-[248px] h-full bg-gradient-to-b from-[#171A21] via-[#12151B] to-[#0D0F13] text-white flex flex-col justify-between shrink-0 select-none">
      <div className="p-4 pb-2 overflow-y-auto no-scrollbar">
        {/* Mobile close */}
        <div className="flex justify-end lg:hidden mb-1">
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Circular Logo Emblem + Brand */}
        <div className="flex flex-col items-center text-center pt-1 pb-4">
          <div className="w-[74px] h-[74px] rounded-full bg-white border-[3px] border-[#F5BD1F] shadow-[0_6px_20px_rgba(245,189,31,0.3)] flex flex-col items-center justify-center overflow-hidden p-1">
            <img
              src={`${baseUrl}images/white-sedan.jpg`}
              alt="ResQ2 Car"
              className="w-12 h-6 object-contain -mb-1"
            />
            <div className="scale-[0.3] -my-3">
              <ResQLogo size="md" />
            </div>
          </div>

          <div className="mt-2.5 flex items-baseline justify-center">
            <span className="font-display font-black italic text-[26px] text-[#F7D147] leading-none">
              ResQ
            </span>
            <span className="ml-0.5 self-start -mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded bg-[#F5BD1F] text-[#14171F] font-display font-black text-[10px]">
              2
            </span>
          </div>
          <div className="text-[8.5px] font-extrabold tracking-[0.18em] text-[#F5BD1F] uppercase mt-0.5">
            QUICK AND QUANTUM
          </div>
          <div className="text-[7px] font-bold tracking-[0.22em] text-gray-300 uppercase">
            ROADSIDE ASSISTANCE
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1" aria-label="Admin Navigation">
          {SIDEBAR_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (id === 'logout') {
                    onLogout();
                  } else {
                    onSelectTab(id);
                  }
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-extrabold shadow-[0_4px_14px_rgba(244,185,26,0.35)]'
                    : 'text-gray-300 hover:text-white hover:bg-white/8 font-medium'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#14171F] stroke-[2.3]' : 'text-gray-400'
                  }`}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Promo Car Card matching UI */}
        <div className="mt-4 relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#232018] via-[#3A2B0A] to-[#B78210] border border-[#F5BD1F]/30 p-3 text-center shadow-lg">
          <div className="relative z-10 flex items-baseline justify-center">
            <span className="font-display font-black italic text-base text-white">
              Res
            </span>
            <span className="font-display font-black italic text-base text-[#F7D147]">
              Q
            </span>
            <span className="ml-0.5 text-[9px] font-black text-[#F7D147] -translate-y-1.5">
              2
            </span>
          </div>
          <div className="relative my-1.5">
            <div className="absolute inset-0 bg-radial from-[#F7D147]/45 via-transparent to-transparent blur-md" />
            <img
              src={`${baseUrl}images/white-sedan.jpg`}
              alt="ResQ2 Fleet"
              className="relative z-10 w-full h-[68px] object-contain rounded-lg drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)]"
            />
          </div>
          <div className="relative z-10 font-display font-bold text-[12px]">
            <span className="text-white">Drive </span>
            <span className="text-[#FFE055]">Worry Free</span>
          </div>
        </div>
      </div>

      {/* Footer Copyright */}
      <div className="px-4 py-3 border-t border-white/10 text-[10.5px] text-gray-400 leading-snug">
        <div>© 2026 ResQ²</div>
        <div className="text-gray-300 font-medium">Quantum Quest Innovations</div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <div className="hidden lg:block h-full">{content}</div>

      {/* Mobile / Tablet drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex bg-black/50 backdrop-blur-[2px]">
          <div className="h-full">{content}</div>
          <div className="flex-1" onClick={onClose} />
        </div>
      )}
    </>
  );
}

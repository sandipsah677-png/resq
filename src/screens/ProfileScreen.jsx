import React from 'react';
import {
  Pencil,
  Phone,
  ChevronRight,
  CreditCard,
  Info,
  LogOut,
  CarFront,
} from 'lucide-react';
import { CrownIcon, ProfileAvatarIcon, SupportAgentIcon } from '../components/Icons';
import BottomNav from '../components/BottomNav';

export default function ProfileScreen({
  user,
  onNavigate,
  onOpenSection,
}) {
  const menuItems = [
    {
      id: 'subscriptions',
      label: 'My Subscriptions',
      icon: <CrownIcon className="w-5 h-5" />,
      onClick: () => onOpenSection('subscriptions'),
    },
    {
      id: 'requests',
      label: 'My Requests',
      icon: <CarFront className="w-5 h-5 text-[#14171F]" />,
      onClick: () => onNavigate('requests'),
    },
    {
      id: 'payments',
      label: 'Payment History',
      icon: <CreditCard className="w-5 h-5 text-[#14171F]" />,
      onClick: () => onOpenSection('payments'),
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: <SupportAgentIcon className="w-5 h-5" />,
      onClick: () => onOpenSection('help'),
    },
    {
      id: 'about',
      label: 'About Us',
      icon: <Info className="w-5 h-5 text-[#14171F]" />,
      onClick: () => onOpenSection('about'),
    },
    {
      id: 'logout',
      label: 'Logout',
      danger: true,
      icon: <LogOut className="w-5 h-5 text-[#DC2626]" />,
      onClick: () => onOpenSection('logout'),
    },
  ];

  return (
    <div className="min-h-full flex flex-col justify-between bg-[#F7F8FA]">
      <div className="px-4 pt-6 pb-6">
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center">
          <div className="w-[74px] h-[74px] rounded-full p-0.5 bg-white shadow-sm border border-[#ECEEF2] flex items-center justify-center">
            <ProfileAvatarIcon className="w-16 h-16" />
          </div>

          <div className="mt-3 relative w-full flex items-center justify-center">
            <h1 className="font-display font-bold text-[18px] text-[#14171F]">
              {user.name}
            </h1>
            <button
              type="button"
              onClick={() => onOpenSection('edit')}
              className="absolute right-2 p-2 rounded-full hover:bg-white text-[#374151] cursor-pointer transition"
              aria-label="Edit Profile"
            >
              <Pencil className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#374151]">
            <Phone className="w-3.5 h-3.5 text-[#D99B07] fill-[#D99B07]" />
            <span>{user.phone}</span>
          </div>
        </div>

        {/* Menu List Card */}
        <div className="mt-6 bg-white rounded-[24px] border border-[#EEF0F4] shadow-[0_4px_18px_rgba(17,24,39,0.04)] overflow-hidden divide-y divide-[#F3F4F6]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className="w-full px-4 py-4 flex items-center justify-between hover:bg-[#FAFAFC] active:bg-[#FFF9E6] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-6 h-6 flex items-center justify-center shrink-0">
                  {item.icon}
                </span>
                <span
                  className={`font-display font-bold text-[14px] ${
                    item.danger ? 'text-[#DC2626]' : 'text-[#14171F]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
            </button>
          ))}
        </div>
      </div>

      <BottomNav activeScreen="profile" onNavigate={onNavigate} />
    </div>
  );
}

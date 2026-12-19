import React from 'react';
import { Menu, Bell, Phone, ChevronRight } from 'lucide-react';
import {
  ResQLogo,
  TowTruckIcon,
  MinorRepairsIcon,
  CrownIcon,
  SupportAgentIcon,
  ShieldCheckIcon,
} from '../components/Icons';
import BottomNav from '../components/BottomNav';
import { HOTLINE_DISPLAY, HOTLINE_TEL } from '../data/appData';

export default function HomeScreen({
  onNavigate,
  onOpenMenu,
  onOpenNotifications,
  onOpenContact,
  unreadCount,
}) {
  const quickActions = [
    {
      id: 'request',
      title: 'Request\nAssistance',
      Icon: TowTruckIcon,
      onClick: () => onNavigate('request'),
    },
    {
      id: 'services',
      title: 'Our Services',
      Icon: MinorRepairsIcon,
      onClick: () => onNavigate('services'),
    },
    {
      id: 'subscription',
      title: 'Subscription\nPlans',
      Icon: CrownIcon,
      onClick: () => onNavigate('subscription'),
    },
    {
      id: 'contact',
      title: 'Contact Us',
      Icon: SupportAgentIcon,
      onClick: onOpenContact,
    },
  ];

  return (
    <div className="min-h-full flex flex-col justify-between bg-[#F7F8FA]">
      <div>
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-[#F1F3F6]">
          <button
            type="button"
            onClick={onOpenMenu}
            className="p-2 -ml-1 rounded-xl hover:bg-gray-100 text-[#1F242D] cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 stroke-[2.2]" />
          </button>

          <div className="-my-4">
            <ResQLogo size="sm" />
          </div>

          <button
            type="button"
            onClick={onOpenNotifications}
            className="relative p-2 -mr-1 rounded-xl hover:bg-gray-100 text-[#1F242D] cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 stroke-[2]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#F5BD1F] ring-2 ring-white" />
            )}
          </button>
        </header>

        {/* Main Content */}
        <div className="px-4 pt-3.5 pb-4 space-y-3.5">
          {/* Hero Banner */}
          <div className="relative rounded-3xl overflow-hidden shadow-[0_10px_28px_rgba(17,24,39,0.14)] min-h-[192px] flex items-center">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-towtruck.jpg`}
              alt="ResQ2 Roadside Tow Truck"
              className="absolute inset-0 w-full h-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F1115]/95 via-[#0F1115]/75 to-transparent" />

            <div className="relative z-10 p-5 max-w-[74%]">
              <h1 className="font-display font-extrabold text-[23px] leading-[1.18] tracking-tight">
                <span className="text-white block">Car Breakdown?</span>
                <span className="text-[#F7D147] block mt-0.5">We Are One</span>
                <span className="text-[#F7D147] block">Call Away.</span>
              </h1>

              <a
                href={`tel:${HOTLINE_TEL}`}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-extrabold text-[13.5px] shadow-[0_4px_14px_rgba(244,185,26,0.4)] hover:brightness-95 active:scale-[0.98] transition"
              >
                <Phone className="w-4 h-4 fill-current" />
                Call {HOTLINE_DISPLAY}
              </a>
            </div>
          </div>

          {/* 2x2 Quick Action Grid */}
          <div className="grid grid-cols-2 gap-3.5">
            {quickActions.map(({ id, title, Icon, onClick }) => (
              <button
                key={id}
                type="button"
                onClick={onClick}
                className="group bg-white rounded-[22px] py-5 px-3 flex flex-col items-center justify-center text-center border border-[#EEF0F4] shadow-[0_4px_16px_rgba(17,24,39,0.04)] hover:border-[#F5DFA0] hover:shadow-[0_8px_22px_rgba(244,185,26,0.12)] active:scale-[0.98] transition-all cursor-pointer"
              >
                <div className="w-16 h-14 rounded-full bg-radial from-[#FFF5CC] via-[#FFF9E6] to-transparent flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <Icon className="w-12 h-11" />
                </div>
                <span className="font-display font-bold text-[13.5px] leading-tight text-[#14171F] whitespace-pre-line">
                  {title}
                </span>
              </button>
            ))}
          </div>

          {/* 24x7 Support Card */}
          <button
            type="button"
            onClick={onOpenContact}
            className="w-full bg-white rounded-[22px] px-4 py-3.5 flex items-center justify-between border border-[#EEF0F4] shadow-[0_4px_16px_rgba(17,24,39,0.04)] hover:border-[#F5DFA0] active:scale-[0.99] transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF9E6] flex items-center justify-center shrink-0">
                <ShieldCheckIcon className="w-10 h-10" />
              </div>
              <div className="text-left">
                <div className="font-display font-bold text-[16px] text-[#14171F]">
                  24x7 Support
                </div>
                <div className="text-[12.5px] font-medium text-[#6B7280]">
                  Across Maharashtra
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#4B5563]" />
          </button>
        </div>
      </div>

      <BottomNav activeScreen="home" onNavigate={onNavigate} />
    </div>
  );
}

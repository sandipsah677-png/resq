import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { SERVICES } from '../data/appData';
import ServiceIllustration from '../components/ServiceIllustration';
import { SupportAgentIcon } from '../components/Icons';

export default function ServicesScreen({ onBack, onSelectService, onOpenContact }) {
  return (
    <div className="min-h-full flex flex-col justify-between bg-[#F7F8FA]">
      <div>
        {/* Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 py-3.5 flex items-center justify-between border-b border-[#F1F3F6]">
          <button
            type="button"
            onClick={onBack}
            className="p-1.5 -ml-1 rounded-xl hover:bg-gray-100 text-[#14171F] cursor-pointer"
            aria-label="Go Back"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>
          <h1 className="font-display font-bold text-[16px] text-[#14171F]">
            Our Services
          </h1>
          <div className="w-8" />
        </header>

        <div className="px-4 pt-3.5 pb-6">
          <p className="text-center text-[13px] font-medium text-[#374151] mb-4">
            Complete Roadside Assistance
          </p>

          {/* 2x3 Grid matching Screen 4 */}
          <div className="grid grid-cols-2 gap-3.5">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => onSelectService(svc.id)}
                className="group bg-white rounded-[22px] py-5 px-3 flex flex-col items-center justify-center text-center border border-[#EEF0F4] shadow-[0_4px_16px_rgba(17,24,39,0.04)] hover:border-[#F5DFA0] hover:shadow-[0_8px_22px_rgba(244,185,26,0.12)] active:scale-[0.98] transition-all cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-[#FFF9E6] flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                  <ServiceIllustration serviceId={svc.id} className="w-12 h-12" />
                </div>
                <span className="font-display font-bold text-[13.5px] leading-snug text-[#14171F]">
                  {svc.name}
                </span>
              </button>
            ))}
          </div>

          {/* Bottom 24x7 Support Gold Banner */}
          <button
            type="button"
            onClick={onOpenContact}
            className="mt-4 w-full rounded-[22px] px-5 py-4 flex items-center justify-center gap-3.5 bg-gradient-to-r from-[#FFF5CF] via-[#FDE68A] to-[#F7D147] shadow-[0_6px_18px_rgba(244,185,26,0.22)] border border-[#F3D878] active:scale-[0.99] transition cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-white/65 flex items-center justify-center shrink-0">
              <SupportAgentIcon className="w-9 h-9" />
            </div>
            <div className="text-left">
              <div className="font-display font-extrabold text-[17px] text-[#14171F] leading-tight">
                24x7 Support
              </div>
              <div className="text-[12.5px] font-semibold text-[#374151]">
                Just a Call Away
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Phone, Star } from 'lucide-react';
import { TowTruckIcon } from '../components/Icons';

const STEPS = ['Assigned', 'On the Way', 'Arrived'];

export default function TrackRequestScreen({ onBack, request, onUpdateStep }) {
  const activeStep = request?.step ?? 2;
  const [step, setStep] = useState(activeStep);

  useEffect(() => {
    setStep(request?.step ?? 2);
  }, [request?.id, request?.step]);

  const handleStepSelect = (nextStep) => {
    setStep(nextStep);
    if (request && onUpdateStep) {
      onUpdateStep(request.id, nextStep);
    }
  };

  // Dynamic marker coordinate along the SVG route path
  const markerPos =
    step === 1
      ? { x: 255, y: 82 }
      : step === 2
      ? { x: 235, y: 108 }
      : { x: 132, y: 175 };

  const statusHeadline =
    step === 1
      ? 'Technician Assigned'
      : step === 2
      ? 'Technician On The Way'
      : 'Technician Arrived';

  const etaText = step === 1 ? '20 min' : step === 2 ? '15 min' : 'At your spot';

  return (
    <div className="min-h-full flex flex-col bg-[#F7F8FA]">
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
          Track Request
        </h1>
        <div className="w-8" />
      </header>

      {/* Stylized Vector Map matching Screen 6 */}
      <div className="relative w-full h-[300px] bg-[#ECEFF4] overflow-hidden select-none">
        <svg viewBox="0 0 380 280" className="w-full h-full object-cover" aria-label="Live Technician Route Map">
          {/* City Blocks & Parks */}
          <rect width="380" height="280" fill="#EFF2F6" />
          <path d="M0 40 L120 0 L150 95 L20 140 Z" fill="#E4E9F0" />
          <path d="M180 15 L360 0 L370 110 L210 135 Z" fill="#E4E9F0" />
          <path d="M35 160 L165 135 L190 250 L45 275 Z" fill="#E6ECF2" />
          <path d="M210 155 L365 135 L380 270 L235 275 Z" fill="#E2E8F0" />
          {/* Subtle Green Park */}
          <ellipse cx="300" cy="215" rx="45" ry="26" fill="#DCEBD9" opacity="0.7" />
          <ellipse cx="62" cy="72" rx="34" ry="22" fill="#DCEBD9" opacity="0.65" />

          {/* Road Network Grid */}
          <path d="M0 115 Q140 90 380 145" stroke="#FFFFFF" strokeWidth="11" fill="none" />
          <path d="M95 0 L145 280" stroke="#FFFFFF" strokeWidth="10" fill="none" />
          <path d="M245 0 L215 280" stroke="#FFFFFF" strokeWidth="8" fill="none" />
          <path d="M0 210 L380 185" stroke="#FFFFFF" strokeWidth="7" fill="none" />
          <path d="M145 45 L320 75" stroke="#FFFFFF" strokeWidth="6" fill="none" />

          {/* Subtle Map Labels */}
          <text x="64" y="68" fill="#9CA3AF" fontSize="9" fontWeight="600" transform="rotate(-78 64 68)">
            Link Road
          </text>
          <text x="195" y="75" fill="#9CA3AF" fontSize="9" fontWeight="600" transform="rotate(8 195 75)">
            WE Highway
          </text>

          {/* Blue Route Polyline */}
          <path
            d="M128 182 Q132 146 168 128 Q208 112 246 98"
            stroke="#2563EB"
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* User Location Pulsing Blue Pin */}
          <circle cx="128" cy="182" r="18" fill="#3B82F6" opacity="0.22" className="animate-pulse-pin" />
          <circle cx="128" cy="182" r="7.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />

          {/* Moving Tow Truck Yellow Pin */}
          <g transform={`translate(${markerPos.x - 22}, ${markerPos.y - 22})`} className="transition-all duration-500">
            <circle cx="22" cy="22" r="22" fill="#F5C024" opacity="0.25" />
            <circle cx="22" cy="22" r="17" fill="#F7D147" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
        </svg>

        {/* Crisp Tow Truck Icon inside Moving Pin */}
        <div
          style={{
            left: `${(markerPos.x / 380) * 100}%`,
            top: `${(markerPos.y / 280) * 100}%`,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-500"
        >
          <TowTruckIcon className="w-7 h-7" />
        </div>

        {/* Service Tag */}
        {request && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-[#ECEEF2] text-[11px] font-bold text-[#14171F]">
            {request.serviceName} • {request.id}
          </div>
        )}
      </div>

      {/* Bottom Status Sheet */}
      <div className="flex-1 -mt-5 relative z-10 bg-white rounded-t-[28px] px-4 pt-5 pb-6 shadow-[0_-8px_24px_rgba(17,24,39,0.08)] flex flex-col justify-between">
        <div className="space-y-4">
          {/* Arriving Header */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF6D6] flex items-center justify-center shrink-0">
              <TowTruckIcon className="w-9 h-9" />
            </div>
            <div>
              <h2 className="font-display font-bold text-[16.5px] text-[#14171F] leading-tight">
                {statusHeadline}
              </h2>
              <p className="text-[14px] font-bold text-[#14171F] mt-0.5">
                {step < 3 ? 'Arriving in ' : 'Status: '}
                <span className="text-[#EAB308]">{etaText}</span>
              </p>
            </div>
          </div>

          {/* Technician Card */}
          <div className="p-3.5 rounded-2xl bg-[#F9FAFB] border border-[#ECEEF2] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}images/technician-rohit.jpg`}
                alt={request?.technician?.name || 'Rohit Kumar'}
                className="w-12 h-12 rounded-full object-cover border-2 border-[#F7D147] shadow-xs"
              />
              <div>
                <div className="font-display font-bold text-[14.5px] text-[#14171F]">
                  {request?.technician?.name || 'Rohit Kumar'}
                </div>
                <div className="flex items-center gap-1 text-[12px] text-[#4B5563] font-medium mt-0.5">
                  <Star className="w-3.5 h-3.5 fill-[#F5BD1F] text-[#F5BD1F]" />
                  <span className="font-bold text-[#14171F]">
                    {request?.technician?.rating || '4.8'}
                  </span>
                  <span>({request?.technician?.jobs || '120+ jobs'})</span>
                </div>
              </div>
            </div>

            <a
              href={`tel:${request?.technician?.phone || '8983870815'}`}
              className="w-11 h-11 rounded-full bg-[#FFF4CC] hover:bg-[#FDE68A] text-[#C99100] flex items-center justify-center shadow-xs transition"
              aria-label="Call Technician"
            >
              <Phone className="w-5 h-5 fill-current" />
            </a>
          </div>

          {/* 3-Step Horizontal Progress Bar */}
          <div className="pt-2 px-2">
            <div className="relative flex items-center justify-between">
              {/* Background Line */}
              <div className="absolute left-6 right-6 top-3.5 h-[3px] bg-[#E5E7EB] rounded-full" />
              {/* Active Progress Line */}
              <div
                className="absolute left-6 top-3.5 h-[3px] bg-[#F5BD1F] rounded-full transition-all duration-300"
                style={{
                  width: step === 1 ? '0%' : step === 2 ? '45%' : '82%',
                }}
              />

              {STEPS.map((label, idx) => {
                const stepNum = idx + 1;
                const isDone = step >= stepNum;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => handleStepSelect(stepNum)}
                    className="relative z-10 flex flex-col items-center cursor-pointer group"
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                        isDone
                          ? 'bg-[#F5BD1F] border-[#F5BD1F] text-[#14171F] shadow-xs'
                          : 'bg-white border-[#D1D5DB] text-transparent group-hover:border-[#F5BD1F]'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                    <span
                      className={`mt-1.5 text-[11.5px] font-bold ${
                        isDone ? 'text-[#14171F]' : 'text-[#9CA3AF]'
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Location Footer */}
        {request?.location && (
          <div className="mt-4 pt-3 border-t border-[#F1F3F6] flex items-center justify-between text-[11.5px] text-[#6B7280]">
            <span className="truncate max-w-[75%]">
              <strong className="text-[#14171F]">Pickup:</strong> {request.location}
            </span>
            <span className="font-semibold text-[#C99100]">Live GPS</span>
          </div>
        )}
      </div>
    </div>
  );
}

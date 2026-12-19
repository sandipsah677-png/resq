import React from 'react';
import { ArrowLeft, ChevronRight, Plus } from 'lucide-react';
import ServiceIllustration from '../components/ServiceIllustration';
import BottomNav from '../components/BottomNav';

export default function MyRequestsScreen({
  onBack,
  onNavigate,
  requests,
  onSelectRequest,
}) {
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
            My Requests
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('request')}
            className="p-1.5 -mr-1 rounded-xl hover:bg-[#FFF5D1] text-[#14171F] cursor-pointer"
            title="New Assistance Request"
            aria-label="New Request"
          >
            <Plus className="w-5 h-5 stroke-[2.2]" />
          </button>
        </header>

        <div className="px-4 pt-4 pb-6 space-y-3">
          {requests.map((req) => {
            const isCompleted = req.status === 'Completed';
            return (
              <button
                key={req.id}
                type="button"
                onClick={() => onSelectRequest(req)}
                className="w-full bg-white rounded-[20px] p-3.5 flex items-center justify-between border border-[#EEF0F4] shadow-[0_4px_14px_rgba(17,24,39,0.04)] hover:border-[#F5DFA0] active:scale-[0.99] transition-all cursor-pointer text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-16 h-14 rounded-2xl bg-[#F9FAFB] flex items-center justify-center overflow-hidden shrink-0">
                    {req.serviceId === 'towing' ? (
                      <img
                        src={`${import.meta.env.BASE_URL}images/white-sedan.jpg`}
                        alt={req.serviceName}
                        className="w-15 h-11 object-contain mix-blend-multiply"
                      />
                    ) : (
                      <ServiceIllustration serviceId={req.serviceId} className="w-11 h-11" />
                    )}
                  </div>

                  <div>
                    <div className="font-display font-bold text-[15px] text-[#14171F]">
                      {req.serviceName}
                    </div>
                    <div className="text-[12px] font-medium text-[#6B7280] mt-0.5">
                      {req.dateLabel}
                    </div>
                    <span
                      className={`mt-1.5 inline-block px-3 py-0.5 rounded-full text-[11px] font-bold ${
                        isCompleted
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : 'bg-[#DBEAFE] text-[#1D4ED8]'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                </div>

                <ChevronRight className="w-5 h-5 text-[#9CA3AF] shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      <BottomNav activeScreen="requests" onNavigate={onNavigate} />
    </div>
  );
}

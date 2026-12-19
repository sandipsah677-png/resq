import React from 'react';
import { ArrowLeft, Check, Star } from 'lucide-react';
import { PLANS } from '../data/appData';
import { FiveYearShieldBadge } from '../components/Icons';
import BottomNav from '../components/BottomNav';

export default function SubscriptionScreen({
  onBack,
  onNavigate,
  onSelectPlan,
  activePlan,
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
            Subscription Plans
          </h1>
          <div className="w-8" />
        </header>

        <div className="px-4 pt-4 pb-5">
          <div className="text-center mb-4">
            <h2 className="font-display font-extrabold text-[22px] text-[#14171F]">
              Drive Worry Free
            </h2>
            <p className="text-[12.5px] font-medium text-[#6B7280] mt-0.5">
              Choose the best plan for your vehicle
            </p>
          </div>

          <div className="space-y-3.5">
            {PLANS.map((plan) => {
              const isSubscribed = activePlan?.id === plan.id;

              if (plan.dark) {
                return (
                  <div
                    key={plan.id}
                    className="relative rounded-[22px] overflow-hidden bg-gradient-to-br from-[#23262C] via-[#15171C] to-[#0C0D10] text-white p-4 pt-5 shadow-[0_12px_28px_rgba(15,17,21,0.28)] border border-[#2F333C]"
                  >
                    {/* Best Value Red Ribbon */}
                    <span className="inline-block bg-[#D92D20] text-white text-[10.5px] font-bold px-3 py-0.5 rounded-full shadow-sm mb-2">
                      {plan.badge}
                    </span>

                    <div className="flex items-end justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="font-display font-bold text-[17px] text-white">
                          {plan.name}
                        </h3>
                        <div className="mt-0.5 flex items-baseline gap-1.5">
                          <span className="font-display font-extrabold text-[28px] text-white leading-none">
                            {plan.price}
                          </span>
                          <span className="text-[11.5px] text-gray-300 font-medium">
                            {plan.duration}
                          </span>
                        </div>

                        <ul className="mt-3 space-y-1.5">
                          {plan.features.map((feat) => (
                            <li key={feat} className="flex items-center gap-2 text-[12px] text-gray-200">
                              <span className="w-4 h-4 rounded-full bg-[#F5BD1F] text-[#14171F] flex items-center justify-center shrink-0">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col items-center shrink-0">
                        <FiveYearShieldBadge className="w-[74px] h-[82px] -mt-6 mb-2" />
                        <button
                          type="button"
                          onClick={() => onSelectPlan(plan)}
                          className="px-4 py-2 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-extrabold text-[12px] shadow-md hover:brightness-95 active:scale-[0.97] transition cursor-pointer"
                        >
                          {isSubscribed ? 'Active Plan ✓' : 'Subscribe Now'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={plan.id}
                  className="relative rounded-[22px] bg-white p-4 border border-[#ECEEF2] shadow-[0_4px_16px_rgba(17,24,39,0.05)]"
                >
                  {/* Top-Right Most Popular Circular Badge */}
                  {plan.badgeType === 'gold-circle' && (
                    <div className="absolute top-3.5 right-3.5 w-[54px] h-[54px] rounded-full bg-gradient-to-b from-[#FFE676] to-[#F5C024] flex flex-col items-center justify-center text-center shadow-sm border border-[#F3D166]">
                      <Star className="w-3.5 h-3.5 fill-[#14171F] text-[#14171F]" />
                      <span className="text-[9.5px] font-extrabold leading-[1.05] text-[#14171F] mt-0.5">
                        Most
                        <br />
                        Popular
                      </span>
                    </div>
                  )}

                  <h3 className="font-display font-bold text-[16px] text-[#14171F]">
                    {plan.name}
                  </h3>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display font-extrabold text-[28px] text-[#14171F] leading-none">
                      {plan.price}
                    </span>
                    <span className="text-[11.5px] text-[#6B7280] font-medium">
                      {plan.duration}
                    </span>
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-2">
                    <ul className="space-y-1.5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-[12px] text-[#374151] font-medium">
                          <span className="w-4 h-4 rounded-full bg-[#F5BD1F] text-[#14171F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan)}
                      className={`px-4 py-2 rounded-full font-bold text-[12px] shrink-0 transition cursor-pointer ${
                        isSubscribed
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-[#FBE69B] hover:bg-[#F7D76B] text-[#14171F] shadow-xs active:scale-[0.97]'
                      }`}
                    >
                      {isSubscribed ? 'Active Plan ✓' : 'Subscribe Now'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <BottomNav activeScreen="subscription" onNavigate={onNavigate} />
    </div>
  );
}

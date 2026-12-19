import React, { useState } from 'react';
import {
  X,
  Phone,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  CreditCard,
  Crown,
  HelpCircle,
  Info,
  LogOut,
  RotateCcw,
  Sparkles,
  MessageCircle,
  ChevronRight,
} from 'lucide-react';
import { HOTLINE_DISPLAY, HOTLINE_TEL } from '../data/appData';
import { ResQLogo } from './Icons';

export function SideMenuDrawer({
  isOpen,
  onClose,
  onNavigate,
  onReplaySplash,
  user,
  activePlan,
}) {
  if (!isOpen) return null;

  const menuLinks = [
    { label: 'Home Dashboard', screen: 'home' },
    { label: 'Request Assistance', screen: 'request' },
    { label: 'Our Services', screen: 'services' },
    { label: 'Subscription Plans', screen: 'subscription' },
    { label: 'My Requests', screen: 'requests' },
    { label: 'Track Active Request', screen: 'track' },
    { label: 'Profile & Settings', screen: 'profile' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-black/45 backdrop-blur-[2px]">
      <div className="relative w-full max-w-[430px] h-full flex">
        <div className="w-[80%] max-w-[310px] h-full bg-white shadow-2xl flex flex-col justify-between p-5 animate-[fadeIn_0.2s_ease-out]">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#ECEEF2]">
              <ResQLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-600 cursor-pointer"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-br from-[#FFF9E2] to-[#FFFDF5] border border-[#F5E096]">
              <div className="text-xs font-semibold text-[#8A6700] uppercase tracking-wider">
                Active Member
              </div>
              <div className="mt-0.5 font-bold text-[#14171F] text-base">{user.name}</div>
              <div className="text-xs text-[#4B5563] mt-0.5">
                {activePlan ? `${activePlan.name} Active` : 'Pay-per-use Member'} • Maharashtra
              </div>
            </div>

            <div className="mt-4 space-y-1">
              {menuLinks.map((item) => (
                <button
                  key={item.screen}
                  type="button"
                  onClick={() => {
                    onNavigate(item.screen);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-[#1F242D] hover:bg-[#FFF7DC] transition-colors cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#ECEEF2]">
            <button
              type="button"
              onClick={() => {
                onReplaySplash();
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#374151] hover:bg-gray-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Welcome Splash
            </button>
            <a
              href={`tel:${HOTLINE_TEL}`}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-gradient-to-r from-[#FAD246] to-[#F4B91A] text-[#14171F] font-bold text-sm shadow-sm"
            >
              <Phone className="w-4 h-4 fill-current" />
              Call {HOTLINE_DISPLAY}
            </a>
          </div>
        </div>
        <div className="flex-1" onClick={onClose} />
      </div>
    </div>
  );
}

export function NotificationsSheet({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onOpenTrack,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px]">
      <div className="w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-[#ECEEF2]">
          <div>
            <h3 className="font-display font-bold text-lg text-[#14171F]">Notifications</h3>
            <p className="text-xs text-[#6B7280]">Live roadside updates & alerts</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs font-semibold text-[#C99100] hover:underline cursor-pointer"
            >
              Mark all read
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-3 space-y-2.5 overflow-y-auto no-scrollbar pr-0.5">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                onClose();
                onOpenTrack();
              }}
              className={`w-full text-left p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                n.unread
                  ? 'bg-[#FFFBEF] border-[#F5DFA0]'
                  : 'bg-[#F9FAFB] border-[#ECEEF2]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-[#14171F] flex items-center gap-1.5">
                  {n.unread && <span className="w-2 h-2 rounded-full bg-[#F5BD1F]" />}
                  {n.title}
                </span>
                <span className="text-[11px] text-[#6B7280]">{n.time}</span>
              </div>
              <p className="mt-1 text-xs text-[#4B5563] leading-relaxed">{n.body}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactSupportModal({ isOpen, onClose, onRequestNow }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-4">
      <div className="w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#ECEEF2]">
          <div>
            <h3 className="font-display font-bold text-lg text-[#14171F]">24x7 Support</h3>
            <p className="text-xs text-[#6B7280]">Quick & Quantum Roadside Desk — Maharashtra</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#1C1E22] to-[#111317] text-white flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#F7D147] font-bold">
                Emergency Helpline
              </div>
              <div className="text-2xl font-display font-extrabold mt-0.5">{HOTLINE_DISPLAY}</div>
              <div className="text-xs text-gray-300 mt-1">Average dispatch time: 15 minutes</div>
            </div>
            <a
              href={`tel:${HOTLINE_TEL}`}
              className="w-12 h-12 rounded-full bg-gradient-to-b from-[#FFE055] to-[#F4B91A] text-[#14171F] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              aria-label="Call Emergency Helpline"
            >
              <Phone className="w-5 h-5 fill-current" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-2xl bg-[#F9FAFB] border border-[#ECEEF2]">
              <MapPin className="w-4 h-4 text-[#D99B07] mb-1" />
              <div className="text-xs font-bold text-[#14171F]">Coverage Area</div>
              <div className="text-[11px] text-[#6B7280] mt-0.5">
                Mumbai, Pune, Nashik, Nagpur & All Highways
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[#F9FAFB] border border-[#ECEEF2]">
              <MessageCircle className="w-4 h-4 text-[#D99B07] mb-1" />
              <div className="text-xs font-bold text-[#14171F]">Support Email</div>
              <div className="text-[11px] text-[#6B7280] mt-0.5 break-all">
                help@resq2roadside.in
              </div>
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestNow();
              }}
              className="flex-1 py-3 rounded-full border border-[#E5E7EB] font-bold text-sm text-[#14171F] hover:bg-gray-50 cursor-pointer"
            >
              Request Online
            </button>
            <a
              href={`tel:${HOTLINE_TEL}`}
              className="flex-1 py-3 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              <Phone className="w-4 h-4 fill-current" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SubscribePlanModal({ plan, onClose, onConfirm }) {
  const [vehicleNo, setVehicleNo] = useState('MH 12 AB 4521');
  const [paymentMethod, setPaymentMethod] = useState('UPI (GPay / PhonePe)');
  const [success, setSuccess] = useState(false);

  if (!plan) return null;

  const handlePay = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      onConfirm(plan, vehicleNo, paymentMethod);
      setSuccess(false);
    }, 950);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px]">
      <div className="w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#ECEEF2]">
          <div>
            <h3 className="font-display font-bold text-lg text-[#14171F]">
              Activate {plan.name}
            </h3>
            <p className="text-xs text-[#6B7280]">Instant digital roadside membership</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="py-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h4 className="mt-3 font-display font-bold text-lg text-[#14171F]">
              Membership Activated!
            </h4>
            <p className="text-xs text-[#6B7280] mt-1">
              {plan.name} is now active for vehicle {vehicleNo}.
            </p>
          </div>
        ) : (
          <form onSubmit={handlePay} className="mt-4 space-y-3.5">
            <div className="p-3.5 rounded-2xl bg-[#FFFBEF] border border-[#F5DFA0] flex items-center justify-between">
              <div>
                <div className="font-bold text-sm text-[#14171F]">{plan.name}</div>
                <div className="text-xs text-[#6B7280]">{plan.features.join(' • ')}</div>
              </div>
              <div className="text-right">
                <div className="font-display font-extrabold text-xl text-[#14171F]">
                  {plan.price}
                </div>
                <div className="text-[11px] text-[#6B7280]">{plan.duration}</div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#374151] mb-1">
                Vehicle Registration Number
              </label>
              <input
                type="text"
                required
                value={vehicleNo}
                onChange={(e) => setVehicleNo(e.target.value.toUpperCase())}
                placeholder="e.g. MH 02 DN 8821"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] text-[16px] font-semibold focus:outline-none focus:border-[#F4C430]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#374151] mb-1">
                Payment Method
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['UPI (GPay / PhonePe)', 'Debit / Credit Card'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPaymentMethod(m)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      paymentMethod === m
                        ? 'bg-[#FFF7DC] border-[#F4C430] text-[#14171F]'
                        : 'bg-white border-[#E5E7EB] text-[#6B7280]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-sm shadow-md hover:brightness-95 transition cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Pay {plan.price} & Activate Now
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function ProfileDetailModal({
  section,
  onClose,
  user,
  onSaveUser,
  activePlan,
  payments,
  onGoToPlans,
  onLogoutConfirm,
}) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);

  if (!section) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px]">
      <div className="w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl max-h-[82vh] flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-[#ECEEF2]">
          <h3 className="font-display font-bold text-lg text-[#14171F]">
            {section === 'edit' && 'Edit Profile'}
            {section === 'subscriptions' && 'My Subscriptions'}
            {section === 'payments' && 'Payment History'}
            {section === 'help' && 'Help & Support'}
            {section === 'about' && 'About ResQ²'}
            {section === 'logout' && 'Logout'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 overflow-y-auto no-scrollbar">
          {section === 'edit' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSaveUser({ name: name.trim() || user.name, phone: phone.trim() || user.phone });
                onClose();
              }}
              className="space-y-3.5"
            >
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] text-[16px] font-medium focus:outline-none focus:border-[#F4C430]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] text-[16px] font-medium focus:outline-none focus:border-[#F4C430]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-sm cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          )}

          {section === 'subscriptions' && (
            <div className="space-y-3">
              {activePlan ? (
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#1C1E22] to-[#111317] text-white">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5BD1F] text-[#14171F] text-[11px] font-bold">
                      <Crown className="w-3 h-3" /> Active Plan
                    </span>
                    <span className="text-xs text-emerald-400 font-semibold">Valid Across Maharashtra</span>
                  </div>
                  <div className="mt-3 font-display font-bold text-xl">{activePlan.name}</div>
                  <div className="text-xs text-gray-300 mt-1">
                    Vehicle: {activePlan.vehicleNo || 'MH 12 AB 4521'} • Unlimited 24x7 Assistance
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#ECEEF2] text-center">
                  <p className="text-sm font-semibold text-[#14171F]">No active subscription yet</p>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Choose a 1-Year or 5-Year plan for worry-free driving.
                  </p>
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToPlans();
                }}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-sm cursor-pointer"
              >
                Explore / Upgrade Plans
              </button>
            </div>
          )}

          {section === 'payments' && (
            <div className="space-y-2.5">
              {payments.map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 rounded-2xl bg-[#F9FAFB] border border-[#ECEEF2] flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#FFF5D1] text-[#D49B00] flex items-center justify-center">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#14171F]">{p.title}</div>
                      <div className="text-[11px] text-[#6B7280]">
                        {p.date} • {p.method}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-[#14171F]">{p.amount}</div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {p.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === 'help' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#FFFBEF] border border-[#F5DFA0] flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-[#D99B07] shrink-0" />
                <div className="text-xs text-[#374151]">
                  Need immediate roadside help? Call our 24x7 dispatch desk at{' '}
                  <strong className="text-[#14171F]">{HOTLINE_DISPLAY}</strong>.
                </div>
              </div>
              <div className="space-y-2 text-xs text-[#4B5563]">
                <div className="p-3 rounded-xl bg-[#F9FAFB] border border-[#ECEEF2]">
                  <div className="font-bold text-[#14171F]">How fast will a technician arrive?</div>
                  <div className="mt-0.5">Average arrival time is 15-20 minutes across major Maharashtra cities and highways.</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F9FAFB] border border-[#ECEEF2]">
                  <div className="font-bold text-[#14171F]">Are towing & jump starts covered?</div>
                  <div className="mt-0.5">Yes, all 6 roadside services are included under our 1-Year and 5-Year plans.</div>
                </div>
              </div>
              <a
                href={`tel:${HOTLINE_TEL}`}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 fill-current" />
                Call {HOTLINE_DISPLAY}
              </a>
            </div>
          )}

          {section === 'about' && (
            <div className="space-y-3 text-center">
              <ResQLogo size="sm" showTagline />
              <p className="text-xs text-[#4B5563] leading-relaxed">
                ResQ² (Quick and Quantum Roadside Assistance) provides 24x7 rapid emergency towing,
                battery jump start, fuel delivery, tyre change, lockout assistance, and minor
                repairs across Maharashtra.
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5D1] text-[#B8860B] text-xs font-bold">
                <ShieldCheck className="w-4 h-4" /> Drive Worry Free
              </div>
            </div>
          )}

          {section === 'logout' && (
            <div className="text-center space-y-4 py-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-red-50 text-red-600 flex items-center justify-center">
                <LogOut className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-sm text-[#14171F]">Sign out of ResQ²?</p>
                <p className="text-xs text-[#6B7280] mt-1">
                  You will return to the welcome screen. Your requests and plans remain saved.
                </p>
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-full border border-[#E5E7EB] text-sm font-semibold text-[#374151] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLogoutConfirm();
                  }}
                  className="flex-1 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

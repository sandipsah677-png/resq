import React, { useState, useEffect } from 'react';
import {
  Menu,
  Bell,
  ChevronDown,
  ShieldCheck,
  Headphones,
  Gem,
  CheckCircle2,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  ADMIN_KPIS,
  INITIAL_ADMIN_PLANS,
  INITIAL_ADMIN_REQUESTS,
  INITIAL_CUSTOMERS,
  INITIAL_ADMIN_PAYMENTS,
  INITIAL_MECHANICS,
  ADMIN_NOTIFICATIONS,
} from '../data/adminData';
import { supabase } from '../lib/supabase';
import AdminSidebar from './AdminSidebar';
import AdminDashboardView from './AdminDashboardView';
import { AdminSubView, PlanFormModal, RequestInspectModal } from './AdminSubViews';

export default function AdminApp() {
  const baseUrl = import.meta.env.BASE_URL;
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [plans, setPlans] = useState(INITIAL_ADMIN_PLANS);
  const [requests, setRequests] = useState(INITIAL_ADMIN_REQUESTS);
  const [customers] = useState(INITIAL_CUSTOMERS);
  const [payments, setPayments] = useState(INITIAL_ADMIN_PAYMENTS);
  const [mechanics, setMechanics] = useState(INITIAL_MECHANICS);
  const [notifications, setNotifications] = useState(ADMIN_NOTIFICATIONS);

  const [planModalState, setPlanModalState] = useState({ open: false, plan: null });
  const [inspectedRequest, setInspectedRequest] = useState(null);
  const [liveMapOpen, setLiveMapOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? '' : curr));
    }, 2800);
  };

  // Load public catalog plans from Supabase if available
  useEffect(() => {
    supabase
      .from('plans_catalog')
      .select('*')
      .order('sort_order')
      .then(({ data }) => {
        if (data && data.length > 0) {
          setPlans(
            data.map((p) => ({
              id: p.id,
              name: p.name,
              price: p.price,
              numericPrice: p.numeric_price,
              duration: p.duration,
              popular: p.id === 'plan-1y-qr',
              dark: p.id === 'plan-1y-qr',
              features: Array.isArray(p.features) ? p.features : [],
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleSavePlan = (savedPlan) => {
    setPlans((prev) => {
      const exists = prev.some((p) => p.id === savedPlan.id);
      if (exists) {
        return prev.map((p) => (p.id === savedPlan.id ? savedPlan : p));
      }
      return [...prev, savedPlan];
    });
    setPlanModalState({ open: false, plan: null });
    showToast(`Plan "${savedPlan.name}" saved`);
  };

  const handleDeletePlan = (planId) => {
    setPlans((prev) => prev.filter((p) => p.id !== planId));
    showToast('Plan removed');
  };

  const handleUpdateRequestStatus = (reqCode, nextStatus) => {
    setRequests((prev) =>
      prev.map((r) =>
        (r.code || r.id) === reqCode ? { ...r, status: nextStatus } : r
      )
    );
    showToast(`Request ${reqCode} marked as ${nextStatus}`);
  };

  const handleToggleMechanicStatus = (mechId) => {
    setMechanics((prev) =>
      prev.map((m) =>
        m.id === mechId
          ? { ...m, status: m.status === 'Online' ? 'Offline' : 'Online' }
          : m
      )
    );
  };

  return (
    <div className="min-h-dvh lg:h-dvh w-full bg-[#F2F4F8] flex overflow-hidden">
      {/* Left Dark Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={() => {
          showToast('Signed out of Admin Session');
          setTimeout(() => {
            window.location.href = baseUrl;
          }, 700);
        }}
      />

      {/* Right Workspace Column */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-[#ECEEF3] px-4 sm:px-6 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl bg-[#F5F7FA] hover:bg-[#FFF5D1] text-[#14171F] cursor-pointer"
              aria-label="Toggle navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-display font-extrabold text-[18px] sm:text-[20px] text-[#14171F] leading-tight">
                Admin Panel
              </h1>
              <p className="text-[11.5px] text-[#6B7280] font-medium">
                Welcome Back, Admin
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              className="relative p-2 rounded-xl hover:bg-[#F5F7FA] text-[#14171F] cursor-pointer"
              aria-label="Admin Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#EF4444] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setAdminMenuOpen((v) => !v)}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full hover:bg-[#F5F7FA] cursor-pointer"
              >
                <img
                  src={`${baseUrl}images/technician-rohit.jpg`}
                  alt="Admin"
                  className="w-8 h-8 rounded-full object-cover border border-[#F5BD1F]"
                />
                <span className="text-xs font-bold text-[#14171F] hidden sm:inline">
                  Admin
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>

              {adminMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-[#ECEEF2] py-1.5 z-40 text-xs font-semibold">
                  <a
                    href={baseUrl}
                    className="flex items-center justify-between px-3.5 py-2 text-[#14171F] hover:bg-[#FFF5D1]"
                  >
                    <span>Open Mobile App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('settings');
                      setAdminMenuOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-2 text-[#374151] hover:bg-gray-50 cursor-pointer"
                  >
                    Admin Settings
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-5">
          {toast && (
            <div className="fixed top-16 right-5 z-50 bg-[#14171F] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F7D147]" />
              <span>{toast}</span>
            </div>
          )}

          {activeTab === 'dashboard' ? (
            <AdminDashboardView
              kpis={ADMIN_KPIS}
              plans={plans}
              requests={requests}
              customers={customers}
              payments={payments}
              mechanics={mechanics}
              onNavigateTab={setActiveTab}
              onAddPlan={() => setPlanModalState({ open: true, plan: null })}
              onEditPlan={(plan) => setPlanModalState({ open: true, plan })}
              onDeletePlan={handleDeletePlan}
              onInspectRequest={(req) => setInspectedRequest(req)}
              onOpenLiveMap={() => setLiveMapOpen(true)}
              onToggleMechanicStatus={handleToggleMechanicStatus}
            />
          ) : (
            <AdminSubView
              tab={activeTab}
              plans={plans}
              requests={requests}
              customers={customers}
              payments={payments}
              mechanics={mechanics}
              notifications={notifications}
              onAddPlan={() => setPlanModalState({ open: true, plan: null })}
              onEditPlan={(plan) => setPlanModalState({ open: true, plan })}
              onDeletePlan={handleDeletePlan}
              onInspectRequest={(req) => setInspectedRequest(req)}
              onUpdateRequestStatus={handleUpdateRequestStatus}
              onToggleMechanicStatus={handleToggleMechanicStatus}
              onMarkNotificationsRead={() =>
                setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
              }
              onShowToast={showToast}
            />
          )}
        </main>

        {/* Bottom Footer Bar matching UI */}
        <footer className="bg-white border-t border-[#ECEEF3] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#374151] shrink-0">
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#14171F]" /> Secure &amp; Trusted
            </span>
            <span className="text-gray-300 hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Headphones className="w-4 h-4 text-[#14171F]" /> 24×7 Support
            </span>
            <span className="text-gray-300 hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Gem className="w-4 h-4 text-[#14171F]" /> Quantum Quest Innovations
            </span>
          </div>

          <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-extrabold text-[11px] shadow-xs">
            ResQ² Admin Panel v1.0
          </span>
        </footer>
      </div>

      {/* Modals */}
      <PlanFormModal
        key={planModalState.plan?.id || (planModalState.open ? 'new' : 'closed')}
        plan={planModalState.plan}
        isOpen={planModalState.open}
        onClose={() => setPlanModalState({ open: false, plan: null })}
        onSave={handleSavePlan}
      />

      <RequestInspectModal
        request={inspectedRequest}
        onClose={() => setInspectedRequest(null)}
        onUpdateStatus={handleUpdateRequestStatus}
      />

      {liveMapOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl p-5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#ECEEF2]">
              <div>
                <h3 className="font-display font-bold text-lg text-[#14171F]">
                  Live Fleet &amp; Customer Tracking
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Active Dispatches across Bhopal, Indore, Ujjain &amp; Maharashtra
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLiveMapOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-[#ECEFF4] h-[300px] border border-[#E5E7EB]">
              <svg viewBox="0 0 500 260" className="w-full h-full object-cover">
                <rect width="500" height="260" fill="#EFF2F6" />
                <path d="M0 40 L160 0 L200 120 L25 170 Z" fill="#E3E8F0" />
                <path d="M230 15 L470 0 L485 130 L260 165 Z" fill="#E3E8F0" />
                <path d="M0 125 Q210 100 500 150" stroke="#FFFFFF" strokeWidth="12" fill="none" />
                <path d="M120 0 L170 260" stroke="#FFFFFF" strokeWidth="10" fill="none" />
                <path d="M330 0 L290 260" stroke="#FFFFFF" strokeWidth="9" fill="none" />
                <path
                  d="M95 145 L165 188 Q240 165 320 142 L395 132"
                  stroke="#2563EB"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="95" cy="145" r="18" fill="#3B82F6" opacity="0.25" className="animate-pulse-pin" />
                <circle cx="95" cy="145" r="8" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />
              </svg>
              <div className="absolute left-[13%] top-[36%] px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-bold shadow">
                Customer: Sandeep Sah
              </div>
              <div className="absolute right-[10%] top-[36%] flex flex-col items-center">
                <img
                  src={`${baseUrl}images/technician-rohit.jpg`}
                  alt="Mechanic"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#F5BD1F] shadow-md"
                />
                <span className="-mt-1 px-3 py-0.5 rounded-full bg-[#F5BD1F] text-[#14171F] text-xs font-extrabold">
                  Ramesh Kumar • 12 min
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

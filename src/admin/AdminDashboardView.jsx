import React, { useState } from 'react';
import {
  Users,
  Crown,
  Wrench,
  IndianRupee,
  BarChart3,
  Check,
  Eye,
  MapPin,
  Clock,
  CreditCard,
  Star,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { REVENUE_SERIES } from '../data/adminData';

function KpiIcon({ id, isDark }) {
  const cls = `w-7 h-7 ${isDark ? 'text-white' : 'text-[#14171F]'}`;
  switch (id) {
    case 'customers':
      return <Users className={cls} />;
    case 'subscriptions':
      return <Crown className={cls} />;
    case 'requests':
      return <Wrench className={cls} />;
    default:
      return <IndianRupee className={cls} />;
  }
}

export function StatusPill({ status }) {
  const styles = {
    Assigned: 'bg-[#DCFCE7] text-[#15803D]',
    'In Progress': 'bg-[#DBEAFE] text-[#1D4ED8]',
    'On the Way': 'bg-[#FEF3C7] text-[#B45309]',
    Completed: 'bg-[#DCFCE7] text-[#15803D]',
    Closed: 'bg-[#F3F4F6] text-[#4B5563]',
    Active: 'bg-[#DCFCE7] text-[#15803D]',
    Paid: 'bg-[#DCFCE7] text-[#15803D]',
    Online: 'bg-[#DCFCE7] text-[#15803D]',
    Offline: 'bg-[#F3F4F6] text-[#6B7280]',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
        styles[status] || 'bg-gray-100 text-gray-700'
      }`}
    >
      {status}
    </span>
  );
}

export function PersonAvatar({ src, name }) {
  const baseUrl = import.meta.env.BASE_URL;
  if (!src) {
    return (
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FFE082] to-[#F5BD1F] text-[#14171F] font-bold text-xs flex items-center justify-center border border-white shadow-xs shrink-0">
        {name
          .split(' ')
          .map((p) => p[0])
          .join('')
          .slice(0, 2)}
      </div>
    );
  }
  return (
    <img
      src={`${baseUrl}${src}`}
      alt={name}
      className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] shrink-0"
    />
  );
}

export default function AdminDashboardView({
  kpis,
  plans,
  requests,
  customers,
  payments,
  mechanics,
  onNavigateTab,
  onAddPlan,
  onEditPlan,
  onDeletePlan,
  onInspectRequest,
  onOpenLiveMap,
  onToggleMechanicStatus,
}) {
  const [range, setRange] = useState('Last 6 Months');
  const series = REVENUE_SERIES[range] || REVENUE_SERIES['Last 6 Months'];
  const [activeIdx, setActiveIdx] = useState(series.length - 1);
  const baseUrl = import.meta.env.BASE_URL;

  // Chart coordinates
  const chartW = 480;
  const chartH = 165;
  const padL = 36;
  const padR = 18;
  const padT = 18;
  const padB = 26;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const maxY = 15;

  const points = series.map((pt, i) => {
    const x = padL + (i / (series.length - 1)) * innerW;
    const y = padT + innerH - (pt.value / maxY) * innerH;
    return { ...pt, x, y };
  });

  const polylineStr = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaStr = `M ${points[0].x},${padT + innerH} L ${points
    .map((p) => `${p.x},${p.y}`)
    .join(' L ')} L ${points[points.length - 1].x},${padT + innerH} Z`;

  const activePoint = points[Math.min(activeIdx, points.length - 1)];

  return (
    <div className="space-y-4">
      {/* Row 1: 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const isDark = kpi.theme === 'dark';
          return (
            <div
              key={kpi.id}
              className={`rounded-2xl px-5 py-4 flex items-center gap-4 shadow-[0_6px_20px_rgba(17,24,39,0.08)] transition-transform hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-gradient-to-br from-[#23262E] via-[#17191F] to-[#101216] text-white'
                  : 'bg-gradient-to-br from-[#FFE15A] via-[#F7CB34] to-[#F0B416] text-[#14171F]'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  isDark ? 'bg-white/10' : 'bg-white/35'
                }`}
              >
                <KpiIcon id={kpi.id} isDark={isDark} />
              </div>
              <div className="min-w-0">
                <div
                  className={`text-[12px] font-semibold truncate ${
                    isDark ? 'text-gray-300' : 'text-[#3D2E00]'
                  }`}
                >
                  {kpi.label}
                </div>
                <div className="font-display font-extrabold text-[23px] leading-tight mt-0.5">
                  {kpi.value}
                </div>
                <div className="flex items-center gap-1 text-[11.5px] font-bold mt-0.5">
                  <span className={isDark ? 'text-emerald-400' : 'text-emerald-700'}>
                    ↑ {kpi.trend}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Revenue Overview + Subscription Plans */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Revenue Overview */}
        <div className="xl:col-span-5 bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-[0_4px_16px_rgba(17,24,39,0.04)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF5D1] text-[#D99B07] flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h2 className="font-display font-bold text-[15px] text-[#14171F]">
                Revenue Overview
              </h2>
            </div>

            <select
              value={range}
              onChange={(e) => {
                setRange(e.target.value);
                setActiveIdx(5);
              }}
              className="text-xs font-semibold bg-[#F8F9FB] border border-[#E5E7EB] rounded-lg px-2.5 py-1.5 text-[#374151] focus:outline-none cursor-pointer"
            >
              <option value="Last 6 Months">Last 6 Months</option>
              <option value="Last 12 Months">Last 12 Months</option>
            </select>
          </div>

          <div className="relative w-full">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5BD1F" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#F5BD1F" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Y Grid lines */}
              {[0, 5, 10, 15].map((val) => {
                const y = padT + innerH - (val / maxY) * innerH;
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke="#EEF0F4"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 3.5}
                      textAnchor="end"
                      fill="#6B7280"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {val}L
                    </text>
                  </g>
                );
              })}

              {/* Area & Line */}
              <path d={areaStr} fill="url(#revAreaGrad)" />
              <polyline
                fill="none"
                stroke="#F5BD1F"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylineStr}
              />

              {/* X labels & Data dots */}
              {points.map((pt, idx) => (
                <g
                  key={pt.month}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer"
                >
                  <text
                    x={pt.x}
                    y={chartH - 6}
                    textAnchor="middle"
                    fill="#6B7280"
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    {pt.month}
                  </text>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={idx === activeIdx ? 6.5 : 4.5}
                    fill="#F5BD1F"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              ))}

              {/* Floating Dark Tooltip */}
              {activePoint && (
                <g
                  transform={`translate(${Math.min(
                    Math.max(activePoint.x - 52, padL),
                    chartW - 115
                  )}, ${Math.max(activePoint.y - 46, 2)})`}
                >
                  <rect width="104" height="36" rx="8" fill="#181B22" />
                  <text
                    x="52"
                    y="15"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {activePoint.amount}
                  </text>
                  <text
                    x="52"
                    y="28"
                    textAnchor="middle"
                    fill="#D1D5DB"
                    fontSize="9.5"
                    fontWeight="500"
                  >
                    ({activePoint.month})
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Subscription Plans */}
        <div className="xl:col-span-7 bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-[0_4px_16px_rgba(17,24,39,0.04)]">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF5D1] text-[#D99B07] flex items-center justify-center">
                <Crown className="w-4 h-4" />
              </div>
              <h2 className="font-display font-bold text-[15px] text-[#14171F]">
                Subscription Plans
              </h2>
            </div>

            <button
              type="button"
              onClick={onAddPlan}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-xs shadow-xs hover:brightness-95 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              Add Plan
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {plans.slice(0, 3).map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-3.5 border flex flex-col justify-between transition ${
                  plan.dark
                    ? 'bg-gradient-to-b from-[#23262E] to-[#111317] text-white border-[#2E323B] shadow-md'
                    : 'bg-[#FAFBFD] text-[#14171F] border-[#E6E9F0]'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-extrabold text-[10px] shadow-xs">
                    Popular
                  </span>
                )}

                <div>
                  <div className="font-display font-bold text-[13px]">{plan.name}</div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-display font-extrabold text-[22px] leading-none">
                      {plan.price}
                    </span>
                    <span
                      className={`text-[10.5px] ${
                        plan.dark ? 'text-gray-300' : 'text-[#6B7280]'
                      }`}
                    >
                      {plan.duration}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-center gap-1.5 text-[11px] ${
                          plan.dark ? 'text-gray-200' : 'text-[#374151]'
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full bg-[#F5BD1F] text-[#14171F] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEditPlan(plan)}
                    className="flex-1 py-1.5 rounded-lg bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-[11px] cursor-pointer hover:brightness-95"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePlan(plan.id)}
                    className={`flex-1 py-1.5 rounded-lg font-bold text-[11px] cursor-pointer ${
                      plan.dark
                        ? 'bg-white/12 text-white hover:bg-white/20'
                        : 'bg-[#EEF0F4] text-[#374151] hover:bg-gray-200'
                    }`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Recent Service Requests + Live Tracking */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Recent Service Requests */}
        <div className="xl:col-span-7 bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-[0_4px_16px_rgba(17,24,39,0.04)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF5D1] text-[#D99B07] flex items-center justify-center">
                <Wrench className="w-4 h-4" />
              </div>
              <h2 className="font-display font-bold text-[15px] text-[#14171F]">
                Recent Service Requests
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigateTab('requests')}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5F7FA] hover:bg-[#FFF5D1] text-[11.5px] font-bold text-[#14171F] cursor-pointer transition"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#ECEEF2] text-[11.5px] text-[#6B7280] font-semibold">
                  <th className="py-2 pr-2">#</th>
                  <th className="py-2 px-2">Customer</th>
                  <th className="py-2 px-2">Service</th>
                  <th className="py-2 px-2">Location</th>
                  <th className="py-2 px-2">Status</th>
                  <th className="py-2 pl-2 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6] text-[12.5px]">
                {requests.slice(0, 5).map((req, i) => (
                  <tr key={req.code || req.id} className="hover:bg-[#FAFBFD]">
                    <td className="py-2.5 pr-2 font-semibold text-[#6B7280]">{i + 1}</td>
                    <td className="py-2.5 px-2 font-bold text-[#14171F] whitespace-nowrap">
                      {req.customer}
                    </td>
                    <td className="py-2.5 px-2 text-[#374151] whitespace-nowrap">
                      {req.service}
                    </td>
                    <td className="py-2.5 px-2 text-[#4B5563] whitespace-nowrap">
                      {req.location}
                    </td>
                    <td className="py-2.5 px-2">
                      <StatusPill status={req.status} />
                    </td>
                    <td className="py-2.5 pl-2 text-center">
                      <button
                        type="button"
                        onClick={() => onInspectRequest(req)}
                        className="p-1.5 rounded-lg hover:bg-[#FFF5D1] text-[#374151] cursor-pointer"
                        title="Inspect & Update Request"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Tracking Map Card */}
        <div className="xl:col-span-5 bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-[0_4px_16px_rgba(17,24,39,0.04)] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF5D1] text-[#D99B07] flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <h2 className="font-display font-bold text-[15px] text-[#14171F]">
                Live Tracking
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenLiveMap}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5F7FA] hover:bg-[#FFF5D1] text-[11.5px] font-bold text-[#14171F] cursor-pointer transition"
            >
              View Live Map <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative rounded-2xl overflow-hidden bg-[#ECEFF4] h-[205px] border border-[#E5E7EB]">
            <svg viewBox="0 0 400 200" className="w-full h-full object-cover">
              <rect width="400" height="200" fill="#EFF2F6" />
              <path d="M0 30 L120 0 L150 90 L20 130 Z" fill="#E3E8F0" />
              <path d="M180 10 L360 0 L380 105 L210 130 Z" fill="#E3E8F0" />
              <ellipse cx="320" cy="160" rx="50" ry="26" fill="#DCEBD9" opacity="0.7" />
              <ellipse cx="65" cy="165" rx="40" ry="22" fill="#DCEBD9" opacity="0.6" />
              <path d="M0 95 Q160 75 400 120" stroke="#FFFFFF" strokeWidth="10" fill="none" />
              <path d="M90 0 L135 200" stroke="#FFFFFF" strokeWidth="9" fill="none" />
              <path d="M255 0 L225 200" stroke="#FFFFFF" strokeWidth="8" fill="none" />
              <path d="M0 165 L400 148" stroke="#FFFFFF" strokeWidth="7" fill="none" />
              {/* Blue active route */}
              <path
                d="M72 115 L128 148 Q185 128 245 112 L310 104"
                stroke="#2563EB"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Pulsing customer pin */}
              <circle cx="72" cy="115" r="16" fill="#3B82F6" opacity="0.25" className="animate-pulse-pin" />
              <circle cx="72" cy="115" r="6.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
            </svg>

            {/* Customer Pill */}
            <div className="absolute left-[11%] top-[34%] px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white text-[10.5px] font-bold shadow-sm">
              Customer
            </div>

            {/* Car icon along route */}
            <div className="absolute left-[46%] top-[47%] -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#E5E7EB] flex items-center justify-center">
              <img
                src={`${baseUrl}images/white-sedan.jpg`}
                alt="Transit Vehicle"
                className="w-7 h-5 object-contain"
              />
            </div>

            {/* Mechanic Avatar + Badge */}
            <div className="absolute right-[10%] top-[38%] flex flex-col items-center">
              <img
                src={`${baseUrl}images/technician-rohit.jpg`}
                alt="Mechanic"
                className="w-10 h-10 rounded-full object-cover border-2 border-[#F5BD1F] shadow-md"
              />
              <span className="-mt-1 px-2.5 py-0.5 rounded-full bg-[#F5BD1F] text-[#14171F] text-[10px] font-extrabold shadow-xs">
                Mechanic
              </span>
            </div>

            {/* Floating ETA Card */}
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs rounded-xl px-3.5 py-2 shadow-md border border-[#ECEEF2] text-center">
              <div className="text-[10px] font-bold text-[#6B7280] uppercase">ETA</div>
              <div className="flex items-center gap-1 font-display font-extrabold text-[14px] text-[#14171F]">
                <Clock className="w-3.5 h-3.5 text-[#14171F]" />
                12 min
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Customers + Payments + Mechanics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Customers Card */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-[0_4px_16px_rgba(17,24,39,0.04)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF5D1] text-[#D99B07] flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <h2 className="font-display font-bold text-[15px] text-[#14171F]">
                Customers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('customers')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F7FA] hover:bg-[#FFF5D1] text-[11px] font-bold text-[#14171F] cursor-pointer"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {customers.slice(0, 4).map((cust) => (
              <div key={cust.id} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <PersonAvatar src={cust.avatar} name={cust.name} />
                  <div className="min-w-0">
                    <div className="font-bold text-[13px] text-[#14171F] truncate">
                      {cust.name}
                    </div>
                    <div className="text-[11px] text-[#6B7280] truncate">{cust.phone}</div>
                  </div>
                </div>
                <StatusPill status={cust.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Payments Card */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-[0_4px_16px_rgba(17,24,39,0.04)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF5D1] text-[#D99B07] flex items-center justify-center">
                <CreditCard className="w-4 h-4" />
              </div>
              <h2 className="font-display font-bold text-[15px] text-[#14171F]">
                Payments
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('payments')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F7FA] hover:bg-[#FFF5D1] text-[11px] font-bold text-[#14171F] cursor-pointer"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#ECEEF2] text-[11px] text-[#6B7280] font-semibold">
                  <th className="py-1.5 pr-1">Date</th>
                  <th className="py-1.5 px-1">Customer</th>
                  <th className="py-1.5 px-1">Amount</th>
                  <th className="py-1.5 pl-1 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6] text-[12px]">
                {payments.slice(0, 4).map((p) => (
                  <tr key={p.id}>
                    <td className="py-2.5 pr-1 text-[#4B5563] whitespace-nowrap">{p.date}</td>
                    <td className="py-2.5 px-1 font-bold text-[#14171F] whitespace-nowrap">
                      {p.customer}
                    </td>
                    <td className="py-2.5 px-1 font-bold text-[#14171F]">{p.amount}</td>
                    <td className="py-2.5 pl-1 text-right">
                      <StatusPill status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mechanics Card */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-[0_4px_16px_rgba(17,24,39,0.04)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF5D1] text-[#D99B07] flex items-center justify-center">
                <Wrench className="w-4 h-4" />
              </div>
              <h2 className="font-display font-bold text-[15px] text-[#14171F]">
                Mechanics
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('mechanics')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F7FA] hover:bg-[#FFF5D1] text-[11px] font-bold text-[#14171F] cursor-pointer"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {mechanics.slice(0, 3).map((mech) => (
              <div key={mech.id} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <PersonAvatar src={mech.avatar} name={mech.name} />
                  <div className="min-w-0">
                    <div className="font-bold text-[13px] text-[#14171F] truncate">
                      {mech.name}
                    </div>
                    <div className="text-[11px] text-[#6B7280]">{mech.status}</div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleMechanicStatus(mech.id)}
                    title="Toggle Online / Offline"
                    className="cursor-pointer"
                  >
                    <StatusPill status={mech.status} />
                  </button>
                  <div className="flex items-center gap-1 text-[11.5px] font-bold text-[#14171F]">
                    <span>{mech.rating}</span>
                    <Star className="w-3 h-3 fill-[#F5BD1F] text-[#F5BD1F]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  Search,
  Plus,
  Check,
  Eye,
  X,
  Star,
  Download,
  Phone,
  MapPin,
  Clock,
  Bell,
} from 'lucide-react';
import { StatusPill, PersonAvatar } from './AdminDashboardView';

export function AdminSubView({
  tab,
  plans,
  requests,
  customers,
  payments,
  mechanics,
  notifications,
  onAddPlan,
  onEditPlan,
  onDeletePlan,
  onInspectRequest,
  onUpdateRequestStatus,
  onToggleMechanicStatus,
  onMarkNotificationsRead,
  onShowToast,
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  if (tab === 'customers') {
    const filtered = customers.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search) ||
        c.city.toLowerCase().includes(search.toLowerCase())
    );
    return (
      <div className="bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="font-display font-bold text-lg text-[#14171F]">All Customers</h2>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="pl-9 pr-3 py-2 rounded-xl border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#F5BD1F]"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#ECEEF2] text-xs text-[#6B7280]">
                <th className="py-2.5 pr-3">Customer</th>
                <th className="py-2.5 px-3">Phone</th>
                <th className="py-2.5 px-3">City</th>
                <th className="py-2.5 px-3">Plan</th>
                <th className="py-2.5 pl-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-[#FAFBFD]">
                  <td className="py-3 pr-3 flex items-center gap-2.5 font-bold text-[#14171F]">
                    <PersonAvatar src={c.avatar} name={c.name} />
                    {c.name}
                  </td>
                  <td className="py-3 px-3 text-[#4B5563]">{c.phone}</td>
                  <td className="py-3 px-3 text-[#4B5563]">{c.city}</td>
                  <td className="py-3 px-3 font-medium text-[#14171F]">{c.plan}</td>
                  <td className="py-3 pl-3 text-right">
                    <StatusPill status={c.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (tab === 'subscriptions' || tab === 'offers') {
    return (
      <div className="bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display font-bold text-lg text-[#14171F]">
              {tab === 'offers' ? 'Offers & Subscription Plans' : 'Subscription Plans'}
            </h2>
            <p className="text-xs text-[#6B7280]">
              Manage customer membership tiers & pricing
            </p>
          </div>
          <button
            type="button"
            onClick={onAddPlan}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-xs shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Plan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-5 border flex flex-col justify-between ${
                plan.dark
                  ? 'bg-gradient-to-b from-[#23262E] to-[#111317] text-white border-[#2E323B]'
                  : 'bg-[#FAFBFD] text-[#14171F] border-[#E6E9F0]'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#F5BD1F] text-[#14171F] font-extrabold text-[10px]">
                  Popular
                </span>
              )}
              <div>
                <h3 className="font-display font-bold text-base">{plan.name}</h3>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-display font-extrabold text-3xl">{plan.price}</span>
                  <span className={`text-xs ${plan.dark ? 'text-gray-300' : 'text-[#6B7280]'}`}>
                    {plan.duration}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs">
                      <span className="w-4 h-4 rounded-full bg-[#F5BD1F] text-[#14171F] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => onEditPlan(plan)}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-xs cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeletePlan(plan.id)}
                  className={`flex-1 py-2 rounded-xl font-bold text-xs cursor-pointer ${
                    plan.dark ? 'bg-white/12 text-white' : 'bg-[#EEF0F4] text-[#374151]'
                  }`}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'requests') {
    const filtered = requests.filter((r) => {
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchesText =
        r.customer.toLowerCase().includes(search.toLowerCase()) ||
        r.service.toLowerCase().includes(search.toLowerCase()) ||
        r.location.toLowerCase().includes(search.toLowerCase());
      return matchesStatus && matchesText;
    });

    return (
      <div className="bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <h2 className="font-display font-bold text-lg text-[#14171F]">Service Requests</h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer or city..."
                className="pl-9 pr-3 py-1.5 rounded-xl border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#F5BD1F]"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-[#E5E7EB] text-sm font-medium bg-white"
            >
              {['All', 'Assigned', 'In Progress', 'On the Way', 'Completed', 'Closed'].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#ECEEF2] text-xs text-[#6B7280]">
                <th className="py-2.5 pr-2">#</th>
                <th className="py-2.5 px-2">Customer</th>
                <th className="py-2.5 px-2">Service</th>
                <th className="py-2.5 px-2">Location</th>
                <th className="py-2.5 px-2">Mechanic</th>
                <th className="py-2.5 px-2">Status</th>
                <th className="py-2.5 pl-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {filtered.map((req, idx) => (
                <tr key={req.code || req.id} className="hover:bg-[#FAFBFD]">
                  <td className="py-3 pr-2 text-[#6B7280] font-semibold">{idx + 1}</td>
                  <td className="py-3 px-2 font-bold text-[#14171F]">{req.customer}</td>
                  <td className="py-3 px-2">{req.service}</td>
                  <td className="py-3 px-2 text-[#4B5563]">{req.location}</td>
                  <td className="py-3 px-2 text-[#374151]">{req.mechanic || 'Ramesh Kumar'}</td>
                  <td className="py-3 px-2">
                    <select
                      value={req.status}
                      onChange={(e) => onUpdateRequestStatus(req.code || req.id, e.target.value)}
                      className="text-xs font-bold rounded-full px-2.5 py-1 border border-[#E5E7EB] bg-[#F9FAFB] cursor-pointer"
                    >
                      {['Assigned', 'In Progress', 'On the Way', 'Completed', 'Closed'].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 pl-2 text-center">
                    <button
                      type="button"
                      onClick={() => onInspectRequest(req)}
                      className="p-1.5 rounded-lg hover:bg-[#FFF5D1] cursor-pointer"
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
    );
  }

  if (tab === 'mechanics') {
    return (
      <div className="bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-xs">
        <h2 className="font-display font-bold text-lg text-[#14171F] mb-4">
          Mechanics Fleet ({mechanics.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mechanics.map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-2xl border border-[#ECEEF2] bg-[#FAFBFD] flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <PersonAvatar src={m.avatar} name={m.name} />
                  <div>
                    <div className="font-bold text-sm text-[#14171F]">{m.name}</div>
                    <div className="text-xs text-[#6B7280]">{m.city}</div>
                  </div>
                </div>
                <StatusPill status={m.status} />
              </div>

              <div className="flex items-center justify-between text-xs text-[#4B5563] pt-2 border-t border-[#ECEEF2]">
                <span className="font-semibold">{m.jobs} completed jobs</span>
                <span className="inline-flex items-center gap-1 font-bold text-[#14171F]">
                  {m.rating} <Star className="w-3.5 h-3.5 fill-[#F5BD1F] text-[#F5BD1F]" />
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleMechanicStatus(m.id)}
                className="w-full py-2 rounded-xl bg-white border border-[#E5E7EB] hover:bg-[#FFF5D1] text-xs font-bold text-[#14171F] cursor-pointer"
              >
                Toggle {m.status === 'Online' ? 'Offline' : 'Online'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'payments') {
    return (
      <div className="bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-lg text-[#14171F]">Payment Transactions</h2>
          <button
            type="button"
            onClick={() => onShowToast('Payments CSV exported')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F7FA] hover:bg-[#FFF5D1] text-xs font-bold text-[#14171F] cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#ECEEF2] text-xs text-[#6B7280]">
                <th className="py-2.5 pr-3">Payment ID</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Method</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 pl-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 pr-3 font-semibold text-[#6B7280]">{p.id}</td>
                  <td className="py-3 px-3 text-[#4B5563]">{p.date}</td>
                  <td className="py-3 px-3 font-bold text-[#14171F]">{p.customer}</td>
                  <td className="py-3 px-3 text-[#4B5563]">{p.method || 'UPI'}</td>
                  <td className="py-3 px-3 font-bold text-[#14171F]">{p.amount}</td>
                  <td className="py-3 pl-3 text-right">
                    <StatusPill status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (tab === 'notifications') {
    return (
      <div className="bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-lg text-[#14171F]">Admin Notifications</h2>
          <button
            type="button"
            onClick={onMarkNotificationsRead}
            className="text-xs font-bold text-[#C99100] hover:underline cursor-pointer"
          >
            Mark all read
          </button>
        </div>
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border flex items-start gap-3 ${
                n.unread ? 'bg-[#FFFBEF] border-[#F5DFA0]' : 'bg-[#FAFBFD] border-[#ECEEF2]'
              }`}
            >
              <Bell className="w-5 h-5 text-[#D99B07] shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#14171F]">{n.title}</span>
                  <span className="text-xs text-[#6B7280]">{n.time}</span>
                </div>
                <p className="text-xs text-[#4B5563] mt-1">{n.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'reports') {
    return (
      <div className="bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-xs space-y-4">
        <h2 className="font-display font-bold text-lg text-[#14171F]">
          Operations & Revenue Reports
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Monthly Dispatch Summary', metric: '98.4% SLA Met', desc: 'Average arrival 12 mins across MP & Maharashtra' },
            { title: 'Subscription Renewal Rate', metric: '86.2% Renewed', desc: '1 Year Plan with QR is fastest growing tier' },
            { title: 'Customer Satisfaction', metric: '4.85 / 5.0 ★', desc: 'Based on 3,245 verified roadside jobs' },
          ].map((r) => (
            <div key={r.title} className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#ECEEF2]">
              <div className="text-xs font-semibold text-[#6B7280]">{r.title}</div>
              <div className="font-display font-extrabold text-xl text-[#14171F] mt-1">
                {r.metric}
              </div>
              <p className="text-xs text-[#4B5563] mt-1.5">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-xs space-y-4 max-w-xl">
      <h2 className="font-display font-bold text-lg text-[#14171F]">Admin Settings</h2>
      <div className="space-y-3 text-sm">
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1">Company Name</label>
          <input
            type="text"
            defaultValue="ResQ² — Quantum Quest Innovations"
            className="w-full px-3.5 py-2 rounded-xl border border-[#E5E7EB]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1">
            24×7 Emergency Hotline
          </label>
          <input
            type="text"
            defaultValue="89838 70815"
            className="w-full px-3.5 py-2 rounded-xl border border-[#E5E7EB]"
          />
        </div>
        <button
          type="button"
          onClick={() => onShowToast('Admin settings saved')}
          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-xs cursor-pointer"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}

export function PlanFormModal({ plan, isOpen, onClose, onSave }) {
  const [name, setName] = useState(plan?.name || '');
  const [price, setPrice] = useState(plan?.price || '₹1,499');
  const [duration, setDuration] = useState(plan?.duration || '/ for 1 year');
  const [featuresText, setFeaturesText] = useState(
    (plan?.features || ['24×7 Roadside Support', 'Unlimited Assistance', 'Free Towing']).join(', ')
  );
  const [dark, setDark] = useState(Boolean(plan?.dark));

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericPrice = parseInt(price.replace(/[^\d]/g, ''), 10) || 999;
    onSave({
      id: plan?.id || `plan-${Date.now()}`,
      name: name.trim() || 'Custom Plan',
      price: price.trim() || '₹999',
      numericPrice,
      duration: duration.trim() || '/ for 1 year',
      popular: Boolean(plan?.popular || dark),
      dark,
      features: featuresText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#ECEEF2]">
          <h3 className="font-display font-bold text-lg text-[#14171F]">
            {plan ? 'Edit Plan' : 'Add New Subscription Plan'}
          </h3>
          <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#374151] mb-1">Plan Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. 2 Years Pro Plan"
              className="w-full px-3.5 py-2 rounded-xl border border-[#E5E7EB] text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#374151] mb-1">Price</label>
              <input
                type="text"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E5E7EB] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#374151] mb-1">Duration</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E5E7EB] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#374151] mb-1">
              Features (comma separated)
            </label>
            <input
              type="text"
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E5E7EB] text-sm"
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-semibold text-[#374151] cursor-pointer">
            <input
              type="checkbox"
              checked={dark}
              onChange={(e) => setDark(e.target.checked)}
              className="rounded accent-[#F5BD1F]"
            />
            Highlight as Dark / Popular Card
          </label>
          <button
            type="submit"
            className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-sm cursor-pointer"
          >
            {plan ? 'Save Plan Changes' : 'Create Plan'}
          </button>
        </form>
      </div>
    </div>
  );
}

export function RequestInspectModal({ request, onClose, onUpdateStatus }) {
  if (!request) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#ECEEF2]">
          <div>
            <h3 className="font-display font-bold text-lg text-[#14171F]">
              {request.service}
            </h3>
            <p className="text-xs text-[#6B7280]">
              {request.code || `#${request.id}`} • {request.customer}
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-[#374151]">
            <MapPin className="w-4 h-4 text-[#D99B07]" />
            <span>{request.location}</span>
          </div>
          <div className="flex items-center gap-2 text-[#374151]">
            <Clock className="w-4 h-4 text-[#D99B07]" />
            <span>Assigned Mechanic: {request.mechanic || 'Ramesh Kumar'} (ETA {request.eta || '12 min'})</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">
            Update Dispatch Status
          </label>
          <div className="flex flex-wrap gap-2">
            {['Assigned', 'In Progress', 'On the Way', 'Completed', 'Closed'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  onUpdateStatus(request.code || request.id, s);
                  onClose();
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                  request.status === s
                    ? 'bg-[#14171F] text-[#F7D147] border-[#14171F]'
                    : 'bg-[#F8F9FB] text-[#374151] border-[#E5E7EB] hover:bg-[#FFF5D1]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <a
          href="tel:8983870815"
          className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#FFE055] to-[#F4B91A] text-[#14171F] font-bold text-sm flex items-center justify-center gap-2"
        >
          <Phone className="w-4 h-4 fill-current" /> Call Dispatch Hotline
        </a>
      </div>
    </div>
  );
}

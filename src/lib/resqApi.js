import { supabase, ensureSupabaseSession } from './supabase';
import { INITIAL_REQUESTS, INITIAL_PAYMENTS } from '../data/appData';

const mapDbRequest = (row) => ({
  id: row.request_code,
  dbId: row.id,
  serviceId: row.service_id,
  serviceName: row.service_name,
  dateLabel: row.date_label,
  status: row.status,
  location: row.location,
  details: row.details || '',
  technician: {
    name: row.technician_name,
    rating: row.technician_rating,
    jobs: row.technician_jobs,
    phone: row.technician_phone,
  },
  etaMinutes: row.eta_minutes,
  step: row.step,
});

const mapDbPayment = (row) => ({
  id: row.payment_code,
  dbId: row.id,
  title: row.title,
  date: row.date_label,
  amount: row.amount,
  method: row.method,
  status: row.status,
});

export async function bootstrapUserData() {
  const authUser = await ensureSupabaseSession();
  if (!authUser) return null;

  const userId = authUser.id;

  // 1. Load or create profile
  let { data: profile } = await supabase
    .from('profiles')
    .select('id, full_name, phone')
    .eq('id', userId)
    .maybeSingle();

  if (!profile) {
    const { data: insertedProfile } = await supabase
      .from('profiles')
      .insert({ id: userId, full_name: 'Sandeep Sah', phone: '7011039707' })
      .select('id, full_name, phone')
      .single();
    profile = insertedProfile;
  }

  // 2. Load or seed assistance requests
  let { data: reqRows } = await supabase
    .from('assistance_requests')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (!reqRows || reqRows.length === 0) {
    const seedPayload = INITIAL_REQUESTS.map((r) => ({
      request_code: r.id,
      user_id: userId,
      service_id: r.serviceId,
      service_name: r.serviceName,
      location: r.location,
      details: r.details,
      status: r.status,
      step: r.step,
      technician_name: r.technician.name,
      technician_rating: r.technician.rating,
      technician_jobs: r.technician.jobs,
      technician_phone: r.technician.phone,
      eta_minutes: r.etaMinutes,
      date_label: r.dateLabel,
    }));
    const { data: seededReqs } = await supabase
      .from('assistance_requests')
      .insert(seedPayload)
      .select('*');
    reqRows = seededReqs || [];
  }

  // 3. Load active subscription
  const { data: subRow } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  // 4. Load or seed payments
  let { data: payRows } = await supabase
    .from('payments')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (!payRows || payRows.length === 0) {
    const seedPayments = INITIAL_PAYMENTS.map((p) => ({
      payment_code: p.id,
      user_id: userId,
      title: p.title,
      date_label: p.date,
      amount: p.amount,
      method: p.method,
      status: p.status,
    }));
    const { data: seededPays } = await supabase
      .from('payments')
      .insert(seedPayments)
      .select('*');
    payRows = seededPays || [];
  }

  return {
    userId,
    user: {
      name: profile?.full_name || 'Sandeep Sah',
      phone: profile?.phone || '7011039707',
    },
    requests: (reqRows || []).map(mapDbRequest),
    activePlan: subRow
      ? {
          id: subRow.plan_id,
          name: subRow.plan_name,
          price: subRow.price,
          numericPrice: subRow.numeric_price,
          duration: subRow.duration,
          vehicleNo: subRow.vehicle_no,
        }
      : null,
    payments: (payRows || []).map(mapDbPayment),
  };
}

export async function createAssistanceRequestDb(userId, req) {
  const { data, error } = await supabase
    .from('assistance_requests')
    .insert({
      request_code: req.id,
      user_id: userId,
      service_id: req.serviceId,
      service_name: req.serviceName,
      location: req.location,
      details: req.details,
      status: req.status,
      step: req.step,
      technician_name: req.technician.name,
      technician_rating: req.technician.rating,
      technician_jobs: req.technician.jobs,
      technician_phone: req.technician.phone,
      eta_minutes: req.etaMinutes,
      date_label: req.dateLabel,
    })
    .select('*')
    .single();
  if (error) throw error;
  return mapDbRequest(data);
}

export async function updateAssistanceStepDb(userId, requestCode, nextStep) {
  const status = nextStep === 3 ? 'Completed' : 'In Progress';
  const { error } = await supabase
    .from('assistance_requests')
    .update({ step: nextStep, status })
    .eq('user_id', userId)
    .eq('request_code', requestCode);
  if (error) throw error;
}

export async function createSubscriptionDb(userId, plan, vehicleNo, payment) {
  const { error: subErr } = await supabase.from('subscriptions').insert({
    user_id: userId,
    plan_id: plan.id,
    plan_name: plan.name,
    price: plan.price,
    numeric_price: plan.numericPrice,
    duration: plan.duration,
    vehicle_no: vehicleNo,
    status: 'Active',
  });
  if (subErr) throw subErr;

  const { error: payErr } = await supabase.from('payments').insert({
    payment_code: payment.id,
    user_id: userId,
    title: payment.title,
    date_label: payment.date,
    amount: payment.amount,
    method: payment.method,
    status: payment.status,
  });
  if (payErr) throw payErr;
}

export async function updateProfileDb(userId, { name, phone }) {
  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: name,
      phone,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);
  if (error) throw error;
}

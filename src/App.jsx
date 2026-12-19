import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  SERVICES,
  INITIAL_REQUESTS,
  INITIAL_PAYMENTS,
  INITIAL_NOTIFICATIONS,
  HOTLINE_TEL,
} from './data/appData';
import {
  bootstrapUserData,
  createAssistanceRequestDb,
  updateAssistanceStepDb,
  createSubscriptionDb,
  updateProfileDb,
} from './lib/resqApi';
import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import SubscriptionScreen from './screens/SubscriptionScreen';
import ServicesScreen from './screens/ServicesScreen';
import RequestAssistanceScreen from './screens/RequestAssistanceScreen';
import TrackRequestScreen from './screens/TrackRequestScreen';
import MyRequestsScreen from './screens/MyRequestsScreen';
import ProfileScreen from './screens/ProfileScreen';
import {
  SideMenuDrawer,
  NotificationsSheet,
  ContactSupportModal,
  SubscribePlanModal,
  ProfileDetailModal,
} from './components/Modals';

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [history, setHistory] = useState(['home']);
  const [preselectedService, setPreselectedService] = useState('');
  const [supaUserId, setSupaUserId] = useState(null);

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('resq2_user');
      return saved ? JSON.parse(saved) : { name: 'Sandeep Sah', phone: '7011039707' };
    } catch {
      return { name: 'Sandeep Sah', phone: '7011039707' };
    }
  });

  const [requests, setRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('resq2_requests');
      return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
    } catch {
      return INITIAL_REQUESTS;
    }
  });

  const [selectedRequestId, setSelectedRequestId] = useState('REQ-2042');

  const [activePlan, setActivePlan] = useState(() => {
    try {
      const saved = localStorage.getItem('resq2_plan');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [payments, setPayments] = useState(() => {
    try {
      const saved = localStorage.getItem('resq2_payments');
      return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
    } catch {
      return INITIAL_PAYMENTS;
    }
  });

  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // Modal states
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState(null);
  const [profileSection, setProfileSection] = useState(null);
  const [toast, setToast] = useState('');

  // Bootstrap Supabase session & sync database rows
  useEffect(() => {
    let active = true;
    bootstrapUserData()
      .then((data) => {
        if (!active || !data) return;
        setSupaUserId(data.userId);
        setUser(data.user);
        if (data.requests.length > 0) {
          setRequests(data.requests);
          const inProg = data.requests.find((r) => r.status === 'In Progress');
          setSelectedRequestId((inProg || data.requests[0]).id);
        }
        if (data.activePlan) setActivePlan(data.activePlan);
        if (data.payments.length > 0) setPayments(data.payments);
      })
      .catch(() => {
        // Offline / fallback to local state seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('resq2_user', JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('resq2_requests', JSON.stringify(requests));
    } catch {}
  }, [requests]);

  useEffect(() => {
    try {
      localStorage.setItem('resq2_plan', JSON.stringify(activePlan));
    } catch {}
  }, [activePlan]);

  useEffect(() => {
    try {
      localStorage.setItem('resq2_payments', JSON.stringify(payments));
    } catch {}
  }, [payments]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 3000);
  }, []);

  const navigateTo = useCallback(
    (nextScreen) => {
      if (nextScreen === screen) return;
      if (screen !== 'splash') {
        setHistory((prev) => [...prev.slice(-10), screen]);
      }
      setScreen(nextScreen);
    },
    [screen]
  );

  const handleBack = useCallback(() => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setScreen(prev || 'home');
    } else {
      setScreen('home');
    }
  }, [history]);

  const handleFinishSplash = useCallback(() => {
    setScreen((curr) => (curr === 'splash' ? 'home' : curr));
  }, []);

  const handleSelectServiceForRequest = (serviceId) => {
    setPreselectedService(serviceId);
    navigateTo('request');
  };

  const handleSubmitRequest = ({ location, serviceId, details }) => {
    const svc = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
    const now = new Date();
    const dateLabel =
      now.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
      }) +
      ', ' +
      now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      });

    const newId = `REQ-${Math.floor(2050 + Math.random() * 800)}`;
    const newReq = {
      id: newId,
      serviceId: svc.id,
      serviceName: svc.name,
      dateLabel,
      status: 'In Progress',
      location,
      details,
      technician: {
        name: 'Rohit Kumar',
        rating: '4.8',
        jobs: '120+ jobs',
        phone: HOTLINE_TEL,
      },
      etaMinutes: 15,
      step: 1,
    };

    setRequests((prev) => [newReq, ...prev]);
    setSelectedRequestId(newId);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `${svc.name} Assigned`,
        body: `Rohit Kumar assigned for ${location}. Tracking live step-by-step.`,
        time: 'Just now',
        unread: true,
      },
      ...prev,
    ]);
    showToast(`Step 1: Technician Assigned (${svc.name})`);
    navigateTo('track');

    if (supaUserId) {
      createAssistanceRequestDb(supaUserId, newReq).catch(() => {});
    }

    // Step-by-step auto progression from Step 1 (Assigned) -> Step 2 (On the Way)
    setTimeout(() => {
      setRequests((prev) =>
        prev.map((r) => (r.id === newId && r.step === 1 ? { ...r, step: 2 } : r))
      );
      if (supaUserId) {
        updateAssistanceStepDb(supaUserId, newId, 2).catch(() => {});
      }
    }, 1800);
  };

  const handleUpdateRequestStep = (reqId, nextStep) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === reqId
          ? {
              ...r,
              step: nextStep,
              status: nextStep === 3 ? 'Completed' : 'In Progress',
            }
          : r
      )
    );
    if (supaUserId) {
      updateAssistanceStepDb(supaUserId, reqId, nextStep).catch(() => {});
    }
  };

  const handleConfirmPlan = (plan, vehicleNo, paymentMethod) => {
    const newPlan = { ...plan, vehicleNo };
    const newPayment = {
      id: `PAY-${Math.floor(1000 + Math.random() * 8999)}`,
      title: `${plan.name} (${vehicleNo})`,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      amount: plan.price,
      method: paymentMethod,
      status: 'Paid',
    };

    setActivePlan(newPlan);
    setPayments((prev) => [newPayment, ...prev]);
    setCheckoutPlan(null);
    showToast(`${plan.name} activated!`);

    if (supaUserId) {
      createSubscriptionDb(supaUserId, plan, vehicleNo, newPayment).catch(() => {});
    }
  };

  const activeRequest =
    requests.find((r) => r.id === selectedRequestId) ||
    requests.find((r) => r.status === 'In Progress') ||
    requests[0];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-dvh w-full bg-[#ECEFF5] flex justify-center">
      {/* Pure Phone-Friendly Fixed App Viewport */}
      <main className="relative w-full max-w-[430px] h-dvh bg-[#F7F8FA] shadow-[0_0_40px_rgba(17,24,39,0.08)] overflow-hidden flex flex-col select-none">
        {/* Subtle Toast Banner */}
        {toast && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[340px] bg-[#14171F] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#F7D147] shrink-0" />
            <span className="truncate">{toast}</span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar">
          {screen === 'splash' && <SplashScreen onFinish={handleFinishSplash} />}

          {screen === 'home' && (
            <HomeScreen
              onNavigate={navigateTo}
              onOpenMenu={() => setMenuOpen(true)}
              onOpenNotifications={() => setNotificationsOpen(true)}
              onOpenContact={() => setContactOpen(true)}
              unreadCount={unreadCount}
            />
          )}

          {screen === 'subscription' && (
            <SubscriptionScreen
              onBack={handleBack}
              onNavigate={navigateTo}
              onSelectPlan={(plan) => setCheckoutPlan(plan)}
              activePlan={activePlan}
            />
          )}

          {screen === 'services' && (
            <ServicesScreen
              onBack={handleBack}
              onSelectService={handleSelectServiceForRequest}
              onOpenContact={() => setContactOpen(true)}
            />
          )}

          {screen === 'request' && (
            <RequestAssistanceScreen
              onBack={handleBack}
              preselectedService={preselectedService}
              onSubmitRequest={handleSubmitRequest}
            />
          )}

          {screen === 'track' && (
            <TrackRequestScreen
              onBack={handleBack}
              request={activeRequest}
              onUpdateStep={handleUpdateRequestStep}
            />
          )}

          {screen === 'requests' && (
            <MyRequestsScreen
              onBack={handleBack}
              onNavigate={navigateTo}
              requests={requests}
              onSelectRequest={(req) => {
                setSelectedRequestId(req.id);
                navigateTo('track');
              }}
            />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              user={user}
              onNavigate={navigateTo}
              onOpenSection={(section) => setProfileSection(section)}
            />
          )}
        </div>
      </main>

      {/* Modals & Drawers */}
      <SideMenuDrawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigateTo}
        onReplaySplash={() => setScreen('splash')}
        user={user}
        activePlan={activePlan}
      />

      <NotificationsSheet
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
        onOpenTrack={() => navigateTo('track')}
      />

      <ContactSupportModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        onRequestNow={() => navigateTo('request')}
      />

      <SubscribePlanModal
        plan={checkoutPlan}
        onClose={() => setCheckoutPlan(null)}
        onConfirm={handleConfirmPlan}
      />

      <ProfileDetailModal
        section={profileSection}
        onClose={() => setProfileSection(null)}
        user={user}
        onSaveUser={(updated) => {
          setUser(updated);
          showToast('Profile updated');
          if (supaUserId) {
            updateProfileDb(supaUserId, updated).catch(() => {});
          }
        }}
        activePlan={activePlan}
        payments={payments}
        onGoToPlans={() => navigateTo('subscription')}
        onLogoutConfirm={() => {
          setScreen('splash');
          showToast('Signed out');
        }}
      />
    </div>
  );
}

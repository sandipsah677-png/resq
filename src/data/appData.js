export const HOTLINE_DISPLAY = '89838 70815';
export const HOTLINE_TEL = '8983870815';

export const SERVICES = [
  {
    id: 'towing',
    name: 'Towing Service',
    shortDesc: 'Flatbed & wheel-lift emergency vehicle recovery',
    eta: '15-20 min',
    priceRange: 'Free under plan / ₹999 base',
  },
  {
    id: 'battery',
    name: 'Battery Jump Start',
    shortDesc: 'Instant 12V/24V battery boost & terminal check',
    eta: '12-18 min',
    priceRange: 'Free under plan / ₹499 base',
  },
  {
    id: 'fuel',
    name: 'Fuel Delivery',
    shortDesc: 'Emergency petrol or diesel delivered to your spot',
    eta: '15-25 min',
    priceRange: 'Free delivery + fuel cost',
  },
  {
    id: 'tyre',
    name: 'Tyre Change',
    shortDesc: 'Spare wheel swap or instant puncture repair',
    eta: '15-20 min',
    priceRange: 'Free under plan / ₹449 base',
  },
  {
    id: 'lockout',
    name: 'Lockout Assistance',
    shortDesc: 'Safe, damage-free car key & door unlocking',
    eta: '20-25 min',
    priceRange: 'Free under plan / ₹599 base',
  },
  {
    id: 'repairs',
    name: 'Minor Repairs',
    shortDesc: 'On-spot mechanical & electrical troubleshooting',
    eta: '15-25 min',
    priceRange: 'Free under plan / ₹549 base',
  },
];

export const PLANS = [
  {
    id: 'plan-1y',
    name: '1 Year Plan',
    price: '₹799',
    numericPrice: 799,
    duration: '/ for 1 year',
    badge: 'Most Popular',
    badgeType: 'gold-circle',
    dark: false,
    features: [
      '24x7 Roadside Support',
      'Unlimited Assistance',
      'Vehicle Coverage',
    ],
  },
  {
    id: 'plan-1y-qr',
    name: '1 Year Plan with QR',
    price: '₹999',
    numericPrice: 999,
    duration: '/ for 1 year',
    badge: null,
    badgeType: null,
    dark: false,
    features: [
      '24x7 Roadside Support',
      'Unlimited Assistance',
      'QR Based Service',
    ],
  },
  {
    id: 'plan-5y',
    name: '5 Years Plan',
    price: '₹2,999',
    numericPrice: 2999,
    duration: '/ for 5 years',
    badge: 'Best Value',
    badgeType: 'red-ribbon',
    dark: true,
    features: [
      '24x7 Roadside Support',
      'Unlimited Assistance',
      'Long Term Benefits',
    ],
  },
];

export const INITIAL_REQUESTS = [
  {
    id: 'REQ-2041',
    serviceId: 'towing',
    serviceName: 'Towing Service',
    dateLabel: '10 Dec, 10:30 AM',
    status: 'Completed',
    location: 'Western Express Hwy, Andheri East, Mumbai',
    details: 'Engine overheated near flyover',
    technician: {
      name: 'Rohit Kumar',
      rating: '4.8',
      jobs: '120+ jobs',
      phone: '9820144510',
    },
    etaMinutes: 0,
    step: 3,
  },
  {
    id: 'REQ-2042',
    serviceId: 'battery',
    serviceName: 'Battery Jump Start',
    dateLabel: '05 Dec, 09:15 AM',
    status: 'In Progress',
    location: 'Bandra Kurla Complex, Mumbai',
    details: 'Car battery drained overnight',
    technician: {
      name: 'Rohit Kumar',
      rating: '4.8',
      jobs: '120+ jobs',
      phone: '8983870815',
    },
    etaMinutes: 15,
    step: 2,
  },
];

export const INITIAL_PAYMENTS = [
  {
    id: 'PAY-9812',
    title: '1 Year Plan — Vehicle Coverage',
    date: '02 Dec 2026',
    amount: '₹799',
    method: 'UPI (GPay)',
    status: 'Paid',
  },
  {
    id: 'PAY-9405',
    title: 'Emergency Fuel Delivery (3L)',
    date: '14 Nov 2026',
    amount: '₹315',
    method: 'Card •••• 4821',
    status: 'Paid',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Technician On The Way',
    body: 'Rohit Kumar is arriving in 15 min for Battery Jump Start.',
    time: 'Just now',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Request Completed',
    body: 'Your Towing Service request on 10 Dec has been completed.',
    time: '5d ago',
    unread: false,
  },
  {
    id: 'n3',
    title: 'Active 24x7 Coverage',
    body: 'Your ResQ² Roadside Assistance plan is active across Maharashtra.',
    time: '2w ago',
    unread: false,
  },
];

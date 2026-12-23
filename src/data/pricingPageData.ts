export type PricingSuiteMode = 'visitor' | 'workplace';

export interface PricingPlanCard {
  id: 'starter' | 'premium' | 'enterprise';
  name: string;
  badge: string;
  tagline: string;
  recommended?: boolean;
  /** Monthly price in PKR when billed monthly (null = custom) */
  monthlyPkr: number | null;
  /** Effective monthly price in PKR when billed annually (null = custom) */
  annualMonthlyPkr: number | null;
  /** Total annual price in PKR (null = custom) */
  annualTotalPkr: number | null;
  /** Annual savings percentage label */
  savingsPercent?: number;
  unitLabel: string;
  quotaPills: string[];
  featuresHeading: string;
  features: string[];
  ctaLabel: string;
}

export interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  premium: string | boolean;
  enterprise: string | boolean;
}

export interface ComparisonGroup {
  id: string;
  title: string;
  badge?: string;
  rows: ComparisonRow[];
}

export interface AddonRateCard {
  id: string;
  title: string;
  /** Base PKR price for unit, or null if unlimited/included free */
  pricePkr: number | null;
  priceSuffix: string;
  description: string;
  billingTag: string;
  icon:
    | 'users'
    | 'infinity'
    | 'calendar'
    | 'truck'
    | 'clock'
    | 'hardhat'
    | 'building'
    | 'package';
}

export interface PricingFaqItem {
  q: string;
  a: string;
}

export interface PricingFaqCategory {
  id: string;
  label: string;
  icon: 'billing' | 'capacity' | 'setup';
  items: PricingFaqItem[];
}

export const VISITOR_PLANS: PricingPlanCard[] = [
  {
    id: 'starter',
    name: 'Starter',
    badge: 'Essential',
    tagline: 'Ideal for single offices and gates replacing paper visitor registers.',
    monthlyPkr: 9950,
    annualMonthlyPkr: 7000,
    annualTotalPkr: 84000,
    savingsPercent: 30,
    unitLabel: 'per location',
    quotaPills: ['250 check-ins / mo', 'Up to 10 employees', '1 location / gate'],
    featuresHeading: "WHAT'S INCLUDED",
    features: [
      '250 visitor check-ins per month',
      'Up to 10 employees in host directory',
      'Single location & main gate setup',
      'CNIC & Driving Licence scanning + photo capture',
      'QR code badge & visitor pass printing',
      'Vehicle entries & license plate logging',
      'English & Urdu interface + Dark/Light mode',
      'Standard email & onboarding support',
    ],
    ctaLabel: 'Start 14-Day Free Trial',
  },
  {
    id: 'premium',
    name: 'Premium',
    badge: 'Multi-Gate',
    tagline: 'Built for growing teams managing multiple gates, hosts, and rooms.',
    recommended: true,
    monthlyPkr: 14950,
    annualMonthlyPkr: 12000,
    annualTotalPkr: 144000,
    savingsPercent: 20,
    unitLabel: 'per location',
    quotaPills: ['500 check-ins / mo', 'Up to 50 employees', '2 locations / gates'],
    featuresHeading: 'EVERYTHING IN STARTER, PLUS',
    features: [
      '500 visitor check-ins per month',
      'Up to 50 employees with host portal access',
      'Manage 2 locations / gates from one dashboard',
      'WhatsApp host notifications & guest invites',
      'Vehicle entries & gate clearance logs',
      'Meeting Room Management module included',
      'VIP pre-registration & priority check-in',
      'Priority support & guided gate setup',
    ],
    ctaLabel: 'Start 14-Day Free Trial',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'Custom Scale',
    tagline: 'Tailored multi-site deployment, custom SLAs, and security governance.',
    monthlyPkr: null,
    annualMonthlyPkr: null,
    annualTotalPkr: null,
    unitLabel: 'custom annual deployment',
    quotaPills: ['Unlimited visitors', 'Unlimited employees', 'Unlimited gates'],
    featuresHeading: 'EVERYTHING IN PREMIUM, PLUS',
    features: [
      'Unlimited monthly visitor check-ins',
      'Unlimited employees, HODs & departments',
      'Unlimited gates, checkpoints & operators',
      'Blacklist & watchlist security enforcement',
      'Emergency evacuation alerts & live roll-call',
      'WhatsApp integration & custom API webhooks',
      'Approved-IP login rules & operator QR cards',
      'Dedicated onboarding engineer & SLA',
    ],
    ctaLabel: 'Talk to Sales',
  },
];

export const WORKPLACE_PLANS: PricingPlanCard[] = [
  {
    id: 'starter',
    name: 'Starter Suite',
    badge: 'All 7 Modules',
    tagline: 'Every GateShield module bundled for a single office, warehouse, or campus.',
    monthlyPkr: 18500,
    annualMonthlyPkr: 14000,
    annualTotalPkr: 168000,
    savingsPercent: 24,
    unitLabel: 'per site · all 7 modules',
    quotaPills: ['1 site included', '300 check-ins / mo', '3 meeting rooms', '50 contractors'],
    featuresHeading: 'ALL 7 MODULES INCLUDED',
    features: [
      'Visitor Management (300 check-ins / mo)',
      'Meeting Room Management (3 rooms included)',
      'Mail Management System (unlimited parcels)',
      'Employee Management (up to 25 employees)',
      'Warehouse Gate Management (unlimited cargo logs)',
      'Contractor Management (up to 50 crew records)',
      'VIP Guest Management (unlimited VIP passes)',
      'English & Urdu UI · Live audit trail & CSV exports',
    ],
    ctaLabel: 'Start 14-Day Free Trial',
  },
  {
    id: 'premium',
    name: 'Premium Suite',
    badge: 'Multi-Gate · 7 Modules',
    tagline: 'Full 7-module workplace security across multiple gates with WhatsApp alerts.',
    recommended: true,
    monthlyPkr: 32000,
    annualMonthlyPkr: 24000,
    annualTotalPkr: 288000,
    savingsPercent: 25,
    unitLabel: 'up to 3 gates · all 7 modules',
    quotaPills: ['Up to 3 gates', '1,000 check-ins / mo', '10 rooms', '100 employees'],
    featuresHeading: 'HIGHER QUOTAS + AUTOMATION',
    features: [
      'Visitor Management (1,000 check-ins / mo)',
      'Meeting Room Management (10 rooms + catering)',
      'Mail Management System (unlimited + auto alerts)',
      'Employee Management (up to 100 employees + HODs)',
      'Warehouse Gate Management (multi-bay cargo logs)',
      'Contractor Management (up to 150 crew records)',
      'VIP Guest Management (vehicle plate fast lane)',
      'WhatsApp notifications · Role-based operator access',
    ],
    ctaLabel: 'Start 14-Day Free Trial',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Suite',
    badge: 'Custom Scale',
    tagline: 'Unlimited gates, multi-city campuses, ERP/HRMS integrations & custom SLA.',
    monthlyPkr: null,
    annualMonthlyPkr: null,
    annualTotalPkr: null,
    unitLabel: 'tailored enterprise contract',
    quotaPills: ['Unlimited sites', 'Unlimited check-ins', 'Custom integrations'],
    featuresHeading: 'ENTERPRISE GOVERNANCE',
    features: [
      'Unlimited locations, gates & security kiosks',
      'Unlimited visitors, rooms, employees & contractors',
      'Blacklist screening & emergency evacuation roll-call',
      'Approved-IP access control & operator QR login cards',
      'Custom badge branding, forms & compliance retention',
      'WhatsApp Business API + custom ERP/HRMS webhooks',
      'Dedicated account manager & on-site/remote training',
      '99.9% uptime SLA & priority engineering support',
    ],
    ctaLabel: 'Talk to Sales',
  },
];

export const VISITOR_COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    id: 'overview',
    title: 'Overview & Limits',
    rows: [
      { feature: 'Monthly recorded visitor check-ins', starter: '250 / mo', premium: '500 / mo', enterprise: 'Unlimited' },
      { feature: 'Employees in host directory', starter: 'Up to 10', premium: 'Up to 50', enterprise: 'Unlimited' },
      { feature: 'Locations / Gates included', starter: '1 location', premium: '2 locations', enterprise: 'Unlimited' },
      { feature: 'Gate operator accounts', starter: '2 operators', premium: '5 operators', enterprise: 'Unlimited' },
      { feature: 'Multi-location central dashboard', starter: false, premium: true, enterprise: true },
      { feature: 'Emergency evacuation alerts & live muster list', starter: false, premium: false, enterprise: true },
    ],
  },
  {
    id: 'checkin-flow',
    title: 'ID Scanning & Check-In Flow',
    rows: [
      { feature: 'CNIC & Driving Licence scanning (auto-fill)', starter: true, premium: true, enterprise: true },
      { feature: 'Live webcam visitor photo capture', starter: true, premium: true, enterprise: true },
      { feature: 'QR code pass generation & scan checkout', starter: true, premium: true, enterprise: true },
      { feature: 'Vehicle entry & license plate recording', starter: true, premium: true, enterprise: true },
      { feature: 'Separate registers (Visitors, Vendors, Interviews, Guests)', starter: true, premium: true, enterprise: true },
      { feature: 'English & Urdu bilingual interface (1-click toggle)', starter: true, premium: true, enterprise: true },
      { feature: 'Category-based custom check-in fields', starter: false, premium: true, enterprise: true },
    ],
  },
  {
    id: 'badges-notifications',
    title: 'Badges, Invites & Notifications',
    rows: [
      { feature: 'Digital & printable QR visitor badges', starter: true, premium: true, enterprise: true },
      { feature: 'Custom company logo on badges & portal', starter: true, premium: true, enterprise: true },
      { feature: 'Employee guest pre-registration & invite links', starter: true, premium: true, enterprise: true },
      { feature: 'WhatsApp host arrival & approval notifications', starter: false, premium: true, enterprise: true },
      { feature: 'VIP Guest priority check-in & vehicle pass', starter: false, premium: true, enterprise: true },
      { feature: 'Custom badge templates & safety disclaimers', starter: false, premium: false, enterprise: true },
    ],
  },
  {
    id: 'dashboard-security',
    title: 'Dashboard, Reports & Security',
    rows: [
      { feature: 'Real-time Currently Inside occupancy view', starter: true, premium: true, enterprise: true },
      { feature: 'Search by name, CNIC, phone, card or plate', starter: true, premium: true, enterprise: true },
      { feature: 'Date-filtered CSV & printable audit exports', starter: true, premium: true, enterprise: true },
      { feature: 'Meeting Room Management included', starter: false, premium: true, enterprise: true },
      { feature: 'Blacklist & restricted visitor flagging', starter: false, premium: false, enterprise: true },
      { feature: 'Immutable security audit logs & IP restrictions', starter: false, premium: true, enterprise: true },
      { feature: 'Dedicated onboarding & custom SLA', starter: false, premium: false, enterprise: true },
    ],
  },
];

export const WORKPLACE_COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    id: 'locations',
    title: 'Sites & Gate Checkpoints',
    badge: 'Multi-gate ready',
    rows: [
      { feature: 'Included sites / active gates', starter: '1 site', premium: 'Up to 3 gates', enterprise: 'Unlimited' },
      { feature: 'Each additional location / gate', starter: 'Add-on rate applies', premium: 'Add-on rate applies', enterprise: 'Custom' },
      { feature: 'Unified multi-gate command dashboard', starter: true, premium: true, enterprise: true },
    ],
  },
  {
    id: 'vms',
    title: 'Visitor Management',
    badge: 'Quota applies',
    rows: [
      { feature: 'Visitor check-ins included / month', starter: '300 / mo', premium: '1,000 / mo', enterprise: 'Unlimited' },
      { feature: 'CNIC / Driving Licence scan, live photo & QR badge', starter: true, premium: true, enterprise: true },
      { feature: 'Separate Vendor, Interview & Guest registers', starter: true, premium: true, enterprise: true },
      { feature: 'Overstay alerts, blacklist & live muster roll', starter: 'Overstay alerts', premium: 'Full alerts', enterprise: 'Full + Evacuation' },
    ],
  },
  {
    id: 'rooms',
    title: 'Meeting Room Management',
    badge: 'Quota applies',
    rows: [
      { feature: 'Bookable meeting rooms included', starter: '3 rooms', premium: '10 rooms', enterprise: 'Unlimited' },
      { feature: 'Conflict-free room calendar & capacity rules', starter: true, premium: true, enterprise: true },
      { feature: 'Catering & tea/refreshment request workflows', starter: true, premium: true, enterprise: true },
      { feature: 'Auto-release of unused bookings', starter: true, premium: true, enterprise: true },
    ],
  },
  {
    id: 'mailroom',
    title: 'Mail Management System',
    badge: 'Unlimited · Never billed extra',
    rows: [
      { feature: 'Parcel & courier logging capacity', starter: 'Unlimited', premium: 'Unlimited', enterprise: 'Unlimited' },
      { feature: 'Expected → Received → Delivered photo chain', starter: true, premium: true, enterprise: true },
      { feature: 'Instant recipient pickup alerts & signatures', starter: true, premium: true, enterprise: true },
    ],
  },
  {
    id: 'employees',
    title: 'Employee Management System',
    badge: 'Quota applies',
    rows: [
      { feature: 'Employees included (portal & directory)', starter: 'Up to 25', premium: 'Up to 100', enterprise: 'Unlimited' },
      { feature: 'Department hierarchy & HOD approval routing', starter: true, premium: true, enterprise: true },
      { feature: 'Self-service guest invite & room booking portal', starter: true, premium: true, enterprise: true },
    ],
  },
  {
    id: 'warehouse',
    title: 'Warehouse Gate Management',
    badge: 'Unlimited · Never billed extra',
    rows: [
      { feature: 'Cargo vehicles & delivery document logs', starter: 'Unlimited', premium: 'Unlimited', enterprise: 'Unlimited' },
      { feature: 'Challan / PO photo capture & driver CNIC log', starter: true, premium: true, enterprise: true },
      { feature: 'Vehicle in/out dwell-time tracking & gate reports', starter: true, premium: true, enterprise: true },
    ],
  },
  {
    id: 'contractors',
    title: 'Contractor Management System',
    badge: 'Quota applies',
    rows: [
      { feature: 'Active contractor & labor profiles included', starter: '50 records', premium: '150 records', enterprise: 'Unlimited' },
      { feature: 'Supervisor assignment & dedicated CON pass IDs', starter: true, premium: true, enterprise: true },
      { feature: 'Live on-site contractor headcount & shift logs', starter: true, premium: true, enterprise: true },
    ],
  },
  {
    id: 'vip',
    title: 'VIP Guest Management',
    badge: 'Unlimited · Never billed extra',
    rows: [
      { feature: 'Pre-registered VIP profiles & vehicle plate passes', starter: 'Unlimited', premium: 'Unlimited', enterprise: 'Unlimited' },
      { feature: 'Zero-queue fast gate clearance & host arrival alerts', starter: true, premium: true, enterprise: true },
    ],
  },
];

export const ADDON_RATE_CARDS: AddonRateCard[] = [
  {
    id: 'extra-checkins',
    title: 'Extra Visitor Check-ins',
    pricePkr: 1500,
    priceSuffix: 'per 100 check-ins / mo',
    description:
      'Only pay for volume above your included monthly check-in quota. No forced plan jump during seasonal peaks.',
    billingTag: 'Metered monthly',
    icon: 'users',
  },
  {
    id: 'unlimited-checkins',
    title: 'Unlimited Check-ins Pack',
    pricePkr: 6500,
    priceSuffix: 'per location / month',
    description:
      'Removes the monthly check-in cap completely. Best value once your gate exceeds ~450 extra check-ins per month.',
    billingTag: 'Flat add-on',
    icon: 'infinity',
  },
  {
    id: 'extra-room',
    title: 'Additional Meeting Room',
    pricePkr: 600,
    priceSuffix: 'per room / month',
    description:
      'Add extra boardrooms, huddle rooms, or training halls with catering requests and conflict protection.',
    billingTag: 'Per room',
    icon: 'calendar',
  },
  {
    id: 'extra-employees',
    title: 'Extra Employee Seats',
    pricePkr: 1500,
    priceSuffix: 'per 25 employees / mo',
    description:
      'Expand your employee directory, self-service invite portal, and department HOD approval workflows.',
    billingTag: 'Per 25 seats',
    icon: 'clock',
  },
  {
    id: 'extra-contractors',
    title: 'Extra Contractor Capacity',
    pricePkr: 1200,
    priceSuffix: 'per 50 contractors / mo',
    description:
      'Add additional temporary labor, maintenance technicians, and vendor crew profiles with CNIC & pass tracking.',
    billingTag: 'Per 50 profiles',
    icon: 'hardhat',
  },
  {
    id: 'extra-gate',
    title: 'Additional Gate / Location',
    pricePkr: 7000,
    priceSuffix: 'per extra gate / month',
    description:
      'Connect an extra factory gate, branch office, or warehouse checkpoint under the same central GateShield admin.',
    billingTag: 'Per checkpoint',
    icon: 'building',
  },
  {
    id: 'whatsapp-pack',
    title: 'WhatsApp Business Alerts',
    pricePkr: 2500,
    priceSuffix: 'per location / month',
    description:
      'Automated WhatsApp host arrival alerts, pre-invite QR passes, and parcel pickup notifications (included in Premium).',
    billingTag: 'Included in Premium',
    icon: 'truck',
  },
  {
    id: 'unlimited-core',
    title: 'Mailroom, Cargo & VIPs',
    pricePkr: null,
    priceSuffix: 'Unlimited on Suite plans',
    description:
      'Parcel logs, warehouse cargo deliveries, and VIP vehicle passes are completely unlimited — never billed per record.',
    billingTag: 'Always included',
    icon: 'package',
  },
];

export const PRICING_FAQ_CATEGORIES: PricingFaqCategory[] = [
  {
    id: 'plans-billing',
    label: 'Plans & Billing',
    icon: 'billing',
    items: [
      {
        q: 'How much does GateShield cost per month?',
        a: 'Standalone Visitor Management starts at PKR 9,950/month billed monthly, or PKR 7,000/month when billed annually (saving 30%). Premium is PKR 14,950/month monthly or PKR 12,000/month annually. The Full Workplace Suite with all 7 modules starts at PKR 14,000/month billed annually. Use the currency switcher at the top to see live amounts in USD, AED, SAR, GBP, EUR, AUD, or CAD.',
      },
      {
        q: 'How much do I save with annual billing?',
        a: 'Annual billing saves 30% on Visitor Management Starter (PKR 35,400 saved per year), 20% on Visitor Management Premium, and 24–25% on Full Workplace Suite plans—with identical features and priority onboarding.',
      },
      {
        q: 'Can I start with Visitor Management and add other modules later?',
        a: 'Yes. Many facilities begin with Visitor Management at their main reception or factory gate, then upgrade to the Full Workplace Suite whenever they are ready to activate Mailroom, Meeting Rooms, Warehouse Gate, Contractors, Employee Portal, and VIP Management—keeping all existing visitor data intact.',
      },
      {
        q: 'How are multiple gates or branch locations priced?',
        a: 'Starter includes 1 location/gate, Premium includes 2 locations/gates (3 gates on Premium Suite), and additional gates can be added individually at the transparent add-on rate. For 5+ sites or large multi-gate industrial campuses, Enterprise offers custom volume pricing.',
      },
      {
        q: 'Which currencies and payment methods do you support?',
        a: 'You can view and pay in PKR, USD, AED, SAR, GBP, EUR, AUD, or CAD via bank transfer, corporate invoice, or card. Annual corporate invoicing with tax documentation is available on all plans.',
      },
      {
        q: 'Do you offer a free trial before committing?',
        a: 'Yes! Every plan includes a 14-day free trial with live guided setup so your reception and gate security team can test CNIC scanning, QR badges, English/Urdu UI, and host notifications on real traffic before paying.',
      },
    ],
  },
  {
    id: 'capacity-addons',
    label: 'Capacity & Add-Ons',
    icon: 'capacity',
    items: [
      {
        q: 'What happens if we exceed our monthly check-in limit?',
        a: 'Your gate will never be locked out during busy days. You can either add extra blocks of 100 check-ins or activate the flat Unlimited Check-ins Pack—without being forced to upgrade your entire plan.',
      },
      {
        q: 'Which modules are completely unlimited with no extra fees?',
        a: 'On Full Workplace Suite plans, Mail Management (parcels), Warehouse Gate Management (cargo & vehicle deliveries), and VIP Guest Management (pre-registered VIP passes) are completely unlimited and never add overage charges to your bill.',
      },
      {
        q: 'Can we add extra meeting rooms, employees, or contractors anytime?',
        a: 'Yes. Extra meeting rooms, 25-seat employee packs, 50-profile contractor packs, and additional gate checkpoints can be turned on or adjusted directly through your GateShield account manager as your facility grows.',
      },
      {
        q: 'When does it make sense to switch from Starter to Premium?',
        a: 'Premium becomes better value as soon as you need more than one gate/location, WhatsApp host notifications, Meeting Room booking, or above 250 monthly check-ins and 10 employees.',
      },
      {
        q: 'Are there any hidden setup, training, or maintenance fees?',
        a: 'No. Software updates, cloud hosting, bilingual English/Urdu UI, and standard team onboarding are included in every published plan with zero hidden charges.',
      },
    ],
  },
  {
    id: 'setup-security',
    label: 'Setup, Security & Support',
    icon: 'setup',
    items: [
      {
        q: 'Do I need to buy proprietary hardware to run GateShield?',
        a: 'No. GateShield is 100% web-based and runs on any standard desktop, laptop, or tablet with a browser and webcam/scanner. Standard thermal badge printers work seamlessly for QR visitor passes.',
      },
      {
        q: 'How long does it take to deploy GateShield at our gates?',
        a: 'Most single-site offices and factories go live in under 50 minutes. Our team helps configure your gates, departments, employee directory, and English/Urdu operator views during onboarding.',
      },
      {
        q: 'How does GateShield protect visitor CNICs and security logs?',
        a: 'All records are encrypted in transit and at rest with role-based access control, immutable timestamped security audit logs, gate-scoped operator permissions, and optional approved-IP login rules on Enterprise.',
      },
      {
        q: 'Is support included on every pricing tier?',
        a: 'Yes. Every tier includes technical support and product updates. Premium adds priority response and guided multi-gate setup, while Enterprise includes a dedicated onboarding engineer and custom uptime SLA.',
      },
    ],
  },
];

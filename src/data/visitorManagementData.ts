export interface VmsStatItem {
  value: string;
  label: string;
}

export interface VmsStepItem {
  number: string;
  phase: string;
  title: string;
  description: string;
}

export interface VmsCapabilityItem {
  tag: string;
  title: string;
  description: string;
  iconName:
    | 'calendar'
    | 'scan'
    | 'qr'
    | 'bell'
    | 'badge'
    | 'shield'
    | 'chart'
    | 'building';
  actionLabel: string;
}

export interface VmsSimpleCard {
  title: string;
  description: string;
  iconName: 'monitor' | 'tablet' | 'globe' | 'office' | 'factory' | 'hospital';
  linkLabel?: string;
  href?: string;
}

export interface VmsReviewItem {
  title: string;
  quote: string;
  author: string;
  role: string;
  badge: string;
  avatar: string;
}

export interface VmsFaqCategory {
  id: string;
  label: string;
  iconName: 'info' | 'device' | 'shield' | 'pricing';
  items: {
    question: string;
    answer: string;
  }[];
}

export const visitorManagementData = {
  breadcrumbLabel: 'Visitor Management System',

  hero: {
    eyebrow: 'Visitor management software for modern workplaces',
    headingPrefix: 'Visitor Management System for a ',
    headingAccent: 'Smoother, Safer Welcome.',
    subheading:
      'Replace paper registers with instant CNIC & driving licence scanning, live visitor photos, QR badges, host notifications, and a real-time gate occupancy dashboard. GateShield helps offices, factories, and campuses control who arrives, who they visit, and when they exit.',
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    metricsLine: [
      { strong: '80%', text: 'faster check-ins' },
      { strong: '30s', text: 'CNIC & ID verification' },
      { strong: 'English & Urdu', text: 'live dashboard UI' },
    ],
    sectors: [
      'Corporate Offices',
      'Manufacturing Plants',
      'Warehouses & Logistics',
      'Hospitals & Clinics',
      'Educational Campuses',
      'Residential Societies',
    ],
    heroImage: '/images/vms/dashboard-dark.webp',
    heroImageAlt: 'GateShield Gate Control Dashboard showing live visitor tracking and multi-gate controls',
  },

  statsBar: [
    {
      value: '80%',
      label: 'Reduction in reception & main-gate waiting time',
    },
    {
      value: '30s',
      label: 'Average check-in vs. 5–8 minutes on paper logbooks',
    },
    {
      value: '100%',
      label: 'Searchable digital visitor, CNIC & photo records',
    },
    {
      value: '30 min',
      label: 'From account setup to your first live visitor check-in',
    },
  ] as VmsStatItem[],

  definition: {
    eyebrow: 'The essentials',
    title: 'What is a visitor management system?',
    paragraphs: [
      'A visitor management system (VMS) is digital software used to register guests, scan identity documents, manage entry and exit timestamps, notify hosts, and maintain tamper-proof records of everyone entering a workplace. Unlike handwritten gate books, it connects reception and security desks to a live occupancy log.',
      'GateShield brings visitors, vendors, interview candidates, contractors, deliveries, and VIP guests into one unified browser dashboard—available in both English and Urdu—so reception, HR, and security teams gain complete visibility across every gate.',
    ],
    guideLinkText: 'Read the complete visitor management guide',
    guideHref: '/blog/workplace-duty-of-care-visitor-contractor-safety',
    showcaseImage: '/images/vms/visitors-registry.webp',
    showcaseImageAlt:
      'GateShield All Registered Visitors screen with CNIC records, visitor photos, gate filters, and CSV export',
    showcaseUrl: 'company.gateshield.pro/visitors',
  },

  howItWorks: {
    eyebrow: 'From invitation to check-out',
    title: 'How does GateShield visitor management work?',
    subtitle:
      'A practical, operator-friendly visitor journey from pre-arrival invitation through CNIC verification, QR badge issuance, and one-tap checkout.',
    steps: [
      {
        number: '1',
        phase: '01 / Before arrival',
        title: 'Pre-register or invite VIPs',
        description:
          'Employees or admins pre-register expected guests and VIP visitors in advance so gate staff already have host and department details ready.',
      },
      {
        number: '2',
        phase: '02 / At the entrance',
        title: 'Scan CNIC / ID & capture photo',
        description:
          'Gate operators scan a CNIC or driving licence, capture a live photo, and log optional vehicle or delivery card details in under 30 seconds.',
      },
      {
        number: '3',
        phase: '03 / Inside the workplace',
        title: 'Notify host & issue QR badge',
        description:
          'Alert the host instantly, print or issue a QR visitor pass, and track active headcount live on the Gate Control Dashboard with automatic overstay alerts.',
      },
      {
        number: '4',
        phase: '04 / On departure',
        title: 'Check out & export reports',
        description:
          'Scan the QR badge at exit to log exact departure times and export filterable CSV or printable gate audit reports whenever compliance needs them.',
      },
    ] as VmsStepItem[],
    screens: [
      {
        id: 'checkin',
        label: 'New Check-In Registration',
        url: 'company.gateshield.pro/visitors#register',
        image: '/images/vms/checkin-registration.webp',
        alt: 'GateShield New Check-In Registration workflow with host selection and document verification',
      },
      {
        id: 'dashboard',
        label: 'Live Gate Dashboard',
        url: 'company.gateshield.pro/dashboard',
        image: '/images/vms/dashboard-light.webp',
        alt: 'GateShield Gate Control Dashboard tracking live visitors inside the facility and overstay alerts',
      },
      {
        id: 'reports',
        label: 'Reports & Export',
        url: 'company.gateshield.pro/reports',
        image: '/images/vms/reports-analytics.webp',
        alt: 'GateShield Reports and Analytics screen with gate, category, date filters and CSV export',
      },
    ],
    footnoteText:
      'WhatsApp integration, multi-location gates, blacklisting, and evacuation alerts depend on your selected plan.',
    footnoteLinkLabel: 'Compare available capabilities.',
  },

  capabilities: {
    eyebrow: 'Product capabilities',
    title: 'Visitor management features, explained clearly.',
    subtitle:
      'Every core module inside GateShield is built for fast reception desks and high-traffic security gates—with zero cluttered setup.',
    items: [
      {
        tag: '01 / Employee & Admin Portal',
        title: 'Pre-registration & VIP invitations',
        description:
          'Invite expected guests and VIPs before they arrive so front-desk operators verify and check them in without delays.',
        iconName: 'calendar',
        actionLabel: 'Request demo',
      },
      {
        tag: '02 / Instant Optical Capture',
        title: 'CNIC & Driving Licence scanning',
        description:
          'Scan national IDs or driving licences automatically to capture accurate names, ID numbers, and expiry dates with zero manual typing errors.',
        iconName: 'scan',
        actionLabel: 'Request demo',
      },
      {
        tag: '03 / Contactless Pass Flow',
        title: 'QR passes & printed badges',
        description:
          'Generate scannable QR visitor badges with custom facility badge prefixes, photo ID, host info, and quick QR check-out.',
        iconName: 'qr',
        actionLabel: 'Request demo',
      },
      {
        tag: '04 / WhatsApp & Portal Alerts',
        title: 'Instant host notifications',
        description:
          'Notify hosts immediately when their visitor or interview candidate arrives—eliminating reception intercom delays and missed guests.',
        iconName: 'bell',
        actionLabel: 'Request demo',
      },
      {
        tag: '05 / Category-Based Logs',
        title: 'Separate workplace registers',
        description:
          'Maintain clean dedicated logs for Visitors, Vendors, Interview Candidates, Special Guests, VIPs, Contractors, and Deliveries.',
        iconName: 'badge',
        actionLabel: 'Request demo',
      },
      {
        tag: '06 / Security & Watchlist',
        title: 'Photo archive & blacklisting',
        description:
          'Store visitor photos, scanned ID cards, and lifetime visit history—with one-click VIP tagging or blacklisting for restricted individuals.',
        iconName: 'shield',
        actionLabel: 'Request demo',
      },
      {
        tag: '07 / Real-Time Occupancy',
        title: 'Live records & CSV reports',
        description:
          'See exactly who is currently inside your premises, monitor overstay alerts (>8h configurable), and export date-filtered CSV or print reports.',
        iconName: 'chart',
        actionLabel: 'Request demo',
      },
      {
        tag: '08 / Premium & Enterprise',
        title: 'Multi-gate & evacuation alerts',
        description:
          'Manage multiple gates or branches from one central dashboard with gate-assigned operators, approved-IP login rules, and emergency roll-call.',
        iconName: 'building',
        actionLabel: 'Request demo',
      },
    ] as VmsCapabilityItem[],
  },

  cloudSection: {
    eyebrow: 'Cloud-based visitor check-in',
    title: 'Web-based visitor management system: manage check-ins without a local server',
    subtitle:
      'Access live visitor logs, approve operator requests, and administer every gate from any standard web browser—no proprietary kiosk hardware or on-premise servers to maintain.',
    cards: [
      {
        iconName: 'monitor',
        title: 'Access visitor records from any browser',
        description:
          'Search by name, CNIC, phone, card number, vehicle plate, or host across all gates from desktop or tablet with role-restricted admin permissions.',
      },
      {
        iconName: 'tablet',
        title: 'Bilingual English & Urdu gate interface',
        description:
          'Switch between English and Urdu in one click (plus Light & Dark mode) so both corporate receptionists and main-gate security guards operate confidently on day one.',
      },
      {
        iconName: 'globe',
        title: 'Manage multiple gates & locations centrally',
        description:
          'Add multiple checkpoints (Entry, Exit, or Both), assign dedicated gate operators with QR login cards, and oversee every site from one unified control panel.',
      },
    ] as VmsSimpleCard[],
    ctaLabel: 'Book a Live Walkthrough',
  },

  whyItMatters: {
    eyebrow: 'Why it matters',
    title: 'Less administration at reception. More visibility for your team.',
    paragraphs: [
      'Visitors expect a quick, dignified welcome. Security guards and receptionists need fewer repetitive manual steps. Facility and HR leaders need reliable, searchable records they can trust during audits or emergencies.',
      'GateShield is purpose-built for workplaces replacing paper registers, standardizing multi-gate security, or separating guest, vendor, contractor, and delivery logs without a complex IT rollout.',
    ],
    ctaLabel: 'See the complete workflow',
    cardTitle: 'What buyers should verify',
    checklist: [
      'Daily visitor, vendor, and vehicle volume across peak hours',
      'CNIC / driving licence scanning & live photo capture speed',
      'Host approval & notification channels (WhatsApp / portal)',
      'Overstay thresholds, blacklisting, and immutable audit trails',
      'Multi-gate operator roles, QR login cards, and IP restrictions',
      'English & Urdu usability for both reception and security staff',
    ],
  },

  workplaceNeeds: {
    eyebrow: "Who it's built for",
    title: 'Visitor check-in for different workplace needs.',
    subtitle:
      'A corporate lobby, a multi-gate factory, and a hospital entrance each require different registers and approval flows. Explore how GateShield adapts to your facility.',
    cards: [
      {
        iconName: 'office',
        title: 'Corporate offices',
        description:
          'Manage clients, interview candidates, VIP guests, and employee invitations with instant host alerts, meeting room coordination, and branded QR passes.',
        linkLabel: 'View customer stories',
        href: '/case-studies',
      },
      {
        iconName: 'factory',
        title: 'Factories & warehouses',
        description:
          'Control vendor, contractor, and cargo vehicle traffic with dedicated registers, CNIC scanning, delivery document photos, and live inside-facility headcounts.',
        linkLabel: 'View customer stories',
        href: '/case-studies',
      },
      {
        iconName: 'hospital',
        title: 'Hospitals, campuses & societies',
        description:
          'Handle high daily visitor volume cleanly with 30-second ID verification, photo records, configurable overstay alerts, and instant emergency roll-call visibility.',
        linkLabel: 'View customer stories',
        href: '/case-studies',
      },
    ] as VmsSimpleCard[],
  },

  choosingProvider: {
    eyebrow: 'Choosing a provider',
    title: 'How should you compare visitor management systems?',
    paragraphs: [
      "Don't judge visitor management software solely by a headline price or a long checklist of unused add-ons. Compare each platform on the exact gate workflow your team runs every day—from ID scanning to host notifications and report exports.",
      'Before selecting a vendor, verify hardware requirements (standard tablets vs. costly proprietary kiosks), monthly check-in limits, operator ease of use, multi-gate controls, CSV export ownership, and local onboarding support.',
    ],
    linkLabel: 'Read our workplace security & compliance guides',
    linkHref: '/blog',
    cardTitle: 'A five-question shortlist',
    questions: [
      'How many visitors, gates, and locations do you manage daily?',
      'Can security staff scan CNICs and issue QR passes in under 30 seconds?',
      'Do you need separate logs for vendors, contractors, VIPs, and vehicles?',
      'Are operator permissions, audit logs, and IP restrictions built in?',
      'Can your team export complete CSV/print records anytime without lock-in?',
    ],
  },

  securitySection: {
    eyebrow: 'Security and compliance',
    title: 'Visitor data protected by structured access & audit controls.',
    subtitle:
      'Unlike open paper logbooks where every visitor can read previous guests’ personal CNIC and phone numbers, GateShield secures every entry behind role-based access, immutable audit trails, and approved-network controls.',
    ctaLabel: 'Request Security Overview',
    tabs: [
      {
        id: 'audit',
        label: 'Security Audit Logs',
        url: 'company.gateshield.pro/audit-logs',
        image: '/images/vms/security-audit-logs.webp',
        alt: 'GateShield Security Audit Logs showing immutable timestamped check-ins, check-outs, and operator logins',
      },
      {
        id: 'access',
        label: 'Operator & Access Control',
        url: 'company.gateshield.pro/access',
        image: '/images/vms/access-management.webp',
        alt: 'GateShield Operator and Access Management screen showing gate assignments, roles, and QR login cards',
      },
      {
        id: 'gates',
        label: 'Gate & IP Network Rules',
        url: 'company.gateshield.pro/settings',
        image: '/images/vms/system-gates.webp',
        alt: 'GateShield System Settings screen showing gate checkpoints, overstay threshold, and approved IP network access',
      },
    ],
    proseTitle: 'Built for accountable gate operations',
    proseBody:
      'Every check-in, check-out, operator QR login, blacklist flag, and configuration change is automatically logged with actor identity and exact timestamp. Restrict operator logins to approved office IP addresses and configure custom overstay alert thresholds per facility.',
    footnote:
      'Available security controls such as blacklisting, evacuation alerts, and multi-location administration depend on your active GateShield plan. Contact our team for a tailored security walkthrough.',
  },

  reviews: {
    eyebrow: 'Workplace feedback',
    title: 'Trusted by Security, HR & Operations Teams',
    subtitle:
      'Built for real reception desks and industrial security gates—replacing paper registers across corporate offices, manufacturing plants, and logistics hubs.',
    featured: {
      title: '"Complete visibility across our main gate and instant audit exports"',
      quote:
        'We needed a practical way to replace handwritten registers at our factory gate without slowing down morning shifts. GateShield scans CNICs in seconds, separates visitors from vendors and delivery vehicles, and gives our admin team a live inside-facility count with one-click CSV reports.',
      author: 'Tariq Mahmood',
      role: 'Head of Admin & Security · Textile Manufacturing',
      badge: 'Manufacturing',
      avatar: 'TM',
    } as VmsReviewItem,
    cards: [
      {
        title: '"Our guards picked up the Urdu interface in one afternoon"',
        quote:
          'Other tools were too complicated for gate operators. Having a clean English and Urdu toggle right in the dashboard meant our security staff started scanning IDs and printing QR badges on day one without constant IT help.',
        author: 'Kamran Siddiqui',
        role: 'Facility Operations Manager · Corporate Tower',
        badge: 'Corporate Office',
        avatar: 'KS',
      },
      {
        title: '"No more waiting guests or lost interview records"',
        quote:
          'HR loves the dedicated Interview register and pre-registration flow. Reception gets an organized list of expected candidates, hosts get notified immediately, and every entry has a clean timestamped log.',
        author: 'Sana Farooq',
        role: 'HR & People Lead · Technology Services',
        badge: 'HR & Reception',
        avatar: 'SF',
      },
      {
        title: '"Immutable audit logs and IP access control gave IT peace of mind"',
        quote:
          'Restricting operator logins to our facility network and reviewing every check-in, check-out, and admin action in Security Audit Logs made our compliance review effortless compared to paper books.',
        author: 'Bilal Ahmed',
        role: 'IT & Compliance Manager · Logistics Hub',
        badge: 'Warehouse & Logistics',
        avatar: 'BA',
      },
    ] as VmsReviewItem[],
    trustPills: [
      { label: 'Setup Time', value: 'Under 30 Min' },
      { label: 'Check-In Speed', value: '~30 Seconds' },
      { label: 'Dashboard UI', value: 'English & Urdu' },
      { label: 'Free Trial', value: '14 Days · No Card' },
    ],
  },

  faqs: {
    eyebrow: 'Buyer questions',
    title: 'Visitor management FAQs',
    subtitle:
      'Clear answers on how GateShield works, supported devices, multi-gate security, and subscription plans.',
    categories: [
      {
        id: 'getting-started',
        label: 'Getting Started',
        iconName: 'info',
        items: [
          {
            question: 'What is a visitor management system?',
            answer:
              'A visitor management system replaces handwritten paper registers with digital check-in, CNIC/ID scanning, live visitor photos, QR badges, host notifications, and searchable entry-exit logs. GateShield centralizes all of these workflows in one cloud dashboard.',
          },
          {
            question: 'How does GateShield visitor management work?',
            answer:
              'Hosts or admins can pre-register expected visitors and VIPs. On arrival, the operator scans the visitor’s CNIC or driving licence, captures a photo, selects the host and department, and issues a QR pass. GateShield tracks live occupancy and logs exact exit times on checkout.',
          },
          {
            question: 'What is a web-based visitor management system?',
            answer:
              'A web-based VMS runs in the cloud and is accessed directly from standard web browsers—eliminating local servers and manual backups. Authorized admins, HR, and security operators can manage check-ins and reports securely from anywhere according to their role.',
          },
          {
            question: 'Do visitors need to install an app to check in?',
            answer:
              'No. Visitors never need to download an app. Gate operators or receptionists complete check-in directly on a standard tablet, laptop, or desktop browser and issue a printed or digital QR pass in seconds.',
          },
        ],
      },
      {
        id: 'devices',
        label: 'Check-In & Devices',
        iconName: 'device',
        items: [
          {
            question: 'Does GateShield require proprietary kiosks or special hardware?',
            answer:
              'No. GateShield runs on standard iPads, Android tablets, smartphones, and desktop browsers—with optional standard thermal/badge printers if your facility prints physical QR visitor badges.',
          },
          {
            question: 'Can GateShield scan CNICs and driving licences?',
            answer:
              'Yes. GateShield supports fast CNIC and driving licence scanning alongside live photo capture, automatically populating visitor details and archiving scanned ID images securely inside each visitor profile.',
          },
          {
            question: 'Does GateShield print QR visitor badges?',
            answer:
              'Yes. GateShield generates scannable QR visitor passes with configurable badge prefixes, visitor photo, host details, and timestamped QR checkout.',
          },
          {
            question: 'Is the dashboard available in both English and Urdu?',
            answer:
              'Yes. Operators and administrators can switch between English and Urdu in one click—plus Light and Dark display modes—directly from the top bar of the GateShield portal.',
          },
        ],
      },
      {
        id: 'security',
        label: 'Locations & Security',
        iconName: 'shield',
        items: [
          {
            question: 'Can GateShield manage multiple gates and locations?',
            answer:
              'Yes. You can configure multiple checkpoints (Entry, Exit, or Both), assign operators to specific gates, and manage multi-location sites centrally on supported plans (Premium supports up to 2 locations; Enterprise offers unlimited gates and locations).',
          },
          {
            question: 'Does GateShield support blacklisting and overstay alerts?',
            answer:
              'Yes. Admins can configure custom overstay thresholds (e.g., 8 or 12 hours) to flag badges still inside the facility, and Enterprise deployments support visitor blacklisting and evacuation alerts.',
          },
          {
            question: 'How does GateShield keep visitor records secure and private?',
            answer:
              'Unlike open paper books where anyone can see previous visitors’ personal data, GateShield enforces role-based Admin and Operator permissions, immutable Security Audit Logs for every check-in/login, and optional Approved-IP network restrictions for operator portals.',
          },
          {
            question: 'Can we export visitor logs for compliance audits?',
            answer:
              'Yes. Under Reports & Export, authorized administrators can filter visits by date range, gate, category, status, or department and immediately print reports or export clean CSV files.',
          },
        ],
      },
      {
        id: 'pricing',
        label: 'Pricing & Plans',
        iconName: 'pricing',
        items: [
          {
            question: 'What does GateShield cost?',
            answer:
              'GateShield Starter starts at PKR 9,950/month (or PKR 7,000/month billed annually, saving 30%) for single offices. Premium is PKR 14,950/month (or PKR 12,000/month billed annually) for growing multi-gate teams with WhatsApp integration. Enterprise offers custom unlimited pricing. You can view converted prices in USD, EUR, GBP, AED, AUD, CAD, or SAR using the currency switcher.',
          },
          {
            question: 'Is there a free trial before committing?',
            answer:
              'Yes. GateShield offers a 14-day free trial with no credit card required, plus a personalized live walkthrough in English or Urdu so you can test the system with your real gate workflow.',
          },
        ],
      },
    ] as VmsFaqCategory[],
  },

  finalCta: {
    title: 'Make every arrival easier to manage.',
    subtitle:
      'See GateShield running with your actual visitor volumes, gates, and check-in workflow—in English or Urdu.',
    primaryLabel: 'Start 14-Day Free Trial',
    secondaryLabel: 'Book a Live Demo',
  },
};

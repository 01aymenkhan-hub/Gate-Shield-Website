import type { ProductPageConfig } from '@/types/productPage';
import { getRelatedModules } from './sharedModules';

export const contractorManagementData: ProductPageConfig = {
  slug: 'contractor-management-system',
  breadcrumbLabel: 'Contractor Management System',
  seo: {
    title: 'Contractor Management System — Crew Tracking & Gate Compliance | GateShield',
    description:
      'Track maintenance crews, construction teams, and temporary labor cleanly with GateShield Contractor Management System. Scan CNICs, issue contractor passes, and monitor live on-site headcounts.',
    ogImage: '/images/modules/contractors-labor.webp',
    ogAlt: 'GateShield Contractors and Labor Management Dashboard with live INSIDE status tracking',
    featureList:
      'Dedicated Contractor & Labor Register, CNIC & ID Verification, Contractor Pass Numbers (CON-101), Live On-Site Headcount, Overstay Shift Alerts, Blacklist & Immutable Audit Logs',
  },
  hero: {
    eyebrow: 'Contractor Management System',
    headingPrefix: 'Contractors keep changing. ',
    headingAccent: 'Your site security should keep up.',
    subheading:
      'Stop mixing HVAC technicians, construction crews, and temporary labor into your front-desk visitor book. GateShield gives every contractor worker a verified CNIC record, dedicated pass ID, supervising host, and live on-site headcount.',
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    metricsLine: [
      { strong: 'Live', text: 'on-site contractor headcount' },
      { strong: 'CNIC + Photo', text: 'verified worker records' },
      { strong: 'Overstay', text: 'automatic shift-end alerts' },
    ],
    sectors: [
      'Manufacturing & Industrial',
      'Construction & Development',
      'Hospitals & Healthcare',
      'Corporate Facilities',
      'Warehouses & Plants',
      'Utilities & Energy',
    ],
    heroImage: '/images/modules/contractors-labor.webp',
    heroImageAlt: 'GateShield Contractors and Labor screen showing 12 verified contractor workers, pass IDs, and INSIDE status',
    heroUrl: 'company.gateshield.pro/contractors',
    chipTop: {
      title: 'Contractor Pass Active',
      sub: 'CON-101 · Verified CNIC & Supervisor',
    },
    chipBottom: {
      title: 'Live Crew Headcount',
      sub: 'Instant roll-call for safety & audits',
    },
  },
  explainer: {
    eyebrow: 'What It Is',
    title: 'What is a contractor management system?',
    theme: 'light',
    paragraphs: [
      'A contractor management system tracks third-party maintenance technicians, IT vendors, civil works crews, and temporary labor entering your workplace—separating them cleanly from executive guests and employees while verifying every individual’s identity and supervising department.',
      'Inside GateShield, the dedicated Contractors & Labor register logs each worker’s CNIC, phone, supervising engineer or host, assigned contractor card/vehicle number (e.g. CON-101), entry gate, and live INSIDE vs. EXITED status.',
    ],
  },
  problems: {
    eyebrow: 'The Hidden Risk',
    title: 'The hidden compliance risk sitting in your gate register right now',
    subtitle:
      'Temporary workers enter high-risk zones every day—yet most facilities have no reliable record of who is actually on-site.',
    columns: 6,
    cards: [
      {
        icon: 'hardhat',
        title: 'Unverified temporary workers',
        description:
          'Contracting agencies rotate crew members daily; handwritten gate logs fail to verify CNICs or link workers to a responsible internal supervisor.',
      },
      {
        icon: 'alert',
        title: 'Unknown emergency headcounts',
        description:
          'During a fire alarm or plant incident, safety officers have no accurate list of which maintenance workers are still inside the facility.',
      },
      {
        icon: 'clock',
        title: 'Unlogged after-hours overstays',
        description:
          'Contractors finish a shift and leave without signing out—or remain inside restricted zones past authorized hours without triggering an alert.',
      },
      {
        icon: 'layers',
        title: 'Mixed with guest & VIP logs',
        description:
          'Grouping 30 daily labor workers into the same book as corporate guests destroys reporting clarity for HR and security.',
      },
      {
        icon: 'shield',
        title: 'No watchlist or blacklist enforcement',
        description:
          'A worker removed for a safety violation can walk back through another gate next week because guards rely on memory alone.',
      },
      {
        icon: 'file',
        title: 'Painful safety & buyer audits',
        description:
          'Exporting historical contractor attendance by supervisor, date, or gate takes hours of manual ledger transcription.',
      },
    ],
    bottomNote:
      'Every unverified contractor inside your premises creates a safety, security, and audit liability that paper registers cannot solve.',
  },
  howItWorks: {
    eyebrow: '4-Step Site Control',
    title: "How GateShield's contractor management system works",
    subtitle:
      'Keep maintenance and construction crews moving at shift start while maintaining ironclad identity and exit logs.',
    steps: [
      {
        number: '1',
        phase: '01 / Verify ID',
        title: 'Scan contractor CNIC & photo',
        description:
          'Security operators scan each worker’s CNIC or ID card at the gate and capture a clear profile photo in seconds.',
      },
      {
        number: '2',
        phase: '02 / Assign Host & Card',
        title: 'Link supervisor & pass ID',
        description:
          'Tag the supervising engineer or department (Operations, IT, Production, Admin) and issue a numbered contractor card (CON-101).',
      },
      {
        number: '3',
        phase: '03 / Monitor On-Site',
        title: 'Track live INSIDE status',
        description:
          'View every contractor currently on premises in real time—with automatic Overstay Alerts if anyone exceeds shift thresholds.',
      },
      {
        number: '4',
        phase: '04 / Shift Checkout',
        title: 'Scan exit & archive history',
        description:
          'Log exact departure times on exit and export complete contractor logs for safety audits, billing verification, or compliance reviews.',
      },
    ],
    ctaRow: true,
  },
  featureTabs: {
    eyebrow: 'Built For Site Teams',
    title: "What GateShield's contractor management system includes",
    subtitle:
      'Every essential control for industrial gates, maintenance teams, and facility supervisors.',
    tabs: [
      {
        id: 'registry',
        tabLabel: 'Dedicated Contractor Register',
        icon: 'hardhat',
        heading: 'One dedicated register for every contractor and worker on site.',
        description:
          'Separate maintenance crews, civil contractors, and temporary labor from visitors and deliveries—complete with CNIC, phone, supervising host, card #, and status.',
        bullets: [
          'Dedicated Contractors & Labor view with instant search & gate filters',
          'Tracks Card / Pass IDs (CON-101, CON-102) and exact entry timestamps',
          'One-click CSV export for contractor billing & safety reconciliation',
        ],
        image: '/images/modules/contractors-labor.webp',
        imageAlt: 'GateShield Contractors and Labor Registry',
        screenUrl: 'company.gateshield.pro/contractors',
      },
      {
        id: 'live-site',
        tabLabel: 'Live On-Site Headcount',
        icon: 'users',
        heading: 'Know exactly which contractors are inside your facility right now.',
        description:
          'Real-time occupancy tracking displays every active worker on-site alongside Overstay Alerts (>8h configurable) so security never loses track at shift change.',
        bullets: [
          'Live INSIDE vs. EXITED status badges updated in real time',
          'Configurable overstay threshold in System Settings',
          'Instant roll-call visibility during emergency evacuations',
        ],
        image: '/images/vms/dashboard-dark.webp',
        imageAlt: 'GateShield Gate Control Dashboard live occupancy and overstay alerts',
        screenUrl: 'company.gateshield.pro/dashboard',
      },
      {
        id: 'blacklist',
        tabLabel: 'ID Archive & Blacklisting',
        icon: 'shield',
        heading: 'Verify repeat workers and block restricted individuals instantly.',
        description:
          'Every contractor profile preserves lifetime visit history and scanned ID images—allowing security admins to blacklist restricted individuals across all gates.',
        bullets: [
          'One-click Blacklist control on any contractor profile',
          'Lifetime visit count and entry/exit timeline per worker',
          'Prevents unauthorized re-entry across multi-gate plants',
        ],
        image: '/images/vms/visitors-registry.webp',
        imageAlt: 'GateShield Visitor and Contractor Profile Verification',
        screenUrl: 'company.gateshield.pro/visitors',
      },
      {
        id: 'roles',
        tabLabel: 'Role-Based Gate Access',
        icon: 'lock',
        heading: 'Right visibility for admins, operators, and site supervisors.',
        description:
          'Assign gate operators to specific checkpoints using Operator QR Cards while admins maintain centralized control over all gates and settings.',
        bullets: [
          'Separate Admin, Gate Operator, and Employee/Supervisor roles',
          'Approved-IP network rules prevent off-site unauthorized logins',
          'Bilingual English & Urdu UI for seamless guard adoption',
        ],
        image: '/images/vms/access-management.webp',
        imageAlt: 'GateShield Operator and Role Access Management',
        screenUrl: 'company.gateshield.pro/access',
      },
      {
        id: 'audit-reports',
        tabLabel: 'Compliance & Audit Logs',
        icon: 'file',
        heading: 'Audit-ready trails for safety inspections and ISO reviews.',
        description:
          'Every check-in, check-out, and operator action is captured in immutable Security Audit Logs alongside filterable Reports & Export.',
        bullets: [
          'Filter reports by Contractor category, date range, gate, or department',
          'Immutable activity trail of every gate event and operator login',
          'Export clean CSV or printable audit packs in seconds',
        ],
        image: '/images/vms/security-audit-logs.webp',
        imageAlt: 'GateShield Security Audit Logs for Contractor Entries',
        screenUrl: 'company.gateshield.pro/audit-logs',
      },
    ],
  },
  reportsOrCompliance: {
    eyebrow: 'The Compliance Case',
    title: 'Built for workplace safety, buyer audits & operational accountability',
    subtitle:
      'Maintain indisputable digital proof of every third-party worker entering your facility.',
    columns: 3,
    surface: 'dark',
    cards: [
      {
        icon: 'shield',
        title: 'Workplace Duty of Care & Safety',
        description:
          'Ensure every third-party technician and labor crew is identity-verified, assigned to an accountable supervisor, and accounted for during evacuations.',
      },
      {
        icon: 'lock',
        title: 'Data Privacy & Access Control',
        description:
          'Replace open paper registers where worker CNICs and phone numbers are exposed to everyone with encrypted, role-restricted digital records.',
      },
      {
        icon: 'clipboard',
        title: 'Instant Audit Readiness',
        description:
          'Produce date-filtered contractor entry/exit logs, card IDs, and immutable audit trails in seconds whenever ISO or client auditors visit.',
      },
    ],
  },
  industries: {
    eyebrow: 'High-Compliance Sectors',
    title: 'Built for industries where contractor control is not optional',
    subtitle:
      'Trusted across industrial facilities where third-party crews work daily alongside full-time staff.',
    cards: [
      {
        icon: 'factory',
        title: 'Manufacturing & Industrial Plants',
        description:
          'Track machinery maintenance crews, electricians, and shift contractors across multiple factory gates.',
      },
      {
        icon: 'hardhat',
        title: 'Construction & Development',
        description:
          'Manage rotating subcontractor teams with fast CNIC check-in, card tracking, and daily site headcounts.',
      },
      {
        icon: 'hospital',
        title: 'Healthcare & Hospitals',
        description:
          'Control biomedical technicians, HVAC crews, and cleaning vendors entering sensitive hospital wings.',
      },
      {
        icon: 'building',
        title: 'Corporate Offices & Towers',
        description:
          'Log IT cabling teams, elevator technicians, and building maintenance staff separately from corporate guests.',
      },
      {
        icon: 'truck',
        title: 'Warehouses & Energy Sites',
        description:
          'Combine strict perimeter contractor verification with cargo vehicle tracking and overstay alerts.',
      },
    ],
  },
  connectedPlatform: {
    eyebrow: 'Not Bolted On',
    title: 'Contractor management built natively into your gate platform.',
    subtitle: 'Connected to Visitors, Warehouse Cargo, and Emergency Headcounts.',
    description:
      'Instead of maintaining an isolated contractor spreadsheet, GateShield unites Contractors & Labor with Visitor Management, Employee Supervisors, Warehouse Deliveries, and Security Audit Logs.',
    modules: getRelatedModules('contractor-management-system'),
  },
  faqs: {
    eyebrow: 'Contractor FAQs',
    title: 'Frequently Asked Questions About Contractor Management',
    subtitle:
      'Direct answers for safety officers, plant admins, and operations managers.',
    categories: [
      {
        id: 'tracking',
        label: 'Crew Tracking',
        icon: 'info',
        items: [
          {
            question: 'How does GateShield separate contractors from regular visitors?',
            answer:
              'GateShield includes a dedicated Contractors & Labor register with its own category tag, contractor pass/card numbers (e.g. CON-101), supervising host/department, and live INSIDE/EXITED filters.',
          },
          {
            question: 'Can we check how many contractors are currently inside our plant?',
            answer:
              'Yes. Both the Gate Control Dashboard and the Contractors & Labor view show live INSIDE status and trigger Overstay Alerts when workers stay past your configured hour limit.',
          },
          {
            question: 'Can we blacklist a contractor who violated site safety rules?',
            answer:
              'Yes. On Enterprise plans, authorized admins can blacklist individuals from their profile so gate operators are immediately flagged across all checkpoints.',
          },
        ],
      },
      {
        id: 'operations',
        label: 'Gate Operations & Audits',
        icon: 'shield',
        items: [
          {
            question: 'How fast is shift-start check-in for a crew of 15–20 workers?',
            answer:
              'With CNIC scanning and quick host/department selection, each worker is verified and issued a contractor pass in under 30 seconds—cutting morning gate queues dramatically.',
          },
          {
            question: 'Can we export contractor hours and visit logs to CSV?',
            answer:
              'Yes. Filter Reports & Export by the Contractor category, gate, department, or date range and download clean CSV or print-ready audit sheets anytime.',
          },
        ],
      },
    ],
  },
  finalCta: {
    title: 'Every contractor on your site verified. Every exit accounted for.',
    subtitle:
      'Replace manual labor registers with GateShield Contractor Management. Start your 14-day free trial today.',
    primaryLabel: 'Start 14-Day Free Trial',
    secondaryLabel: 'Book a Live Demo',
    ctaPosition: 'after-faq',
  },
};

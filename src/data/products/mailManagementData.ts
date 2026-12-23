import type { ProductPageConfig } from '@/types/productPage';
import { getRelatedModules } from './sharedModules';

export const mailManagementData: ProductPageConfig = {
  slug: 'mail-management-system',
  breadcrumbLabel: 'Mail Management System',
  seo: {
    title: 'Mail Management System — Digital Parcel & Courier Tracking | GateShield',
    description:
      'Log, photograph, notify recipients, and track every incoming and outgoing parcel across every gate and location with GateShield Mail Management System.',
    ogImage: '/images/Mailroom Management.webp',
    ogAlt: 'GateShield Parcel Tracker and Mail Management System Dashboard',
    featureList:
      'Expected Parcel Pre-Alerts, Received Parcel Photo Logging, Recipient Notifications, Delivery Handover Confirmation, Complete Parcel History, Multi-Location Mailroom Tracking',
  },
  hero: {
    eyebrow: 'Mail Management System',
    headingPrefix: 'Give your mailroom the visibility to manage ',
    headingAccent: 'every parcel, at every gate.',
    subheading:
      'Stop losing courier deliveries in handwritten notebooks. Log expected parcels, capture arrival photos, alert recipients instantly, and maintain a complete handover audit trail across every department and location.',
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    metricsLine: [
      { strong: '100%', text: 'parcel custody visibility' },
      { strong: '4-Stage', text: 'Expected → Received → Delivered → History' },
      { strong: 'Zero', text: 'lost or unclaimed couriers' },
    ],
    sectors: [
      'Corporate Offices',
      'Industrial Plants',
      'Logistics Hubs',
      'Hospitals & Labs',
      'Universities',
      'Residential Towers',
    ],
    heroImage: '/images/Mailroom Management.webp',
    heroImageAlt:
      'GateShield Parcel Tracker showing Expected, Received, Delivered parcels and complete parcel history',
    heroUrl: 'company.gateshield.pro/parcels',
    chipTop: {
      title: 'Parcel Logged & Photographed',
      sub: 'TCS, DHL, Leopards & couriers tracked',
    },
    chipBottom: {
      title: 'Recipient Alerted',
      sub: 'Handover timestamp recorded cleanly',
    },
  },
  explainer: {
    eyebrow: 'What It Is',
    title: 'What is a Mail Management System?',
    theme: 'light',
    paragraphs: [
      'A mail management system replaces paper courier logbooks and reception sticky notes with a structured digital parcel workflow. From the moment an employee expects a delivery to the second it is photographed at the gate and handed over, every touchpoint is recorded.',
      'Inside GateShield, Parcel Management lives directly beside your visitor and gate logs—giving receptionists, security guards, and operations teams four dedicated views: Expected Parcels, Received Parcels, Delivered Parcels, and Complete Parcel History.',
    ],
  },
  problems: {
    eyebrow: 'The Paper Mailroom Problem',
    title: 'When your mailroom runs on paper, parcels go missing',
    subtitle:
      'Manual courier registers break down as soon as daily parcel volume grows across multiple departments or gates.',
    columns: 6,
    cards: [
      {
        icon: 'alert',
        title: 'Lost & unverified handovers',
        subtitle: 'No proof of collection',
        description:
          'Handwritten signatures are illegible and offer zero photo or timestamp proof when an employee claims a parcel never reached their desk.',
      },
      {
        icon: 'clock',
        title: 'Delayed recipient pickups',
        subtitle: 'Packages pile up at reception',
        description:
          'When guards rely on intercom calls or manual WhatsApp texts, urgent documents and perishable deliveries sit unnoticed at the front desk.',
      },
      {
        icon: 'file',
        title: 'Zero pre-arrival visibility',
        subtitle: 'Gate staff caught off-guard',
        description:
          'Security operators have no advance notice of expected courier drops, causing confusion over whether a parcel belongs to an active employee.',
      },
      {
        icon: 'camera',
        title: 'No condition record on arrival',
        subtitle: 'Damaged box disputes',
        description:
          'Without capturing incoming parcel photos at check-in, facilities cannot prove whether a package arrived damaged from the courier.',
      },
      {
        icon: 'building',
        title: 'Disconnected multi-gate desks',
        subtitle: 'Blind spots across sites',
        description:
          'Companies with a corporate reception and a separate cargo gate struggle to track which gate received a shipment or who accepted it.',
      },
      {
        icon: 'chart',
        title: 'Zero courier & volume reporting',
        subtitle: 'Impossible to audit',
        description:
          'Flipping through months of paper parcel books wastes hours whenever HR, procurement, or compliance asks for a delivery record.',
      },
    ],
    bottomNote:
      'Every missing document or delayed courier costs staff time, creates friction at reception, and leaves zero audit trail.',
  },
  statsBar: {
    placement: 'after-problems',
    items: [
      {
        value: '85%',
        label: 'Faster parcel intake & recipient pickup turnaround',
      },
      {
        value: '100%',
        label: 'Digital chain-of-custody with entry & delivery timestamps',
      },
      {
        value: '< 20s',
        label: 'To log a courier drop, attach details & alert the owner',
      },
    ],
  },
  solutionSplit: {
    eyebrow: 'The GateShield Solution',
    title: 'One system for every parcel that enters your building',
    subtitle:
      'Manage expected deliveries, reception intake, recipient notifications, and complete handover history from the same GateShield portal your security team already uses.',
    bullets: [
      'Employees pre-register Expected Parcels with courier name (TCS, DHL, Foodpanda, Leopards) and expected arrival date.',
      'Gate operators mark parcels as Received in one tap with receiving date, photo evidence, and owner department matching.',
      'Confirm final delivery with exact Delivery Date & Time so every item moves cleanly into searchable Parcel History.',
    ],
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Request Live Demo',
    image: '/images/modules/parcels-tracker.webp',
    imageAlt: 'GateShield Parcel Tracker live management interface',
    screenUrl: 'company.gateshield.pro/parcels?tab=expected',
    previewStats: [
      { value: '4 Tabs', label: 'Expected · Received · Delivered · History' },
      { value: 'Instant', label: 'Search by owner, phone or courier' },
      { value: 'EN / اردو', label: 'Bilingual gate desk UI' },
    ],
  },
  featureTabs: {
    eyebrow: 'Core Mailroom Capabilities',
    title: 'Everything your mailroom needs in one place',
    subtitle:
      'Switch through the complete lifecycle of every workplace parcel inside GateShield.',
    tabs: [
      {
        id: 'expected',
        tabLabel: 'Expected Parcel Pre-Alerts',
        icon: 'calendar',
        heading: 'Every expected delivery logged before the courier arrives.',
        description:
          'Employees and admins register expected parcels in advance with sender/courier details and department info so the gate desk knows exactly what is coming.',
        bullets: [
          'Pre-log courier name, parcel description, owner phone & department',
          'Eliminate gate confusion for urgent legal or procurement documents',
          'Instant transition from Expected to Received on courier arrival',
        ],
        image: '/images/Mailroom Management.webp',
        imageAlt: 'GateShield Expected Parcels tracking list',
        screenUrl: 'company.gateshield.pro/parcels?tab=expected',
      },
      {
        id: 'intake',
        tabLabel: 'Fast Gate Intake & Photos',
        icon: 'camera',
        heading: 'Register incoming deliveries and document condition in seconds.',
        description:
          'Log walk-in couriers straight from the Check-In or Parcel Tracker screen without switching apps, capturing parcel photos and delivery details accurately.',
        bullets: [
          'Quick "+ Register Parcel" action right inside gate registration',
          'Attach parcel photo and courier details for condition proof',
          'Searchable by owner name, phone number, department, or sender',
        ],
        image: '/images/vms/checkin-registration.webp',
        imageAlt: 'GateShield Check-In Registration with quick Register Parcel button',
        screenUrl: 'company.gateshield.pro/visitors#register-parcel',
      },
      {
        id: 'notify',
        tabLabel: 'Instant Recipient Alerts',
        icon: 'bell',
        heading: 'Automatic notifications sent the moment a parcel is logged.',
        description:
          'Stop calling desks one by one. Alert recipients or department HODs immediately via portal and WhatsApp workflows so parcels are collected promptly.',
        bullets: [
          'Match every parcel to the right employee & department HOD',
          'Reduce lobby clutter and speed up urgent document handovers',
          'Track pending uncollected items inside Received Parcels',
        ],
        image: '/images/modules/departments.webp',
        imageAlt: 'GateShield Department HOD and WhatsApp contact mapping',
        screenUrl: 'company.gateshield.pro/departments',
      },
      {
        id: 'handover',
        tabLabel: 'Handover & Complete History',
        icon: 'clipboard',
        heading: 'Every delivery timestamped and preserved for audits.',
        description:
          'Record exact receiving and handover timestamps so administrators can answer "who picked up my parcel and when?" in two seconds.',
        bullets: [
          'Dedicated Delivered Parcels and Complete Parcel History logs',
          'Filter by date range, gate, status, or department',
          'Print or export CSV audit records anytime',
        ],
        image: '/images/vms/reports-analytics.webp',
        imageAlt: 'GateShield Reports and Analytics CSV Export for deliveries',
        screenUrl: 'company.gateshield.pro/reports',
      },
      {
        id: 'multigate',
        tabLabel: 'Multi-Gate Administration',
        icon: 'building',
        heading: 'Every gate and reception desk managed from one dashboard.',
        description:
          'Whether couriers arrive at the main reception or the back logistics gate, GateShield unifies all parcel entries under role-controlled operator accounts.',
        bullets: [
          'Assign operators to specific reception or cargo gates',
          'Immutable Security Audit Logs track every parcel status update',
          'Switch seamlessly between English and Urdu for gate staff',
        ],
        image: '/images/vms/access-management.webp',
        imageAlt: 'GateShield Operator and Gate Access Management',
        screenUrl: 'company.gateshield.pro/access',
      },
    ],
  },
  howItWorks: {
    eyebrow: '4-Step Mailroom Workflow',
    title: 'How GateShield Mail Management System Works',
    subtitle:
      'A frictionless four-stage parcel flow from pre-alert to verified handover.',
    steps: [
      {
        number: '1',
        phase: '01 / Pre-Alert',
        title: 'Log expected parcel',
        description:
          'Employees or reception log expected courier drops with owner name, department, and courier company (TCS, DHL, Leopards, etc.).',
      },
      {
        number: '2',
        phase: '02 / Intake',
        title: 'Receive & photograph at gate',
        description:
          'When the courier arrives, the gate operator records arrival time, captures parcel photos, and marks the package Received.',
      },
      {
        number: '3',
        phase: '03 / Notify',
        title: 'Alert the recipient',
        description:
          'The recipient or department contact is alerted right away so urgent mail and packages are collected without delay.',
      },
      {
        number: '4',
        phase: '04 / Handover',
        title: 'Confirm delivery & archive',
        description:
          'Mark the item Delivered upon pickup—locking exact delivery date and time into your permanent searchable Parcel History.',
      },
    ],
    ctaRow: true,
  },
  reportsOrCompliance: {
    eyebrow: 'Mailroom Analytics',
    title: 'Reports That Help You Manage the Mailroom, Not Just Record It',
    subtitle:
      'Turn daily courier activity into clean operational oversight across departments and gates.',
    columns: 4,
    surface: 'white',
    cards: [
      {
        icon: 'package',
        title: 'Pending Pickup Queue',
        description:
          'Instantly see all Received parcels still sitting at reception waiting for employee collection.',
      },
      {
        icon: 'clock',
        title: 'Turnaround Timestamps',
        description:
          'Compare Arrival Date, Receiving Date, and Delivery Date & Time on every single shipment.',
      },
      {
        icon: 'truck',
        title: 'Courier & Sender Breakdown',
        description:
          'Search deliveries by courier provider (TCS, DHL, local dispatchers) to spot peak drop windows.',
      },
      {
        icon: 'file',
        title: 'One-Click CSV & Print Exports',
        description:
          'Download complete filterable delivery and gate logs for procurement, admin, and compliance audits.',
      },
    ],
  },
  industries: {
    eyebrow: 'Built For Volume',
    title: 'Built for organizations that move real parcel volume',
    subtitle:
      'Designed for busy receptions, corporate towers, and multi-gate industrial facilities.',
    cards: [
      {
        icon: 'building',
        title: 'Corporate Offices & HQs',
        description:
          'Track executive couriers, bank documents, IT hardware shipments, and daily employee deliveries cleanly.',
      },
      {
        icon: 'factory',
        title: 'Manufacturing & Factories',
        description:
          'Log spare parts, procurement samples, and supplier parcels at the main gate before routing to production.',
      },
      {
        icon: 'hospital',
        title: 'Hospitals & Diagnostic Labs',
        description:
          'Maintain strict custody timestamps for medical supplies, lab reports, and vendor packages.',
      },
      {
        icon: 'briefcase',
        title: 'Coworking & Business Centers',
        description:
          'Manage incoming mail for dozens of tenant companies from one organized front-desk dashboard.',
      },
      {
        icon: 'globe',
        title: 'Universities & Campuses',
        description:
          'Organize faculty, admissions, and administrative mail across departments with searchable history.',
      },
      {
        icon: 'shield',
        title: 'Residential Towers & Societies',
        description:
          'Record resident courier and food/e-commerce drops securely at the gatehouse with zero disputes.',
      },
    ],
  },
  connectedPlatform: {
    eyebrow: 'Unified Workplace Suite',
    title: 'Mail management built into the platform your gate already runs on.',
    subtitle: 'No separate mailroom tool or extra logins to juggle.',
    description:
      'GateShield connects Parcel Management directly with Visitor Management, Employee Portal, Warehouse Deliveries, and Security Audit Logs—so reception and security operate from one clean interface.',
    modules: getRelatedModules('mail-management-system'),
  },
  scalingOrWhyGrid: {
    eyebrow: 'Enterprise Ready',
    title: 'A mailroom system that scales with you',
    subtitle:
      'Start at one reception desk and expand smoothly to multi-gate corporate campuses.',
    cards: [
      {
        icon: 'layers',
        title: 'Multi-Gate & Multi-Site Ready',
        description:
          'Track parcels arriving at separate reception lobbies and cargo gates under one central admin view.',
        badges: ['Multi-Gate', 'Central Admin'],
      },
      {
        icon: 'globe',
        title: 'Bilingual English & Urdu Desk UI',
        description:
          'Switch between English and Urdu in one click so both receptionists and security guards log parcels effortlessly.',
        badges: ['English', 'اردو'],
      },
      {
        icon: 'lock',
        title: 'Role-Based Access & Audit Logs',
        description:
          'Every parcel intake, handover, and operator action is logged with actor identity and exact timestamp.',
        badges: ['Audit Trail', 'RBAC'],
      },
      {
        icon: 'smartphone',
        title: 'Works on Any Browser or Tablet',
        description:
          'No proprietary scanners or expensive mailroom kiosks required—run directly on existing reception PCs or tablets.',
        badges: ['Web', 'Tablet'],
      },
      {
        icon: 'zap',
        title: 'Live in Under 30 Minutes',
        description:
          'Configure departments, add operators, and log your first live courier delivery the very same day.',
        badges: ['Fast Setup', 'Zero Hardware'],
      },
    ],
  },
  finalCta: {
    title: 'Give your mailroom a system that runs itself',
    subtitle:
      'Eliminate lost parcels and paper courier books. Try GateShield Mail Management free for 14 days.',
    primaryLabel: 'Start 14-Day Free Trial',
    secondaryLabel: 'Book a Live Demo',
    ctaPosition: 'before-faq',
  },
  faqs: {
    eyebrow: 'Mailroom FAQs',
    title: 'Frequently Asked Questions About GateShield Mail Management',
    subtitle:
      'Everything reception, security, and facilities teams ask before digitizing their mailroom.',
    categories: [
      {
        id: 'general',
        label: 'Getting Started',
        icon: 'info',
        items: [
          {
            question: 'How does GateShield track incoming parcels?',
            answer:
              'GateShield organizes every shipment across four clear stages: Expected Parcels, Received Parcels, Delivered Parcels, and Complete Parcel History—recording owner name, phone, department, courier/sender, and timestamps.',
          },
          {
            question: 'Can employees pre-register expected deliveries?',
            answer:
              'Yes. Expected parcels can be logged ahead of arrival with courier details and expected date so the gate desk immediately recognizes the shipment when the courier arrives.',
          },
          {
            question: 'Can we log walk-in courier drops without pre-registration?',
            answer:
              'Yes. Security operators can register any walk-in courier delivery directly using the "+ Register Parcel" action in seconds.',
          },
        ],
      },
      {
        id: 'operations',
        label: 'Photos & Handovers',
        icon: 'device',
        items: [
          {
            question: 'Does GateShield support parcel photo capture?',
            answer:
              'Yes. Gate staff can capture photos of incoming parcels and delivery documents to maintain visual proof of package condition on arrival.',
          },
          {
            question: 'Do we need special barcode scanners or mailroom hardware?',
            answer:
              'No. GateShield runs smoothly on standard laptops, desktops, tablets, or smartphones at your reception or security gate.',
          },
          {
            question: 'Can security guards use the parcel tracker in Urdu?',
            answer:
              'Yes. The entire GateShield portal—including Parcel Tracker, Received Parcels, Delivered Parcels, and History—switches instantly between English and Urdu.',
          },
        ],
      },
      {
        id: 'security',
        label: 'Audit & Plans',
        icon: 'shield',
        items: [
          {
            question: 'Is every parcel action recorded in audit logs?',
            answer:
              'Yes. All operator logins and gate actions are preserved with timestamps under Security Audit Logs and exportable reports.',
          },
          {
            question: 'Is Mail Management included with GateShield plans?',
            answer:
              'Yes, Parcel Management is built natively inside the GateShield workplace platform. Book a quick demo and our team will match the right plan to your monthly parcel and visitor volume.',
          },
        ],
      },
    ],
  },
};

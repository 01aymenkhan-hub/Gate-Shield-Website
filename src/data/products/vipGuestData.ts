import type { ProductPageConfig } from '@/types/productPage';
import { getRelatedModules } from './sharedModules';

export const vipGuestData: ProductPageConfig = {
  slug: 'vip-guest-management',
  breadcrumbLabel: 'VIP Guest Management',
  seo: {
    title: 'VIP Guest Management — Pre-Registered Fast-Track Gate Entry | GateShield',
    description:
      'Deliver a zero-wait executive arrival with GateShield VIP Guest Management. Pre-register VIPs with vehicle numbers, alert all operator gates automatically, and issue direct gate passes.',
    ogImage: '/images/VIP Guest Management.webp',
    ogAlt: 'GateShield VIP Guest List with No Visitor Card Required and Direct Gate Pass check-in',
    featureList:
      'Pre-Registered VIP Profiles, Vehicle Number Fast-Track Recognition, Automatic All-Gate Operator Alerts, Direct Gate Pass (No Visitor Card Required), One-Tap VIP Check-In & Check-Out, Executive Arrival Logs',
  },
  hero: {
    eyebrow: 'VIP Guest Management',
    headingPrefix: 'Zero-wait executive arrivals with ',
    headingAccent: 'pre-registered VIP gate passes.',
    subheading:
      'Never ask board members, investors, government dignitaries, or key clients to wait at the barrier filling out forms. Pre-register VIP details and vehicle plate numbers once—GateShield notifies every operator gate automatically for instant one-tap entry.',
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    metricsLine: [
      { strong: 'Zero Wait', text: 'Direct Gate Pass · No card required' },
      { strong: 'All Gates', text: 'operators notified automatically' },
      { strong: 'Vehicle Plate', text: 'instant gate recognition' },
    ],
    sectors: [
      'Corporate Headquarters',
      'Industrial Groups',
      'Hotels & Executive Clubs',
      'Government & Diplomatic',
      'Hospitals & Leadership',
      'Exhibitions & Events',
    ],
    heroImage: '/images/VIP Guest Management.webp',
    heroImageAlt: 'GateShield VIP Guest List showing Upcoming VIPs, Vehicle Number badges, and one-tap VIP Check In',
    heroUrl: 'company.gateshield.pro/vip-guests',
    chipTop: {
      title: 'Direct Gate Pass Active',
      sub: 'No Visitor Card Required · Fast-Track',
    },
    chipBottom: {
      title: 'All Operator Gates Notified',
      sub: 'Vehicle plate & planned arrival synced',
    },
  },
  statsBar: {
    placement: 'after-hero',
    items: [
      {
        value: '< 5s',
        label: 'Gate clearance time with pre-registered vehicle plates',
      },
      {
        value: '100%',
        label: 'Operator gates automatically alerted before VIP arrival',
      },
      {
        value: 'Zero',
        label: 'Paper forms or awkward ID delays for executive guests',
      },
      {
        value: '4 Views',
        label: 'All VIPs · Upcoming · Inside · Checked Out',
      },
    ],
  },
  explainer: {
    eyebrow: 'Executive Protocol',
    title: 'What is VIP Guest Management Software?',
    theme: 'light',
    paragraphs: [
      'VIP Guest Management gives executive assistants, leadership teams, and security chiefs a dedicated priority protocol for high-profile visitors—combining effortless white-glove hospitality with complete digital security accountability.',
      'In GateShield, admins invite a VIP in seconds right from the Gate Control Dashboard—entering name, designation (e.g., Chairman, CEO), vehicle plate number, phone, planned arrival time, optional CNIC/photo, and notes. All operator gates are alerted immediately so the guest receives a Direct Gate Pass with zero reception friction.',
    ],
  },
  problems: {
    eyebrow: 'Why Standard Check-In Fails VIPs',
    title: 'Executive guests should never wait in a manual gate queue',
    subtitle:
      'Standard walk-in registration creates embarrassing friction when board members or key clients pull up to your gate.',
    columns: 6,
    cards: [
      {
        icon: 'car',
        title: 'Vehicles stopped at the barrier',
        description:
          'Security guards stop an expected CEO or investor’s car because nobody communicated their vehicle plate number to the main gate.',
      },
      {
        icon: 'clock',
        title: 'Unnecessary reception delays',
        description:
          'Asking senior dignitaries to hand over IDs and wait while guards type details leaves a poor first impression.',
      },
      {
        icon: 'bell',
        title: 'Missed radio & WhatsApp handoffs',
        description:
          'Verbal instructions to the morning shift guard get forgotten by the afternoon shift before the VIP arrives.',
      },
      {
        icon: 'building',
        title: 'Wrong-gate arrival confusion',
        description:
          'On multi-gate campuses, a VIP arriving at Gate B instead of Gate A gets held up because only one guard was informed.',
      },
      {
        icon: 'crown',
        title: 'No protocol notes for reception',
        description:
          'Designations, escort requirements, and special hospitality instructions never reach the front-desk team in time.',
      },
      {
        icon: 'file',
        title: 'Missing executive visit records',
        description:
          'Skipping the register altogether to "save time" leaves security with zero record of arrival and departure times.',
      },
    ],
    bottomNote:
      'GateShield delivers white-glove VIP entry AND complete security logging—without sacrificing either.',
  },
  solutionSplit: {
    eyebrow: 'Fast-Track VIP Protocol',
    title: 'Pre-register once. Notify every gate automatically.',
    subtitle:
      'Use the one-click "Invite VIP Guest" modal right from the GateShield Dashboard to put every gate operator on alert.',
    bullets: [
      'Capture VIP Name, Designation (Chairman, CEO, Director), Vehicle Number (e.g. LEB-2026), Phone Number, Planned Arrival Time, optional CNIC, Guest Photo, and special notes.',
      'GateShield instantly broadcasts the upcoming VIP record to all operator gates with a clear "Direct Gate Pass · No Visitor Card Required" banner.',
      'Guards recognize the vehicle plate at the barrier and tap the green "VIP Check In" button—recording exact entry time and gate without delaying the car.',
    ],
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    image: '/images/modules/vip-invite-modal.webp',
    imageAlt: 'GateShield Add VIP Guest pre-registration modal with Designation, Vehicle Number, and Planned Arrival Time',
    screenUrl: 'company.gateshield.pro/dashboard#invite-vip',
    previewStats: [
      { value: '1-Tap', label: 'VIP Check-In at barrier' },
      { value: 'Plate ID', label: 'High-contrast vehicle badge' },
      { value: 'All Gates', label: 'Instant operator sync' },
    ],
  },
  capabilitiesGrid: {
    eyebrow: 'VIP Protocol Capabilities',
    title: 'White-glove hospitality paired with enterprise gate control',
    subtitle:
      'Every detail designed for smooth executive welcomes and accurate security logs.',
    columns: 3,
    surface: 'white',
    cards: [
      {
        icon: 'crown',
        title: 'No Visitor Card Required',
        description:
          'VIP entries carry an explicit Direct Gate Pass status so guards clear executive guests immediately without issuing temporary lobby cards.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'car',
        title: 'High-Visibility Vehicle Badges',
        description:
          'Prominent vehicle number badges (e.g. LKE325352) let barrier guards spot and wave through VIP cars in seconds.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'bell',
        title: 'Broadcast to All Operator Gates',
        description:
          'Adding a VIP automatically notifies every active gate operator so entry is seamless regardless of which gate the guest uses.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'clock',
        title: '4 Live VIP Status Filters',
        description:
          'Switch cleanly between All VIPs, Upcoming arrivals, Currently Inside, and Checked Out executive visits.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'users',
        title: 'One-Click Promote to VIP',
        description:
          'Promote any frequent executive visitor straight from their visitor profile using the "Mark as VIP" action.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'shield',
        title: 'Complete Entry & Exit Audit',
        description:
          'Log exact arrival gate, entry timestamp, and departure timestamp cleanly inside Reports & Security Audit Logs.',
        actionLabel: 'Request demo',
      },
    ],
  },
  howItWorks: {
    eyebrow: '4-Step VIP Arrival',
    title: 'From executive invitation to effortless gate clearance',
    subtitle:
      'Coordinate leadership assistants, reception, and gate guards in four clean steps.',
    steps: [
      {
        number: '1',
        phase: '01 / Pre-Register',
        title: 'Invite VIP from dashboard',
        description:
          'Admin or executive secretary clicks "Invite VIP Guest" and enters name, designation, vehicle number, and planned arrival time.',
      },
      {
        number: '2',
        phase: '02 / Broadcast',
        title: 'Alert all operator gates',
        description:
          'GateShield pushes the upcoming VIP card to every active gate terminal automatically—complete with vehicle plate badge and notes.',
      },
      {
        number: '3',
        phase: '03 / Instant Entry',
        title: 'One-tap VIP Check-In',
        description:
          'As the vehicle approaches, the guard verifies the plate and taps "VIP Check In" for instant Direct Gate Pass clearance.',
      },
      {
        number: '4',
        phase: '04 / Departure',
        title: 'Smooth checkout & log',
        description:
          'Exit time and gate are logged cleanly in the Checked Out tab and archived for executive reporting.',
      },
    ],
    ctaRow: true,
  },
  featureTabs: {
    eyebrow: 'Inside GateShield VIP',
    title: 'See every VIP management screen in action',
    subtitle:
      'Designed to look dignified, load fast, and eliminate arrival friction.',
    tabs: [
      {
        id: 'vip-list',
        tabLabel: 'Live VIP Guest List',
        icon: 'crown',
        heading: 'Upcoming, Inside, and Checked Out VIPs at a glance.',
        description:
          'Search by VIP name, vehicle number, or designation—with prominent dark vehicle badges, planned arrival times, and one-tap VIP Check-In.',
        bullets: [
          'Instant gate banner confirms all operator gates are notified',
          'Edit or cancel upcoming VIP invitations anytime before arrival',
          'Filter cleanly by active gate checkpoint',
        ],
        image: '/images/VIP Guest Management.webp',
        imageAlt: 'GateShield VIP Guest List interface',
        screenUrl: 'company.gateshield.pro/vip-guests',
      },
      {
        id: 'vip-modal',
        tabLabel: 'Quick VIP Invitation',
        icon: 'calendar',
        heading: 'Pre-register a VIP guest in under 20 seconds.',
        description:
          'Launch the Add VIP Guest modal directly from the Gate Control Dashboard—no navigating through complex multi-page forms.',
        bullets: [
          'Captures Designation, Vehicle #, Phone, Arrival Time & Notes',
          'Optional CNIC and Guest Photo upload for extra verification',
          'Zero visitor card hassle on arrival',
        ],
        image: '/images/modules/vip-invite-modal.webp',
        imageAlt: 'GateShield Add VIP Guest modal',
        screenUrl: 'company.gateshield.pro/dashboard#invite-vip',
      },
      {
        id: 'special-guests',
        tabLabel: 'Invited & Special Guests',
        icon: 'users',
        heading: 'Coordinate both VIPs and standard invited guests cleanly.',
        description:
          'Run separate Invited Guest and VIP Guest workflows so everyday hosted meetings and top-level executive visits each get the right protocol.',
        bullets: [
          'Dedicated Invited Guests register beside VIP Guest List',
          'Full host, department, and entry timestamp tracking',
          'Promote key guests to VIP status in a single click',
        ],
        image: '/images/modules/special-guests.webp',
        imageAlt: 'GateShield Invited Guests Registry',
        screenUrl: 'company.gateshield.pro/special-guests',
      },
      {
        id: 'audit-control',
        tabLabel: 'Gate Security & Audit Trail',
        icon: 'shield',
        heading: 'Full accountability without slowing down VIPs.',
        description:
          'Even with zero-wait gate passes, every VIP check-in and check-out is logged accurately inside GateShield’s immutable Security Audit Logs.',
        bullets: [
          'Records exact entry gate, exit gate, and operator identity',
          'Exportable executive visit history under Reports & Export',
          'Bilingual English & Urdu UI for seamless guard execution',
        ],
        image: '/images/vms/security-audit-logs.webp',
        imageAlt: 'GateShield Security Audit Logs',
        screenUrl: 'company.gateshield.pro/audit-logs',
      },
    ],
  },
  industries: {
    eyebrow: 'Built For High-Touch Welcomes',
    title: 'Where VIP Guest Management makes an immediate impression',
    subtitle:
      'Tailored for organizations hosting executives, investors, delegations, and high-profile attendees.',
    cards: [
      {
        icon: 'building',
        title: 'Corporate Groups & HQs',
        description:
          'Welcome board directors, banking partners, and enterprise clients with zero barrier waiting time.',
      },
      {
        icon: 'factory',
        title: 'Industrial & Textile Plants',
        description:
          'Give international buyers and compliance delegations seamless fast-track entry separate from cargo gates.',
      },
      {
        icon: 'crown',
        title: 'Exhibitions, Events & Venues',
        description:
          'Manage pre-registered speakers, sponsors, and VIP attendees with instant gate verification.',
      },
      {
        icon: 'shield',
        title: 'Residential Communities & Clubs',
        description:
          'Pre-authorize executive guests and vehicles at society gates with full entry/exit audit logs.',
      },
    ],
  },
  connectedPlatform: {
    eyebrow: 'Part Of One Workplace Suite',
    title: 'VIP Guest Management integrated with every GateShield module',
    subtitle: 'One platform for VIPs, visitors, meeting rooms, and gate security.',
    description:
      'Pair VIP Guest Management with Meeting Room & Catering Booking, Visitor Management, and Employee Portal so executive visits feel effortless from the gate barrier to the boardroom.',
    modules: getRelatedModules('vip-guest-management'),
  },
  faqs: {
    eyebrow: 'VIP Guest FAQs',
    title: 'Frequently Asked Questions About VIP Guest Management',
    subtitle:
      'Key details on VIP pre-registration, vehicle recognition, and operator gate alerts.',
    categories: [
      {
        id: 'vip-flow',
        label: 'VIP Workflow',
        icon: 'info',
        items: [
          {
            question: 'Do VIP guests need to fill out a form or carry a visitor card?',
            answer:
              'No. Pre-registered VIP entries carry a "Direct Gate Pass · No Visitor Card Required" status so gate operators recognize the vehicle plate and check them in with one tap.',
          },
          {
            question: 'How do security guards know a VIP is arriving?',
            answer:
              'As soon as an admin saves a VIP invitation, GateShield notifies all operator gates automatically and displays the VIP under Upcoming with their designation, vehicle plate badge, and planned arrival time.',
          },
          {
            question: 'Can we convert a regular visitor into a VIP?',
            answer:
              'Yes. Any existing visitor profile includes a one-click "Mark as VIP" button for future priority handling.',
          },
        ],
      },
      {
        id: 'vip-security',
        label: 'Multi-Gate & Security',
        icon: 'shield',
        items: [
          {
            question: 'What if the VIP arrives at a different gate than expected?',
            answer:
              'Because GateShield syncs the VIP list across all operator gates, guards at any checkpoint can immediately see the guest’s vehicle badge and complete VIP Check-In.',
          },
          {
            question: 'Are VIP arrival and exit times still recorded for security?',
            answer:
              'Yes. GateShield logs exact entry gate, entry timestamp, and exit timestamp on the VIP card and inside Security Audit Logs.',
          },
        ],
      },
    ],
  },
  finalCta: {
    title: 'Give every VIP guest a seamless, zero-wait welcome',
    subtitle:
      'See GateShield VIP Guest Management in action with your real gate workflow—in English or Urdu.',
    primaryLabel: 'Start 14-Day Free Trial',
    secondaryLabel: 'Book a Live Demo',
    ctaPosition: 'after-faq',
  },
};

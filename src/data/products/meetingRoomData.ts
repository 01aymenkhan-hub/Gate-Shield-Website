import type { ProductPageConfig } from '@/types/productPage';
import { getRelatedModules } from './sharedModules';

export const meetingRoomData: ProductPageConfig = {
  slug: 'meeting-room-management',
  breadcrumbLabel: 'Meeting Room Management',
  seo: {
    title: 'Meeting Room Management & Catering Booking Software | GateShield',
    description:
      'Book meeting rooms in seconds, coordinate catering & refreshments, prevent double-bookings, and connect guest check-ins directly to scheduled rooms with GateShield.',
    ogImage: '/images/Meeting Room Management.webp',
    ogAlt: 'GateShield Meeting Room Management and Scheduling Dashboard',
    featureList:
      'Real-Time Room Availability, Catering & Refreshment Requests, Auto-Release Unused Rooms, Role-Based Boardroom Permissions, Connected Visitor Invitations, Utilization Reports',
  },
  hero: {
    eyebrow: 'Meeting Room Management',
    headingPrefix: 'Book the right room in seconds. ',
    headingAccent: 'Zero double-bookings.',
    subheading:
      'End conference room chaos, WhatsApp booking threads, and missed refreshment orders. GateShield gives teams instant room visibility, catering requests, visitor sync, and clear space utilization tracking.',
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    metricsLine: [
      { strong: 'Zero', text: 'double-booked boardrooms' },
      { strong: '1-Click', text: 'room + catering coordination' },
      { strong: 'Synced', text: 'with visitor & VIP check-ins' },
    ],
    sectors: [
      'Corporate Headquarters',
      'IT & Software Houses',
      'Coworking Spaces',
      'Consulting Firms',
      'Hospitals & Admin Blocks',
      'Training Centers',
    ],
    heroImage: '/images/Meeting Room Management.webp',
    heroImageAlt: 'GateShield Meeting Room Management dashboard showing bookings and guest schedules',
    heroUrl: 'company.gateshield.pro/meeting-rooms',
    chipTop: {
      title: 'Room & Catering Confirmed',
      sub: 'Boardroom A · Tea & refreshments ready',
    },
    chipBottom: {
      title: 'Guest Linked to Meeting',
      sub: 'Reception notified on visitor arrival',
    },
  },
  explainer: {
    eyebrow: 'The Basics',
    title: 'What is a meeting room management system?',
    theme: 'light',
    paragraphs: [
      'A meeting room management system gives employees and office administrators a single live schedule for every conference room, huddle room, and executive boardroom—showing real-time availability, capacity, equipment, and hospitality needs.',
      'With GateShield, meeting bookings connect directly to your visitor reception workflow: when external clients or interview candidates arrive for a booked meeting, reception sees the host, department, and room immediately.',
    ],
  },
  howItWorks: {
    eyebrow: 'Four Simple Steps',
    title: 'From hunting for an empty room to running on live schedules',
    subtitle:
      'Eliminate hallway interruptions and conflicting calendar spreadsheets in four straightforward steps.',
    steps: [
      {
        number: '1',
        phase: '01 / Find & Book',
        title: 'Check live room availability',
        description:
          'Browse available rooms by capacity, floor, and time slot from any desktop or mobile browser and lock your slot in seconds.',
      },
      {
        number: '2',
        phase: '02 / Add Hospitality',
        title: 'Request catering & setup',
        description:
          'Attach tea, coffee, lunch, or AV setup notes to the booking so office admin and pantry staff prepare ahead of time.',
      },
      {
        number: '3',
        phase: '03 / Welcome Guests',
        title: 'Connect external visitors',
        description:
          'Link expected external guests or VIPs to the booking so the gate desk checks them in smoothly and alerts the host.',
      },
      {
        number: '4',
        phase: '04 / Optimize Space',
        title: 'Auto-free no-shows & review',
        description:
          'Release unused bookings automatically so ghost meetings never block teammates, and review room utilization reports.',
      },
    ],
    ctaRow: true,
  },
  problems: {
    eyebrow: 'Why Meetings Stall',
    title: "Your rooms aren't the problem. Coordinating them is.",
    subtitle:
      'Without a central booking system, teams lose hours every week to double-bookings, ghost meetings, and last-minute admin scrambles.',
    columns: 6,
    cards: [
      {
        icon: 'alert',
        title: 'Double-booked conference rooms',
        description:
          'Two teams show up at the boardroom at the same time—forcing client meetings into noisy hallways.',
      },
      {
        icon: 'clock',
        title: 'Ghost meetings blocking space',
        description:
          'Cancelled meetings stay booked all afternoon while other teams search desperately for a quiet room.',
      },
      {
        icon: 'mail',
        title: 'Forgotten catering & setup',
        description:
          'Pantry and admin staff get notified five minutes before a client arrives because requests were buried in chat.',
      },
      {
        icon: 'users',
        title: 'Disconnected client arrivals',
        description:
          'Reception has no idea which room a visiting client is scheduled for, slowing down the lobby welcome.',
      },
      {
        icon: 'lock',
        title: 'No control over executive rooms',
        description:
          'Anyone books the CEO boardroom for a 2-person call because room approval rules do not exist.',
      },
      {
        icon: 'chart',
        title: 'Zero room utilization data',
        description:
          'Leadership has no visibility into peak booking hours or which room sizes are actually needed.',
      },
    ],
  },
  solutionSplit: {
    eyebrow: 'One Room Booking System',
    title: 'One room booking system. Zero conflicts.',
    subtitle:
      'Give employees self-service booking while keeping reception, pantry, and facilities perfectly synchronized.',
    bullets: [
      'Real-time visibility across every boardroom, training hall, and huddle space from one clean interface.',
      'Integrated catering and hospitality requests notify office admin automatically before the meeting begins.',
      'Automatic cancellation of unused bookings frees up valuable rooms for teams who actually need them.',
      'Directly tied to GateShield Visitor & VIP Check-In so visiting guests are escorted straight to the right room.',
    ],
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    image: '/images/Meeting Room Management.webp',
    imageAlt: 'GateShield Meeting Room Management live booking table',
    screenUrl: 'company.gateshield.pro/meeting-rooms',
    previewStats: [
      { value: 'Zero', label: 'Overlapping room conflicts' },
      { value: 'Auto', label: 'No-show slot release' },
      { value: 'Synced', label: 'Reception & catering alerts' },
    ],
  },
  featureTabs: {
    eyebrow: 'Everything You Need',
    title: 'Everything you need to book rooms and manage workplace space',
    subtitle:
      'Built for fast everyday team scheduling and polished executive client meetings.',
    tabs: [
      {
        id: 'availability',
        tabLabel: 'Live Room Availability',
        icon: 'calendar',
        heading: 'Real-time room availability from any device.',
        description:
          'See which rooms are open right now or later this week across every floor—filtering by seating capacity and time slot without chasing admin.',
        bullets: [
          'Instant conflict prevention stops double-bookings automatically',
          'Filter rooms by capacity, floor, and equipment needs',
          'Accessible from desktop browsers, laptops, and mobile devices',
        ],
        image: '/images/Meeting Room Management.webp',
        imageAlt: 'GateShield Live Meeting Room Schedule',
        screenUrl: 'company.gateshield.pro/meeting-rooms',
      },
      {
        id: 'catering',
        tabLabel: 'Catering & Hospitality',
        icon: 'bell',
        heading: 'Book rooms and refreshments together in one request.',
        description:
          'Add tea, coffee, water, or lunch catering requests right when reserving the room so office services prepare on time without follow-up calls.',
        bullets: [
          'Structured catering notes linked to meeting time and room',
          'Automatic alerts to admin or pantry coordinators',
          'Eliminates awkward last-minute refreshment delays during client visits',
        ],
        image: '/images/modules/departments.webp',
        imageAlt: 'GateShield Department and Admin Notification Setup',
        screenUrl: 'company.gateshield.pro/departments',
      },
      {
        id: 'autorelease',
        tabLabel: 'Auto-Cancel Unused Rooms',
        icon: 'clock',
        heading: 'Rooms free themselves when no one shows up.',
        description:
          'Stop ghost meetings from locking down your best conference spaces. Unclaimed bookings release automatically so teammates can claim the room immediately.',
        bullets: [
          'Configurable check-in grace period per room',
          'Reclaims wasted conference room hours every week',
          'Keeps live schedules accurate throughout the workday',
        ],
        image: '/images/vms/dashboard-light.webp',
        imageAlt: 'GateShield Real-Time Facility Dashboard',
        screenUrl: 'company.gateshield.pro/dashboard',
      },
      {
        id: 'roles',
        tabLabel: 'Role-Based Room Policies',
        icon: 'lock',
        heading: 'Restrict boardrooms and executive suites by role.',
        description:
          'Set clear booking rules per room or department—requiring admin approval for executive boardrooms while keeping huddle rooms instant-book.',
        bullets: [
          'Role-based booking permissions for staff, HODs, and executives',
          'Approval workflows for high-priority boardrooms and halls',
          'Full audit log of bookings, edits, and cancellations',
        ],
        image: '/images/vms/access-management.webp',
        imageAlt: 'GateShield Role and Access Management',
        screenUrl: 'company.gateshield.pro/access',
      },
      {
        id: 'visitors',
        tabLabel: 'Visitor & VIP Sync',
        icon: 'users',
        heading: 'Connect external guests directly to scheduled rooms.',
        description:
          'Pre-register external clients or interview candidates alongside your room reservation so reception greets them smoothly and notifies the host on arrival.',
        bullets: [
          'Unified view for reception: guest name, host, department & room',
          'Seamless pairing with QR passes and VIP vehicle fast-track',
          'Impressive, organized arrival experience for clients and partners',
        ],
        image: '/images/vms/visitors-registry.webp',
        imageAlt: 'GateShield Connected Visitor Registry',
        screenUrl: 'company.gateshield.pro/visitors',
      },
      {
        id: 'reports',
        tabLabel: 'Utilization Reports',
        icon: 'chart',
        heading: 'See how rooms are actually used, not just booked.',
        description:
          'Review occupancy trends, peak meeting hours, and department usage so facilities teams make smart workplace space decisions.',
        bullets: [
          'Track booking frequency and peak demand windows',
          'Exportable CSV and printable summaries for operations reviews',
          'Identify underused rooms vs. overbooked conference spaces',
        ],
        image: '/images/vms/reports-analytics.webp',
        imageAlt: 'GateShield Reports and Analytics Screen',
        screenUrl: 'company.gateshield.pro/reports',
      },
    ],
  },
  capabilitiesGrid: {
    eyebrow: 'Smart Governance',
    title: 'Control how every room gets booked',
    subtitle:
      'Flexible policies keep everyday collaboration effortless while protecting executive and client-facing spaces.',
    columns: 4,
    surface: 'white',
    cards: [
      {
        icon: 'shield',
        title: 'Approval Workflows',
        description:
          'Require manager or admin approval for executive boardrooms and large training halls.',
      },
      {
        icon: 'clock',
        title: 'Duration & Lead-Time Caps',
        description:
          'Prevent all-day room hoarding with clean booking duration limits and advance scheduling windows.',
      },
      {
        icon: 'bell',
        title: 'Instant Host & Admin Alerts',
        description:
          'Keep organizers, reception, and catering staff notified whenever a booking is confirmed or rescheduled.',
      },
      {
        icon: 'building',
        title: 'Multi-Floor & Multi-Site',
        description:
          'Organize rooms across floors, wings, and branch offices inside one central GateShield workspace.',
      },
    ],
  },
  industries: {
    eyebrow: 'Built For Modern Teams',
    title: 'Built for the way modern workplaces meet',
    subtitle:
      'Whether hosting client pitches, panel interviews, or cross-department reviews, GateShield keeps every room running smoothly.',
    cards: [
      {
        icon: 'building',
        title: 'Corporate Offices',
        description:
          'Coordinate executive boardrooms, client presentations, catering, and front-desk guest welcomes.',
      },
      {
        icon: 'briefcase',
        title: 'IT & Hybrid Teams',
        description:
          'Let hybrid employees book huddle rooms and sprint spaces cleanly without double-booking conflicts.',
      },
      {
        icon: 'users',
        title: 'HR & Recruitment Panels',
        description:
          'Sync interview room reservations with GateShield’s Interview Candidates register and reception alerts.',
      },
      {
        icon: 'globe',
        title: 'Multi-Site Enterprises',
        description:
          'Standardize room scheduling, hospitality, and space utilization reporting across all branch offices.',
      },
    ],
  },
  connectedPlatform: {
    eyebrow: 'Connected Workplace',
    title: 'Room booking, connected to everything else',
    subtitle: 'Part of GateShield’s all-in-one workplace platform.',
    description:
      'Instead of paying for a standalone room scheduler disconnected from your lobby, GateShield links Meeting Room Management natively with Visitor Check-In, VIP Guests, Employee Portal, and Mailroom operations.',
    modules: getRelatedModules('meeting-room-management'),
  },
  faqs: {
    eyebrow: 'Meeting Room FAQs',
    title: 'Frequently Asked Questions About Meeting Room Management',
    subtitle:
      'Straight answers on room booking, catering requests, visitor integration, and plan availability.',
    categories: [
      {
        id: 'booking',
        label: 'Booking & Catering',
        icon: 'info',
        items: [
          {
            question: 'How does GateShield prevent double-booked meeting rooms?',
            answer:
              'Every reservation updates real-time availability immediately across the platform, blocking overlapping slots for the same room automatically.',
          },
          {
            question: 'Can employees request catering or tea/coffee when booking a room?',
            answer:
              'Yes. Catering and refreshment requests can be included directly with a room booking so office admin and pantry staff are alerted ahead of the meeting.',
          },
          {
            question: 'What happens when a team does not use a booked room?',
            answer:
              'Unused bookings can be released automatically so ghost meetings do not lock out conference rooms from other teams.',
          },
        ],
      },
      {
        id: 'setup',
        label: 'Access & Integration',
        icon: 'shield',
        items: [
          {
            question: 'Can we restrict executive boardrooms to specific roles?',
            answer:
              'Yes. Role-based booking rules and approval workflows allow admins to protect executive rooms while keeping standard meeting rooms self-service.',
          },
          {
            question: 'Does meeting room booking connect with visitor check-ins?',
            answer:
              'Yes. External guests invited to a meeting are coordinated with GateShield’s visitor workflow so reception immediately knows the host and destination.',
          },
          {
            question: 'Which GateShield plan includes Meeting Room Management?',
            answer:
              'Meeting Room Management is included in GateShield Premium and Enterprise plans. Start a 14-day free trial or book a live demo to test it with your rooms.',
          },
        ],
      },
    ],
  },
  finalCta: {
    title: 'Ready to end conference room chaos?',
    subtitle:
      'See how GateShield streamlines room scheduling, catering, and client welcomes in one platform.',
    primaryLabel: 'Start 14-Day Free Trial',
    secondaryLabel: 'Book a Live Demo',
    ctaPosition: 'after-faq',
  },
};

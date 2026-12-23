import type { ProductPageConfig } from '@/types/productPage';
import { getRelatedModules } from './sharedModules';

export const warehouseGateData: ProductPageConfig = {
  slug: 'warehouse-gate-management',
  breadcrumbLabel: 'Warehouse Gate Management',
  seo: {
    title: 'Warehouse Gate Management — Vehicles, Cargo & Delivery Logs | GateShield',
    description:
      'Digitize warehouse and factory cargo gates with GateShield. Track delivery vehicles, scan driver CNICs, capture incoming & outgoing gate pass documents, and export live logs.',
    ogImage: '/images/Warehouse Management.webp',
    ogAlt: 'GateShield Cargo and Logistics Warehouse Gate Management Dashboard',
    featureList:
      'Vehicle Number & Driver CNIC Logging, Incoming & Outgoing Document Photo Capture, Cargo & Material Delivery Registry, Multi-Gate Entry & Exit Checkpoints, Overstay Vehicle Alerts, Filterable CSV & Print Reports',
  },
  hero: {
    eyebrow: 'Warehouse Gate Management',
    headingPrefix: 'Control every cargo vehicle, driver & ',
    headingAccent: 'delivery document at your gate.',
    subheading:
      'Stop tracking trucks, dispatchers, and material gate passes in messy handwritten registers. GateShield logs vehicle plates, scans driver CNICs, photographs incoming and outgoing delivery documents, and gives operations real-time gate visibility.',
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    metricsLine: [
      { strong: '100%', text: 'vehicle & driver traceability' },
      { strong: 'In + Out', text: 'delivery document photo archive' },
      { strong: 'Multi-Gate', text: 'Cargo & Main Gate separation' },
    ],
    sectors: [
      'Distribution Warehouses',
      'Manufacturing Plants',
      'Cold Storage Facilities',
      'Logistics & 3PL Yards',
      'FMCG Depots',
      'Industrial Zones',
    ],
    heroImage: '/images/Warehouse Management.webp',
    heroImageAlt: 'GateShield Cargo and Logistics registry showing delivery vehicles, driver CNICs, and gate timestamps',
    heroUrl: 'company.gateshield.pro/deliveries',
    chipTop: {
      title: 'Vehicle & Driver Verified',
      sub: 'Plate # + CNIC + Live Photo logged',
    },
    chipBottom: {
      title: 'In / Out Docs Archived',
      sub: 'Delivery challan photographed at gate',
    },
  },
  statsBar: {
    placement: 'after-hero',
    items: [
      {
        value: '30s',
        label: 'To log driver CNIC, vehicle plate & incoming challan',
      },
      {
        value: '2x',
        label: 'Faster truck turnaround at peak dispatch hours',
      },
      {
        value: '100%',
        label: 'Photographic proof of incoming & outgoing documents',
      },
      {
        value: '24/7',
        label: 'Live yard & gate occupancy visibility across sites',
      },
    ],
  },
  explainer: {
    eyebrow: 'The Essentials',
    title: 'What is Warehouse Gate Management Software?',
    theme: 'dark',
    paragraphs: [
      'Warehouse gate management software digitizes every vehicle, courier van, supplier truck, and cargo dispatcher passing through your loading bays and main gates. Instead of illegible handwritten gate books, guards capture structured driver IDs, vehicle registration numbers, host departments, and delivery paperwork in one live registry.',
      'GateShield separates Cargo & Logistics deliveries from regular office visitors—capturing both Incoming Delivery Document photos at check-in and Outgoing Delivery Document photos at checkout so procurement, warehouse managers, and auditors always have indisputable proof.',
    ],
    image: '/images/modules/cargo-deliveries.webp',
    imageAlt: 'GateShield Cargo and Logistics live delivery tracking table with Vehicle Numbers and CSV export',
    screenUrl: 'company.gateshield.pro/deliveries',
  },
  problems: {
    eyebrow: 'What Unmanaged Gates Actually Cost',
    title: 'The hidden losses sitting at your manual cargo gate',
    subtitle:
      'Paper truck registers slow down loading docks and create serious shrinkage and compliance blind spots.',
    columns: 6,
    cards: [
      {
        icon: 'truck',
        title: 'Truck queues at peak dispatch',
        description:
          'Writing driver names, CNIC numbers, vehicle plates, and company names by hand backs up trucks along your facility entrance.',
      },
      {
        icon: 'camera',
        title: 'Missing challan & gate-pass proof',
        description:
          'Paper delivery slips get lost or torn—leaving zero photographic evidence of what entered or left the warehouse.',
      },
      {
        icon: 'alert',
        title: 'Unverified drivers & helpers',
        description:
          'Handwritten CNIC digits are unreadable or unchecked, making it impossible to verify repeat drivers or flag restricted personnel.',
      },
      {
        icon: 'clock',
        title: 'Untracked yard turnaround times',
        description:
          'Without accurate entry and exit timestamps, operations cannot see how long trucks stay inside loading zones.',
      },
      {
        icon: 'layers',
        title: 'Mixed visitor & cargo logs',
        description:
          'Logging freight trucks in the same book as office guests makes supplier reconciliation and ISO audits painfully slow.',
      },
      {
        icon: 'chart',
        title: 'Hours wasted building gate reports',
        description:
          'Warehouse supervisors manually type paper register rows into Excel every week just to review supplier volumes.',
      },
    ],
    bottomNote:
      'One missing delivery challan or unlogged outgoing vehicle can cost far more than an entire year of digital gate control.',
  },
  featureTabs: {
    eyebrow: 'Core Warehouse Gate Features',
    title: 'Purpose-built controls for cargo, vehicles & material movement',
    subtitle:
      'Every feature reflects real industrial gate workflows inside GateShield.',
    tabs: [
      {
        id: 'cargo-log',
        tabLabel: 'Cargo & Vehicle Registry',
        icon: 'truck',
        heading: 'Dedicated registry for trucks, vans & material dispatchers.',
        description:
          'Keep cargo and delivery traffic cleanly separated from office guests with vehicle plate numbers, courier/supplier tags, driver CNICs, and live gate status.',
        bullets: [
          'Search instantly by Vehicle #, Driver Name, CNIC, Phone, or Host',
          'Filter by Cargo Gate vs. Main Gate, Status, and Date',
          'One-click CSV export for logistics & warehouse reconciliation',
        ],
        image: '/images/Warehouse Management.webp',
        imageAlt: 'GateShield Cargo and Logistics vehicle registry',
        screenUrl: 'company.gateshield.pro/deliveries',
      },
      {
        id: 'doc-photos',
        tabLabel: 'Incoming & Outgoing Docs',
        icon: 'camera',
        heading: 'Photograph delivery challans on both entry and exit.',
        description:
          'Attach high-resolution photos of Incoming Delivery Documents at check-in and Outgoing Delivery Documents at checkout directly inside each visit record.',
        bullets: [
          'Timestamped visual proof of material gate passes and bilty slips',
          'Stored alongside driver CNIC scan and live photo',
          'Instant lookup during inventory or supplier disputes',
        ],
        image: '/images/modules/cargo-deliveries.webp',
        imageAlt: 'GateShield Delivery Entry with Vehicle Number and History',
        screenUrl: 'company.gateshield.pro/deliveries#documents',
      },
      {
        id: 'multi-gate',
        tabLabel: 'Dedicated Gate Checkpoints',
        icon: 'building',
        heading: 'Configure separate Entry, Exit, or Both cargo checkpoints.',
        description:
          'Add multiple facility gates in System Settings, assign dedicated operators to your Cargo & Logistics Gate, and set custom overstay thresholds.',
        bullets: [
          'Separate Cargo Gate and Main Reception Gate views',
          'Configurable overstay threshold (e.g., 8h or 12h) for delayed trucks',
          'Gate-restricted operator permissions with QR login cards',
        ],
        image: '/images/vms/system-gates.webp',
        imageAlt: 'GateShield System Settings Active Checkpoints and Gates',
        screenUrl: 'company.gateshield.pro/settings',
      },
      {
        id: 'reports',
        tabLabel: 'Dispatch & Turnaround Reports',
        icon: 'chart',
        heading: 'Audit-ready gate summaries without manual spreadsheets.',
        description:
          'Filter every cargo movement by From/To Date, Gate, Category (Delivery/Vendor), Status, and Department—then print or export CSV in one click.',
        bullets: [
          'Exact Visit #, Entry timestamp, and Exit timestamp per trip',
          'Track Vehicles Currently Inside vs. Checked Out in real time',
          'Ready for supply-chain, buyer, and ISO compliance audits',
        ],
        image: '/images/vms/reports-analytics.webp',
        imageAlt: 'GateShield Reports and Analytics for Cargo Deliveries',
        screenUrl: 'company.gateshield.pro/reports',
      },
      {
        id: 'audit',
        tabLabel: 'Security & Blacklist Controls',
        icon: 'shield',
        heading: 'Immutable audit trail and driver watchlist protection.',
        description:
          'Every check-in, check-out, and operator action is logged immutably—with one-click driver blacklisting and optional approved-IP portal restrictions.',
        bullets: [
          'Flag unauthorized drivers or vehicles automatically at scan',
          'Full timestamped Security Audit Logs by operator identity',
          'English & Urdu gate UI so security staff make zero mistakes',
        ],
        image: '/images/vms/security-audit-logs.webp',
        imageAlt: 'GateShield Immutable Security Audit Logs',
        screenUrl: 'company.gateshield.pro/audit-logs',
      },
    ],
  },
  howItWorks: {
    eyebrow: '4-Step Cargo Gate Flow',
    title: 'How GateShield Warehouse Gate Management Works',
    subtitle:
      'Keep trucks moving swiftly while capturing 100% accurate identity and document records.',
    steps: [
      {
        number: '1',
        phase: '01 / Arrival',
        title: 'Scan driver CNIC & vehicle #',
        description:
          'Gate operator scans the driver’s CNIC or driving licence, captures a photo, and logs the vehicle registration plate.',
      },
      {
        number: '2',
        phase: '02 / Document Proof',
        title: 'Photograph incoming challan',
        description:
          'Snap a quick photo of the incoming delivery challan or material slip and tag the receiving department (Warehouse, Procurement, Dispatch).',
      },
      {
        number: '3',
        phase: '03 / Live Yard View',
        title: 'Track inside-facility status',
        description:
          'Warehouse supervisors see every delivery vehicle currently on-site with automatic alerts if a truck exceeds the overstay threshold.',
      },
      {
        number: '4',
        phase: '04 / Exit Verification',
        title: 'Log outgoing docs & checkout',
        description:
          'Capture the outgoing gate pass photo on departure and record exact exit time—locking a complete audit record.',
      },
    ],
    ctaRow: true,
  },
  comparisonTable: {
    eyebrow: 'Side-By-Side Comparison',
    title: 'Manual Paper Gate Books vs. GateShield Warehouse Gate Management',
    subtitle:
      'See how digital cargo gate control eliminates blind spots across busy loading yards.',
    manualHeader: 'Paper Gate Registers',
    gateshieldHeader: 'GateShield Digital Gate System',
    rows: [
      {
        criterion: 'Driver & Vehicle Check-In',
        manual: '3–5 minutes handwriting CNIC, name, and vehicle plate',
        gateshield: 'Under 30 seconds with CNIC scan, photo & vehicle plate',
      },
      {
        criterion: 'Delivery Challan / Gate Pass',
        manual: 'Loose paper slips easily misplaced or damaged',
        gateshield: 'Timestamped Incoming & Outgoing document photos archived',
      },
      {
        criterion: 'Live Vehicles Inside Yard',
        manual: 'Unknown without physically walking the dock',
        gateshield: 'Real-time Inside Facility counter & overstay alerts',
      },
      {
        criterion: 'Operator Language Barrier',
        manual: 'Inconsistent handwriting and spelling mistakes',
        gateshield: 'One-click English & Urdu interface for every gate guard',
      },
      {
        criterion: 'Supplier & Compliance Audits',
        manual: 'Hours flipping through dusty gate registers',
        gateshield: 'Instant search by plate/CNIC + one-click CSV & Print export',
      },
    ],
  },
  industries: {
    eyebrow: 'Built For Industrial Operations',
    title: 'Who runs their gates on GateShield Warehouse Management',
    subtitle:
      'Engineered for high-throughput docks, factories, and multi-gate industrial estates.',
    cards: [
      {
        icon: 'truck',
        title: 'Warehouses & 3PL Hubs',
        description:
          'Track inbound and outbound freight trucks, courier vans, and dispatch times with zero gate bottlenecks.',
      },
      {
        icon: 'factory',
        title: 'Manufacturing Plants',
        description:
          'Separate raw-material deliveries and finished-goods dispatch from staff, visitors, and maintenance contractors.',
      },
      {
        icon: 'building',
        title: 'FMCG & Distribution Depots',
        description:
          'Verify every fleet driver, record vehicle plates, and archive signed outgoing challans at exit.',
      },
      {
        icon: 'shield',
        title: 'Industrial Zones & Estates',
        description:
          'Coordinate multiple entry/exit checkpoints centrally with operator QR logins and approved-IP security.',
      },
    ],
  },
  connectedPlatform: {
    eyebrow: 'Unified Gate Platform',
    title: 'Warehouse Gate Management connected to every workplace register',
    subtitle: 'Manage cargo, contractors, visitors, and parcels from one system.',
    description:
      'Your Cargo & Logistics Gate runs on the exact same GateShield platform as Main Reception—giving management a single live view of every person and vehicle across the entire facility.',
    modules: getRelatedModules('warehouse-gate-management'),
  },
  faqs: {
    eyebrow: 'Warehouse Gate FAQs',
    title: 'Frequently Asked Questions About Warehouse Gate Management',
    subtitle:
      'Practical answers for logistics heads, warehouse managers, and chief security officers.',
    categories: [
      {
        id: 'cargo',
        label: 'Vehicles & Documents',
        icon: 'info',
        items: [
          {
            question: 'Can GateShield record both vehicle numbers and driver CNICs?',
            answer:
              'Yes. Every cargo entry logs the driver’s scanned CNIC or driving licence, live photo, phone number, company/courier, vehicle plate number, host department, and exact entry/exit timestamps.',
          },
          {
            question: 'Can guards photograph incoming and outgoing delivery documents?',
            answer:
              'Yes. GateShield captures both Incoming Delivery Document photos at check-in and Outgoing Delivery Document photos at checkout, stored permanently on the visit profile.',
          },
          {
            question: 'Does it work if our cargo gate is separate from the main office gate?',
            answer:
              'Yes. You can configure multiple named gates (such as "Cargo & Logistics Gate" and "Main Gate") and assign specific operators to each checkpoint.',
          },
        ],
      },
      {
        id: 'ops',
        label: 'Guards & Reporting',
        icon: 'shield',
        items: [
          {
            question: 'Can security guards operate the cargo gate screen in Urdu?',
            answer:
              'Yes. GateShield offers a one-click English/Urdu toggle right in the header so gate guards record cargo entries accurately without language barriers.',
          },
          {
            question: 'Can we export weekly or monthly cargo movement reports?',
            answer:
              'Yes. Under Reports & Export, filter by date range, gate, or Delivery category and export clean CSV spreadsheets or printable reports in one click.',
          },
        ],
      },
    ],
  },
  finalCta: {
    title: 'Take full control of every vehicle and shipment at your gate',
    subtitle:
      'See GateShield Warehouse Gate Management live with your real cargo workflow—in English or Urdu.',
    primaryLabel: 'Start 14-Day Free Trial',
    secondaryLabel: 'Book a Live Demo',
    ctaPosition: 'after-faq',
  },
};

import type { ProductPageConfig } from '@/types/productPage';
import { getRelatedModules } from './sharedModules';

export const employeeManagementData: ProductPageConfig = {
  slug: 'employee-management-system',
  breadcrumbLabel: 'Employee Management System',
  seo: {
    title: 'Employee Management System — Portal, Guest Invites & Approvals | GateShield',
    description:
      'Manage employee portal onboarding, department HODs, visitor pre-approvals, guest invitations, and role-based access in one unified GateShield Employee Management System.',
    ogImage: '/images/Employee Management.webp',
    ogAlt: 'GateShield Employee Management and Request Approval Dashboard',
    featureList:
      'Employee Portal Self-Registration & Admin Approval, Department & HOD Directory, Guest Invitations & Pre-Approvals, WhatsApp Host Routing, Password Recovery Workflows, Role-Based Access Control',
  },
  hero: {
    eyebrow: 'Employee Management System',
    headingPrefix: 'Empower every employee with ',
    headingAccent: 'invites, approvals & portal control.',
    subheading:
      'Keep your employee directory, department HODs, portal registration requests, and host visitor approvals organized in one secure hub—eliminating reception phone tag and messy spreadsheets.',
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Book a Live Demo',
    metricsLine: [
      { strong: '1-Click', text: 'employee & host approvals' },
      { strong: 'HOD Routing', text: 'department WhatsApp alerts' },
      { strong: 'Role-Based', text: 'Admin · HR · Employee access' },
    ],
    sectors: [
      'Corporate Offices',
      'Manufacturing & Plants',
      'Healthcare Teams',
      'IT & Telecom',
      'Warehouses',
      'Educational Institutes',
    ],
    heroImage: '/images/Employee Management.webp',
    heroImageAlt: 'GateShield Employee Management showing Employee Requests and active employee directory',
    heroUrl: 'company.gateshield.pro/employees',
    chipTop: {
      title: 'Employee Portal Active',
      sub: 'Registration & password approvals in 1 click',
    },
    chipBottom: {
      title: 'Instant Host Routing',
      sub: 'Guests matched to verified staff & HODs',
    },
  },
  problems: {
    eyebrow: 'The Manual Coordination Gap',
    title: 'Still coordinating employee hosts and approvals over phone calls?',
    subtitle:
      'Disconnected staff spreadsheets slow down reception, confuse security guards, and create unauthorized portal risks.',
    columns: 3,
    cards: [
      {
        icon: 'alert',
        title: 'Outdated employee & host lists',
        description:
          'When new hires join or staff leave, reception still keeps old paper lists—leading to failed host lookups and delayed guest check-ins.',
      },
      {
        icon: 'clock',
        title: 'Slow phone-based visitor approvals',
        description:
          'Guards call department extensions repeatedly to verify whether a visitor is expected, creating queues at the main gate.',
      },
      {
        icon: 'lock',
        title: 'Unstructured account & password requests',
        description:
          'IT and HR waste hours handling manual employee onboarding and password resets over email instead of a clean approval queue.',
      },
    ],
    bottomNote:
      'A connected Employee Management System keeps HR, IT, reception, and security synced on every active team member.',
  },
  solutionSplit: {
    eyebrow: 'One Unified Portal',
    title: 'One platform for employee onboarding, departments, invites & approvals',
    subtitle:
      'Manage every employee account, department Head (HOD), WhatsApp notification contact, and guest invitation workflow from a single GateShield admin panel.',
    bullets: [
      'Review and approve Employee Portal registration and password recovery requests directly from the Employee Request Management queue.',
      'Directly add approved employees with department, position, phone number, and verified work email.',
      'Organize departments with dedicated Heads of Department (HODs) and WhatsApp contact numbers for instant visitor routing.',
      'Empower approved employees to pre-invite guests and approve arriving visitors without delaying reception.',
    ],
    primaryCta: 'Start 14-Day Free Trial',
    secondaryCta: 'Request Live Demo',
    image: '/images/modules/departments.webp',
    imageAlt: 'GateShield Department Management with HOD and WhatsApp notification routing',
    screenUrl: 'company.gateshield.pro/departments',
    previewStats: [
      { value: '2-Tab', label: 'Employee Requests & Directory' },
      { value: 'HOD Sync', label: 'Department WhatsApp alerts' },
      { value: 'Audited', label: 'Every approval logged' },
    ],
  },
  howItWorks: {
    eyebrow: 'Simple Onboarding Flow',
    title: 'How GateShield Employee Management Works',
    subtitle:
      'Bring your entire organization online cleanly with structured admin control.',
    steps: [
      {
        number: '1',
        phase: '01 / Departments',
        title: 'Set up departments & HODs',
        description:
          'Create departments (Operations, HR, Accounts, IT, Production), assign Heads of Department, and configure WhatsApp notification numbers.',
      },
      {
        number: '2',
        phase: '02 / Onboard Staff',
        title: 'Add or approve employees',
        description:
          'Add employees directly or let staff submit self-registration requests that admins approve in one click.',
      },
      {
        number: '3',
        phase: '03 / Invite & Approve',
        title: 'Pre-invite guests & approve entries',
        description:
          'Employees log into the Employee Portal to invite expected visitors, track incoming parcels, and confirm guest arrivals.',
      },
      {
        number: '4',
        phase: '04 / Govern Access',
        title: 'Monitor activity & audit logs',
        description:
          'Manage password resets, deactivate departed staff immediately, and review complete portal activity under Security Audit Logs.',
      },
    ],
    ctaRow: true,
  },
  capabilitiesGrid: {
    eyebrow: 'What You Get',
    title: 'Everything HR, IT, and Reception need to stay in sync',
    subtitle:
      'Purpose-built tools for employee portal governance, host verification, and fast workplace coordination.',
    columns: 4,
    surface: 'white',
    cards: [
      {
        icon: 'clipboard',
        tag: '01 / Onboarding Queue',
        title: 'Employee registration requests',
        description:
          'Review pending employee self-registration requests with department, role, phone, and email before granting access.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'key',
        tag: '02 / Self-Service Recovery',
        title: 'Password reset approvals',
        description:
          'Handle employee password recovery requests securely inside the same admin queue without IT ticket clutter.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'building',
        tag: '03 / Org Structure',
        title: 'Department & HOD directory',
        description:
          'Assign Heads of Department and department-level WhatsApp numbers so gate alerts always reach the right leader.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'users',
        tag: '04 / Direct Host Lookup',
        title: 'Verified host directory',
        description:
          'Gate operators instantly select the right host and department during visitor check-in with zero spelling mistakes.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'calendar',
        tag: '05 / Employee Portal',
        title: 'Guest & VIP invitations',
        description:
          'Employees pre-register expected clients, guests, and interview candidates ahead of arrival.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'bell',
        tag: '06 / Instant Alerts',
        title: 'Real-time visitor approvals',
        description:
          'Hosts receive immediate arrival alerts and confirm visits quickly so guests never wait unnecessarily in the lobby.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'lock',
        tag: '07 / Network Control',
        title: 'Approved-network portal access',
        description:
          'Restrict employee and operator portal sign-ins to approved office IP addresses or allow secure remote access.',
        actionLabel: 'Request demo',
      },
      {
        icon: 'chart',
        tag: '08 / Audit Visibility',
        title: 'Department visit analytics',
        description:
          'Track total visits per department and export clean CSV summaries for HR and operational planning.',
        actionLabel: 'Request demo',
      },
    ],
  },
  reportsOrCompliance: {
    eyebrow: 'HR & Admin Governance',
    title: 'Clear operational visibility for HR, IT, and Admin leaders',
    subtitle:
      'Every employee account, host visit, and portal action stays structured and audit-ready.',
    columns: 4,
    surface: 'dark',
    cards: [
      {
        icon: 'shield',
        title: 'Instant Offboarding',
        description:
          'Deactivate former employee accounts in one click so departed staff immediately lose portal and host-invite access.',
      },
      {
        icon: 'file',
        title: 'Immutable Audit Trail',
        description:
          'Every login, account approval, role edit, and visit action is recorded in GateShield Security Audit Logs.',
      },
      {
        icon: 'lock',
        title: 'Network IP Rules',
        description:
          'Choose whether employees and operators can sign in from any network or exclusively from approved company IPs.',
      },
      {
        icon: 'chart',
        title: 'Department Reports',
        description:
          'Filter visitor and interview volume by department and export clean CSV reports for monthly reviews.',
      },
    ],
  },
  industries: {
    eyebrow: 'Built For Every Workforce',
    title: 'Built for how each organization actually runs',
    subtitle:
      'From 10-person offices to multi-department industrial plants, GateShield adapts to your team structure.',
    cards: [
      {
        icon: 'building',
        title: 'Corporate Offices',
        description:
          'Empower teams across Finance, Sales, HR, and Leadership to pre-invite clients and receive instant arrival alerts.',
      },
      {
        icon: 'factory',
        title: 'Manufacturing & Warehouses',
        description:
          'Connect production supervisors and plant managers to main-gate vendor, contractor, and delivery arrivals.',
      },
      {
        icon: 'hospital',
        title: 'Healthcare Facilities',
        description:
          'Keep administrative departments, doctors’ offices, and vendor approvals organized with verified staff lists.',
      },
      {
        icon: 'briefcase',
        title: 'IT & Telecom Teams',
        description:
          'Streamline interview candidate invitations, hybrid employee access, and strict IP-approved portal login policies.',
      },
    ],
  },
  statsBar: {
    placement: 'after-problems',
    items: [
      {
        value: 'Zero',
        label: 'Reception intercom chases to locate hosts',
      },
      {
        value: '1-Click',
        label: 'Employee onboarding & password reset approvals',
      },
      {
        value: '100%',
        label: 'Role-separated Admin, Operator & Employee access',
      },
    ],
  },
  connectedPlatform: {
    eyebrow: 'One Workplace Ecosystem',
    title: 'Employee Management connected to every gate workflow',
    subtitle: 'Your staff directory powers visitors, parcels, and rooms automatically.',
    description:
      'When you add an employee or department in GateShield, they are immediately available across Visitor Check-In, Interview Logs, Parcel Tracker, Meeting Rooms, and VIP Invitations.',
    modules: getRelatedModules('employee-management-system'),
  },
  faqs: {
    eyebrow: 'Employee Portal FAQs',
    title: 'Frequently Asked Questions About Employee Management',
    subtitle:
      'Common questions from HR managers, IT admins, and operations heads.',
    categories: [
      {
        id: 'portal',
        label: 'Employee Portal',
        icon: 'info',
        items: [
          {
            question: 'How do employees get access to the GateShield Employee Portal?',
            answer:
              'Admins can either add employees directly from Employee Management or allow staff to submit a self-registration request that admins review and approve in one click.',
          },
          {
            question: 'Can employees invite visitors and track their own parcels?',
            answer:
              'Yes. Approved employees can coordinate expected guests, receive arrival notifications, and stay synced with reception for incoming couriers.',
          },
          {
            question: 'How are department HODs and WhatsApp numbers configured?',
            answer:
              'Under Department Management, admins create each department, assign the Head of Department (HOD), and enter the WhatsApp contact number used for notifications.',
          },
        ],
      },
      {
        id: 'security',
        label: 'Access & Plans',
        icon: 'shield',
        items: [
          {
            question: 'Can we restrict where employees sign into the portal?',
            answer:
              'Yes. Under System Settings → Portal Network Access, admins can allow all networks or restrict employee and operator logins strictly to approved office IP addresses.',
          },
          {
            question: 'How many employees are included in each GateShield plan?',
            answer:
              'Starter supports up to 10 employees, Premium supports up to 50 employees (plus WhatsApp integration), and Enterprise supports unlimited employees across unlimited locations.',
          },
        ],
      },
    ],
  },
  finalCta: {
    title: 'Connect your people, departments, and front desk in one portal',
    subtitle:
      'Replace scattered host spreadsheets with GateShield Employee Management. Try it free for 14 days.',
    primaryLabel: 'Start 14-Day Free Trial',
    secondaryLabel: 'Book a Live Demo',
    ctaPosition: 'after-faq',
  },
};

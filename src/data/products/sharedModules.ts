import type { ProductModuleLink } from '@/types/productPage';

export const ALL_GATESHIELD_MODULES: ProductModuleLink[] = [
  {
    title: 'Visitor Management',
    description: 'CNIC & ID scanning, visitor photos, QR badges & live occupancy.',
    href: '/visitor-management-system',
    icon: 'users',
  },
  {
    title: 'Meeting Room Management',
    description: 'Room scheduling, catering requests & conflict-free bookings.',
    href: '/meeting-room-management',
    icon: 'calendar',
  },
  {
    title: 'Mail Management System',
    description: 'Expected, received & delivered parcel tracking with photo logs.',
    href: '/mail-management-system',
    icon: 'package',
  },
  {
    title: 'Employee Management',
    description: 'Employee portal, guest invites, approvals & department HODs.',
    href: '/employee-management-system',
    icon: 'clock',
  },
  {
    title: 'Warehouse Gate Management',
    description: 'Cargo vehicles, delivery documents & gate checkpoints.',
    href: '/warehouse-gate-management',
    icon: 'truck',
  },
  {
    title: 'Contractor Management',
    description: 'Maintenance crews, temporary labor & live site headcounts.',
    href: '/contractor-management-system',
    icon: 'hardhat',
  },
  {
    title: 'VIP Guest Management',
    description: 'Pre-registered VIPs, vehicle plate passes & instant gate entry.',
    href: '/vip-guest-management',
    icon: 'crown',
  },
];

export function getRelatedModules(currentSlug: string): ProductModuleLink[] {
  return ALL_GATESHIELD_MODULES.filter((m) => m.href !== `/${currentSlug}`);
}

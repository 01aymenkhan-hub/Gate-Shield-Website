import type { Metadata } from 'next';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { AdminPortal } from '@/components/admin/AdminPortal';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'GateShield Admin — Content Management',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  return <AdminPortal initialAuthenticated={authenticated} />;
}

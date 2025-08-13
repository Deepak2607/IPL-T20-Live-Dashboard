'use client'

// Thin wrapper to satisfy Next.js App Router default route.
// The actual implementation lives in `components/pages/DashboardPage`.
import DashboardPage from '@/components/pages/DashboardPage';

export default function Page() {
  return <DashboardPage />;
}

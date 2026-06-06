'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Loader2 } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-bg-darker flex flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 text-primary-400 animate-spin" />
        <p className="text-sm font-semibold tracking-wide text-gray-400">Verifying session...</p>
      </div>
    );
  }

  return <div className="bg-bg-darker min-h-screen text-foreground">{children}</div>;
}

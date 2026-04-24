"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const { isAuthenticated, _hasHydrated } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Wait for store to hydrate
    if (!_hasHydrated) {
      return;
    }

    // Check if user is authenticated
    if (!isAuthenticated) {
      console.log('Not authenticated, redirecting to login...');
      router.push('/admin/login');
    } else {
      console.log('Authenticated, showing page');
      setIsChecking(false);
    }
  }, [_hasHydrated, isAuthenticated, router]);

  // Show loading while checking auth
  if (!_hasHydrated || isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-gray-400">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  // Don't render children if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}

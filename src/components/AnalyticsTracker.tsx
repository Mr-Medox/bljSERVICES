"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackPageView } from '@/lib/utils/analytics';

/**
 * Analytics Tracker Component
 * Automatically tracks page views on route changes
 */
export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Track page view on mount and route change
    trackPageView();
  }, [pathname]);

  return null; // This component doesn't render anything
}

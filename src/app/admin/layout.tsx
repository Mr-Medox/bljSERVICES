"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { useAuthStore } from "@/lib/store/authStore";
import AdminSidebar from "@/components/admin/layout/AdminSidebar";
import AdminTopBar from "@/components/admin/layout/AdminTopBar";
import MobileNav from "@/components/admin/layout/MobileNav";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, _hasHydrated } = useAuthStore();

  useEffect(() => {
    // Only redirect after hydration is complete
    if (_hasHydrated && !isAuthenticated && pathname !== "/admin/login") {
      router.push("/admin/login");
    }
  }, [_hasHydrated, isAuthenticated, pathname, router]);

  // Don't show layout on login page
  if (pathname === "/admin/login") {
    return (
      <QueryClientProvider client={queryClient}>
        <Toaster position="top-right" richColors />
        {children}
      </QueryClientProvider>
    );
  }

  // Show loading while hydrating
  if (!_hasHydrated) {
    return (
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white text-lg">Loading...</p>
          </div>
        </div>
        <Toaster position="top-right" richColors />
      </QueryClientProvider>
    );
  }

  // Don't render if not authenticated (after hydration)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-black text-white">
        <AdminSidebar />
        
        <div className="lg:pl-[280px] min-h-screen flex flex-col pb-20 lg:pb-0">
          <AdminTopBar />
          
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>

        <MobileNav />
        <Toaster position="top-right" richColors />
      </div>
    </QueryClientProvider>
  );
}

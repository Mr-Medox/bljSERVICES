"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  LayoutDashboard,
  Calendar,
  CalendarCheck,
  FolderKanban,
  Package,
  MessageSquare,
  Settings,
  LogOut,
  X,
  StickyNote,
  Target,
  ListTodo,
} from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/lib/store/authStore";
import { useUIStore } from "@/lib/store/uiStore";
import { authApi } from "@/lib/api/auth";
import { cn } from "@/lib/utils";
import LogoutConfirmModal from "./LogoutConfirmModal";

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Tasks", href: "/admin/tasks", icon: ListTodo },
  { name: "Notes", href: "/admin/notes", icon: StickyNote },
  { name: "Objectives", href: "/admin/objectives", icon: Target },
  { name: "Reservations", href: "/admin/reservations", icon: CalendarCheck },
  { name: "Messages", href: "/admin/messages", icon: MessageSquare },
  { name: "Planning", href: "/admin/planning", icon: Calendar },
  { name: "Projects", href: "/admin/projects", icon: FolderKanban },
  { name: "Packs & Offers", href: "/admin/packs", icon: Package },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true);
    try {
      // 1. Call backend API to delete token from database
      await authApi.logout();
      
      // 2. Clear frontend storage (localStorage + cookie)
      logout();
      
      // 3. Show success message
      toast.success("Logged out successfully");
      
      // 4. Redirect to login
      window.location.href = "/admin/login";
    } catch (error: any) {
      // Even if backend fails, still logout frontend
      console.error("Logout error:", error);
      logout();
      
      // Show appropriate message
      if (error.response?.status === 401) {
        toast.info("Session already expired");
      } else {
        toast.warning("Logged out locally (backend unreachable)");
      }
      
      window.location.href = "/admin/login";
    } finally {
      setIsLoggingOut(false);
      setShowLogoutModal(false);
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : -280,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed left-0 top-0 z-50 h-screen w-[280px] bg-neutral-950 border-r border-white/10",
          "flex flex-col lg:translate-x-0"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <Link href="/admin/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden group-hover:bg-white/10 group-hover:border-white/20 transition-all">
              <Image 
                src="/logo.png" 
                alt="BLJ Services" 
                width={32} 
                height={32}
                className="object-contain"
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
            <span className="text-white font-bold text-lg">Admin</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm truncate">{user?.name}</p>
              <p className="text-gray-400 text-xs truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                  isActive
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogoutClick}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all w-full"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Logout Confirmation Modal */}
      <LogoutConfirmModal
        open={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogoutConfirm}
        userName={user?.name}
        isLoading={isLoggingOut}
      />
    </>
  );
}

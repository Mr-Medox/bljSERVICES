"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/lib/store/authStore";
import { authApi } from "@/lib/api/auth";
import { passwordSchema, PasswordFormData } from "@/lib/validations/authSchema";
import { isMockMode } from "@/lib/mockData";
import TemplateManagement from "@/components/admin/settings/TemplateManagement";
import DashboardCustomization from "@/components/admin/settings/DashboardCustomization";
import { User, Lock, Layout, ChevronDown, ChevronUp } from "lucide-react";

export default function SettingsPage() {
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordExpanded, setIsPasswordExpanded] = useState(false);
  const [isDashboardExpanded, setIsDashboardExpanded] = useState(false);
  const useMock = isMockMode();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = async (data: PasswordFormData) => {
    setIsLoading(true);
    try {
      if (useMock) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success("Password updated successfully! (Demo Mode)");
        reset();
      } else {
        await authApi.updatePassword(data);
        toast.success("Password updated successfully!");
        reset();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header - Outside columns for proper alignment */}
      <div className="mb-0">
        <h1 className="text-3xl font-black text-white mb-2">
          Settings {useMock && <span className="text-amber-500 text-lg">(Demo)</span>}
        </h1>
        <p className="text-gray-400 text-sm">Manage your account settings</p>
      </div>

      {/* Top Section: Sidebar + Right Content Area */}
      <div className="flex gap-6">
        {/* Sidebar - Sticky */}
        <aside className="w-80 flex-shrink-0 space-y-4 sticky top-6 self-start">
        {/* Profile Info Card */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Profile</h2>
              <p className="text-xs text-gray-400">Account information</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Name</label>
              <p className="text-sm text-white font-medium">{user?.name}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Email</label>
              <p className="text-sm text-white font-medium">{user?.email}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Role</label>
              <p className="text-sm text-white font-medium capitalize">{user?.role}</p>
            </div>
          </div>
        </div>

        {/* Change Password Card */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors">
          <button
            onClick={() => setIsPasswordExpanded(!isPasswordExpanded)}
            className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-base font-bold text-white">Security</h2>
                <p className="text-xs text-gray-400">Change password</p>
              </div>
            </div>
            {isPasswordExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {isPasswordExpanded && (
            <div className="px-5 pb-5 border-t border-white/5">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
                <div>
                  <label className="text-xs text-gray-400 mb-2 block">Current Password</label>
                  <Input
                    {...register("current_password")}
                    type="password"
                    className="bg-black/50 border-white/10 text-white text-sm h-9"
                    placeholder="••••••••"
                  />
                  {errors.current_password && (
                    <p className="text-red-400 text-xs mt-1">{errors.current_password.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-2 block">New Password</label>
                  <Input
                    {...register("new_password")}
                    type="password"
                    className="bg-black/50 border-white/10 text-white text-sm h-9"
                    placeholder="••••••••"
                  />
                  {errors.new_password && (
                    <p className="text-red-400 text-xs mt-1">{errors.new_password.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-2 block">Confirm Password</label>
                  <Input
                    {...register("new_password_confirmation")}
                    type="password"
                    className="bg-black/50 border-white/10 text-white text-sm h-9"
                    placeholder="••••••••"
                  />
                  {errors.new_password_confirmation && (
                    <p className="text-red-400 text-xs mt-1">{errors.new_password_confirmation.message}</p>
                  )}
                </div>
                <Button 
                  type="submit" 
                  disabled={isLoading} 
                  className="w-full bg-white text-black hover:bg-gray-200 h-9 text-sm"
                >
                  {isLoading ? "Updating..." : "Update Password"}
                </Button>
              </form>
            </div>
          )}
        </div>

        </aside>

        {/* Right Column: Dashboard Layout */}
        <div className="flex-1 min-w-0 sticky top-6 self-start">
          {/* Dashboard Layout Card */}
          <div className="bg-neutral-900/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors">
            <button
              onClick={() => setIsDashboardExpanded(!isDashboardExpanded)}
              className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <Layout className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-base font-bold text-white">Dashboard Layout</h2>
                  <p className="text-xs text-gray-400">Customize widgets</p>
                </div>
              </div>
              {isDashboardExpanded ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </button>

            {isDashboardExpanded && (
              <div className="px-5 pb-5 border-t border-white/5 pt-4">
                <DashboardCustomization />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Section: WhatsApp Templates (Full Width) */}
      <section className="w-full">
        <TemplateManagement />
      </section>
    </div>
  );
}

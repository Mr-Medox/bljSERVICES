"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Lock, Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authApi } from "@/lib/api/auth";
import { useAuthStore } from "@/lib/store/authStore";
import { loginSchema, LoginFormData } from "@/lib/validations/authSchema";

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      // Check if mock mode is enabled
      const useMockData = process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true';
      
      if (useMockData) {
        // Hardcoded credentials for demo
        if (data.email === 'admin@bljservices.com' && data.password === 'admin123') {
          const mockUser = {
            id: '1',
            email: 'admin@bljservices.com',
            name: 'Admin User',
            role: 'admin' as const,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setAuth(mockUser, 'mock-token-123');
          toast.success("Login successful! (Demo Mode)");
          router.push("/admin/dashboard");
        } else {
          toast.error("Invalid credentials. Use: admin@bljservices.com / admin123");
        }
      } else {
        // Real API call - token-based authentication
        const response = await authApi.login(data);
        setAuth(response.user, response.token);
        toast.success("Login successful!");
        router.push("/admin/dashboard");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-neutral-950 border border-white/10 rounded-3xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center">
              <span className="text-black font-black text-2xl">BLJ</span>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-white mb-2">Admin Login</h1>
            <p className="text-gray-400">Enter your credentials to continue</p>
            {process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true' && (
              <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <p className="text-amber-400 text-xs font-medium">Demo Mode</p>
                <p className="text-amber-300 text-xs mt-1">admin@bljservices.com / admin123</p>
              </div>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  {...register("email")}
                  type="email"
                  placeholder="Email address"
                  className="pl-12 bg-white/5 border-white/10 text-white h-12"
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  {...register("password")}
                  type="password"
                  placeholder="Password"
                  className="pl-12 bg-white/5 border-white/10 text-white h-12"
                />
              </div>
              {errors.password && (
                <p className="text-red-400 text-sm">{errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-white text-black hover:bg-gray-200 font-bold"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 animate-spin" size={20} />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authApi } from "@/lib/api";
import { Loader2, Sparkles, ArrowLeft, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const loginSchema = z.object({
  email: z.string().email("Sahi email address likhein"),
  password: z.string().min(1, "Password likhna zaroori hai"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authApi.login({
        username: data.email,
        password: data.password,
      });

      if (response.success) {
        localStorage.setItem("ai_social_token", response.data.access_token);
        router.push("/dashboard");
      } else {
        setError(response.message || "Email ya password galat hai");
      }
    } catch (err: any) {
      setError("Email ya password galat hai");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white selection:bg-primary/30 p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full z-0 opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="bg-white/[0.03] backdrop-blur-3xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl space-y-8">
          <div className="text-center">
            <Link href="/" className="inline-flex items-center gap-3 font-bold text-2xl tracking-tighter mb-8 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black group-hover:rotate-6 transition-transform">
                AS
              </div>
              <span>AI Social <span className="text-primary text-xs uppercase tracking-widest ml-1">PK</span></span>
            </Link>
            <h2 className="text-3xl font-black mb-2">Welcome Back</h2>
            <p className="text-white/40 font-medium">Continue your social media automation</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              className="bg-red-500/10 text-red-400 text-sm p-4 rounded-2xl border border-red-500/20 text-center font-bold"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-white/60 font-bold ml-1">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="name@business.com" 
                className="h-12 bg-white/5 border-white/10 rounded-2xl focus:ring-primary/20"
                {...register("email")} 
              />
              {errors.email && <p className="text-xs text-red-400 ml-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <Label className="text-white/60 font-bold">Password</Label>
                <Link href="#" className="text-xs text-primary font-bold hover:underline">Forgot?</Link>
              </div>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                className="h-12 bg-white/5 border-white/10 rounded-2xl focus:ring-primary/20"
                {...register("password")} 
              />
              {errors.password && <p className="text-xs text-red-400 ml-1">{errors.password.message}</p>}
            </div>

            <Button type="submit" className="w-full h-14 text-lg font-black rounded-2xl bg-white text-black hover:bg-white/90 shadow-xl transition-all" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Sign In"}
            </Button>
          </form>

          <div className="text-center text-sm font-medium text-white/40">
            Don't have an account?{" "}
            <Link href="/register" className="text-white font-black hover:text-primary transition-colors">
              Sign Up
            </Link>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 text-white/20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <ShieldCheck className="h-4 w-4" /> Secure
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="h-4 w-4" /> AI Powered
          </div>
        </div>
      </motion.div>
    </div>
  );
}

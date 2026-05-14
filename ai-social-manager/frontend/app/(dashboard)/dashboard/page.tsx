"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { postsApi, analyticsApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import PostCard from "@/components/dashboard/PostCard";
import { 
  Users, 
  Eye, 
  BarChart, 
  Zap, 
  Sparkles, 
  Loader2,
  CalendarDays,
  Plus,
  ArrowUpRight,
  Target,
  Rocket
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function DashboardPage() {
  const queryClient = useQueryClient();

  const { data: postsRes, isLoading: postsLoading } = useQuery({
    queryKey: ["posts", "recent"],
    queryFn: () => postsApi.getAll({ status: "draft" }),
  });

  const { data: statsRes } = useQuery({
    queryKey: ["analytics", "summary"],
    queryFn: () => analyticsApi.get(7),
  });

  const generateWeeklyMutation = useMutation({
    mutationFn: postsApi.generateWeekly,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const posts = postsRes?.data || [];
  const stats = statsRes?.data || [];

  const reach = stats.reduce((acc, curr) => acc + curr.reach, 0);
  const impressions = stats.reduce((acc, curr) => acc + curr.impressions, 0);
  const followers = stats.reduce((acc, curr) => acc + curr.new_followers, 0);
  const engagement = stats.length > 0 ? (stats.reduce((acc, curr) => acc + curr.engagement_rate, 0) / stats.length).toFixed(1) : 0;

  return (
    <div className="space-y-10 pb-12">
      {/* Header with Welcome Message */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Command Center</h1>
          <p className="text-white/40 font-medium">Pakistan's most advanced AI social media manager is active.</p>
        </div>
        <div className="flex gap-4">
          <Button 
            variant="outline" 
            className="h-12 px-6 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-bold"
          >
            <Plus className="mr-2 h-4 w-4" /> Create Post
          </Button>
          <Button 
            size="lg" 
            className="h-12 px-8 rounded-2xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 font-bold"
            onClick={() => generateWeeklyMutation.mutate()}
            disabled={generateWeeklyMutation.isPending}
          >
            {generateWeeklyMutation.isPending ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-5 w-5" />
            )}
            AI Content Planner
          </Button>
        </div>
      </div>

      {/* Grid: Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Growth Reach", value: reach.toLocaleString(), icon: Target, color: "text-blue-400", bg: "bg-blue-400/10", trend: "+12.5%" },
          { label: "Viral Impressions", value: impressions.toLocaleString(), icon: Rocket, color: "text-purple-400", bg: "bg-purple-400/10", trend: "+8.2%" },
          { label: "New Followers", value: followers, icon: Zap, color: "text-yellow-400", bg: "bg-yellow-400/10", trend: "+24.0%" },
          { label: "Avg Engagement", value: `${engagement}%`, icon: BarChart, color: "text-green-400", bg: "bg-green-400/10", trend: "+1.5%" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="p-8 rounded-[2rem] border border-white/5 bg-white/5 backdrop-blur-xl relative overflow-hidden group hover:border-white/10 transition-all"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon className="h-16 w-16" />
            </div>
            <div className={cn("inline-flex p-3 rounded-2xl mb-6", stat.bg)}>
              <stat.icon className={cn("h-6 w-6", stat.color)} />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-white/30">{stat.label}</p>
              <div className="flex items-end gap-3">
                <h3 className="text-3xl font-black">{stat.value}</h3>
                <span className="text-[10px] font-bold text-green-400 mb-1 flex items-center gap-0.5">
                  <ArrowUpRight className="h-3 w-3" /> {stat.trend}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
        {/* Left: Recent Activity & Content */}
        <div className="xl:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black flex items-center gap-3">
              <CalendarDays className="h-6 w-6 text-primary" />
              Content Strategy <span className="text-white/20 text-sm font-medium">/ 24h</span>
            </h2>
            <Link href="/dashboard/content" className="p-2 px-4 rounded-full bg-white/5 hover:bg-white/10 text-xs font-bold transition-all border border-white/5">
              View Strategy
            </Link>
          </div>

          {postsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-72 rounded-[2rem] bg-white/5 border border-white/5 animate-pulse" />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="p-20 text-center rounded-[2.5rem] border-2 border-dashed border-white/5 bg-white/[0.02] group hover:border-primary/30 transition-all">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">No Content Strategy Active</h3>
              <p className="text-white/40 max-w-sm mx-auto mb-8">Let's build your 7-day social media plan with AI. Roman Urdu aur English captions tayyar hain!</p>
              <Button 
                className="h-12 px-8 rounded-full bg-white text-black font-bold"
                onClick={() => generateWeeklyMutation.mutate()}
              >
                Launch AI Planner
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.slice(0, 4).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>

        {/* Right: Sidebar Widgets */}
        <div className="space-y-8">
          {/* Quick Stats Sidebar */}
          <div className="p-8 rounded-[2.5rem] border border-white/5 bg-white/5 backdrop-blur-3xl shadow-2xl">
            <h3 className="font-black text-lg mb-8 uppercase tracking-widest text-primary">System Pulse</h3>
            <div className="space-y-8">
              {[
                { label: "Active Campaigns", value: "3", icon: Target, sub: "High Performance" },
                { label: "AI Confidence", value: "98%", icon: Zap, sub: "Deep Learning Active" },
                { label: "Server Latency", value: "42ms", icon: BarChart, sub: "Asia South (Karachi)" }
              ].map((pulse, i) => (
                <div key={i} className="flex items-center gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-all group-hover:bg-primary group-hover:text-white">
                    <pulse.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-sm font-bold">{pulse.label}</p>
                      <span className="text-sm font-black">{pulse.value}</span>
                    </div>
                    <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">{pulse.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Banner */}
          <div className="p-10 rounded-[2.5rem] bg-gradient-to-br from-primary via-blue-600 to-purple-600 text-white relative overflow-hidden group shadow-[0_20px_50px_rgba(37,99,235,0.3)]">
            <Sparkles className="absolute -top-6 -right-6 h-32 w-32 opacity-20 group-hover:scale-125 transition-transform duration-700" />
            <Rocket className="h-10 w-10 mb-6 text-white" />
            <h3 className="text-2xl font-black mb-4">Go Viral in Pakistan</h3>
            <p className="text-sm text-white/80 leading-relaxed mb-8">
              Our AI analyzes 1M+ data points across Karachi, Lahore & Islamabad to suggest the best posting times.
            </p>
            <Button className="w-full h-12 rounded-full bg-white text-black font-black hover:bg-white/90">
              Upgrade to Pro
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

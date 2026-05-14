"use client";

import { useQuery } from "@tanstack/react-query";
import { postsApi } from "@/lib/api";
import { useState } from "react";
import { 
  LayoutGrid, 
  List, 
  Plus, 
  Filter,
  Search,
  Sparkles,
  Loader2,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import PostCard from "@/components/dashboard/PostCard";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function ContentPage() {
  const [view, setView] = useState("list");
  const [filterStatus, setFilterStatus] = useState("all");

  const { data: postsRes, isLoading } = useQuery({
    queryKey: ["posts", filterStatus],
    queryFn: () => postsApi.getAll({ status: filterStatus === "all" ? undefined : filterStatus }),
  });

  const posts = postsRes?.data || [];

  return (
    <div className="space-y-10 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Content Library</h1>
          <p className="text-white/40 font-medium">Manage your entire social media inventory.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none h-12 px-6 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-bold">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </Button>
          <Button className="flex-1 md:flex-none h-12 px-8 rounded-2xl bg-white text-black hover:bg-white/90 font-black shadow-xl transition-all">
            <Plus className="mr-2 h-4 w-4" /> New Post
          </Button>
        </div>
      </div>

      {/* Control Bar */}
      <div className="bg-white/[0.02] backdrop-blur-3xl rounded-[2.5rem] border border-white/5 p-4 flex flex-col md:flex-row gap-6 items-center justify-between shadow-2xl">
        <div className="flex gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/5">
          <button 
            onClick={() => setView("list")}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
              view === "list" ? "bg-white text-black shadow-lg" : "text-white/40 hover:text-white"
            )}
          >
            <List className="h-4 w-4" /> Grid
          </button>
          <button 
            onClick={() => setView("calendar")}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
              view === "calendar" ? "bg-white text-black shadow-lg" : "text-white/40 hover:text-white"
            )}
          >
            <Calendar className="h-4 w-4" /> Timeline
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto w-full md:w-auto scrollbar-hide px-2">
          {["all", "draft", "approved", "published", "failed"].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={cn(
                "px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border",
                filterStatus === s 
                  ? "bg-primary border-primary text-white shadow-xl shadow-primary/20" 
                  : "bg-white/5 border-white/5 text-white/40 hover:border-white/20 hover:text-white"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-96 rounded-[2.5rem] bg-white/5 border border-white/5 animate-pulse" />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center space-y-6 bg-white/[0.01] rounded-[3rem] border-2 border-dashed border-white/5"
          >
            <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center">
              <Sparkles className="h-10 w-10 text-white/10" />
            </div>
            <div>
              <h3 className="text-2xl font-black">Library is empty</h3>
              <p className="text-white/40 max-w-xs mx-auto mt-2 font-medium">Filter change karein ya AI se naya content strategy banayein.</p>
            </div>
            <Button variant="outline" className="rounded-full px-8 h-12 border-white/10 hover:bg-white/5 font-bold">Launch AI Planner</Button>
          </motion.div>
        ) : view === "list" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <PostCard post={post} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-7 gap-6">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div key={day} className="space-y-4">
                <div className="text-center font-black text-[10px] uppercase tracking-[0.3em] text-white/20 p-4 bg-white/5 rounded-2xl border border-white/5">
                  {day}
                </div>
                <div className="min-h-[400px] rounded-3xl border-2 border-dashed border-white/5 p-3 space-y-3 bg-white/[0.01]">
                   <Button variant="ghost" className="w-full h-12 rounded-2xl border border-white/5 border-dashed text-white/20 hover:bg-white/5 hover:text-white">
                      <Plus className="h-4 w-4" />
                   </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

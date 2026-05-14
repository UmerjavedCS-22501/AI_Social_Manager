"use client";

import { useQuery } from "@tanstack/react-query";
import { analyticsApi } from "@/lib/api";
import { useState } from "react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  TrendingUp, 
  Users, 
  Eye, 
  MessageCircle, 
  Download,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const COLORS = ["#2563EB", "#10B981", "#F59E0B", "#EF4444"];

export default function AnalyticsPage() {
  const [days, setDays] = useState(7);
  const { data: analyticsRes, isLoading } = useQuery({
    queryKey: ["analytics", days],
    queryFn: () => analyticsApi.get(days),
  });

  const data = analyticsRes?.data || [];

  const totalReach = data.reduce((acc, curr) => acc + curr.reach, 0);
  const totalFollowers = data.reduce((acc, curr) => acc + curr.new_followers, 0);
  const avgEngagement = data.length > 0 ? (data.reduce((acc, curr) => acc + curr.engagement_rate, 0) / data.length).toFixed(2) : 0;

  return (
    <div className="space-y-10 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Growth Analytics</h1>
          <p className="text-white/40 font-medium">Performance tracking for the last {days} days.</p>
        </div>
        <div className="flex gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/5">
          {[7, 30, 90].map((d) => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={cn(
                "px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                days === d ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-white/40 hover:text-white"
              )}
            >
              {d} Days
            </button>
          ))}
          <Button variant="ghost" size="icon" className="rounded-xl ml-2 hover:bg-white/5">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Engagement Rate", value: `${avgEngagement}%`, icon: TrendingUp, trend: "+2.4%", color: "text-blue-400", bg: "bg-blue-400/10" },
          { title: "New Followers", value: totalFollowers.toLocaleString(), icon: Users, trend: "+12%", color: "text-green-400", bg: "bg-green-400/10" },
          { title: "Total Reach", value: totalReach.toLocaleString(), icon: Eye, trend: "+8.1%", color: "text-purple-400", bg: "bg-purple-400/10" },
          { title: "Price Queries", value: "48", icon: MessageCircle, trend: "+15%", color: "text-yellow-400", bg: "bg-yellow-400/10" }
        ].map((card, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 rounded-[2.5rem] border border-white/5 bg-white/5 backdrop-blur-3xl relative overflow-hidden group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={cn("p-3 rounded-2xl", card.bg)}>
                <card.icon className={cn("h-6 w-6", card.color)} />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-black text-green-400 bg-green-400/10 px-2.5 py-1 rounded-full">
                <ArrowUpRight className="h-3 w-3" /> {card.trend}
              </div>
            </div>
            <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.2em] mb-1">{card.title}</p>
            <p className="text-3xl font-black">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Reach Line Chart - Large */}
        <div className="lg:col-span-2 p-10 rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-3xl shadow-2xl overflow-hidden relative">
           <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none">
             <Target className="h-64 w-64" />
           </div>
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-xl font-black flex items-center gap-3 mb-1">
                Reach Over Time
              </h3>
              <p className="text-xs text-white/30 font-bold uppercase tracking-widest">Growth metrics across Karachi & Lahore</p>
            </div>
            <div className="flex gap-6 text-[10px] font-black uppercase tracking-[0.2em]">
              <div className="flex items-center gap-2.5"><div className="w-2.5 h-2.5 rounded-full bg-primary" /> Reach</div>
              <div className="flex items-center gap-2.5"><div className="w-2.5 h-2.5 rounded-full bg-green-500" /> Impressions</div>
            </div>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: 'rgba(255,255,255,0.3)', fontWeight: 800}} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: 'rgba(255,255,255,0.3)', fontWeight: 800}} 
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)', 
                    borderRadius: '1.5rem', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(20px)',
                    padding: '1rem'
                  }}
                  itemStyle={{ fontSize: '12px', fontWeight: 900, textTransform: 'uppercase' }}
                />
                <Area type="monotone" dataKey="reach" stroke="#2563EB" strokeWidth={4} fillOpacity={1} fill="url(#colorReach)" />
                <Line type="monotone" dataKey="impressions" stroke="#10B981" strokeWidth={4} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Pie Chart */}
        <div className="p-10 rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-3xl shadow-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-black mb-1">Engagement</h3>
            <p className="text-xs text-white/30 font-bold uppercase tracking-widest mb-10">Breakdown by interaction type</p>
            
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: "Likes", value: 400 },
                      { name: "Comments", value: 300 },
                      { name: "Shares", value: 200 },
                      { name: "Saves", value: 100 }
                    ]}
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-10">
            {["Likes", "Comments", "Shares", "Saves"].map((item, i) => (
              <div key={i} className="flex flex-col gap-2 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i]}} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{item}</span>
                </div>
                <span className="text-xl font-black">{Math.floor(Math.random() * 500) + 100}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

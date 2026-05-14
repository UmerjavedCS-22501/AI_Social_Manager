"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Calendar, 
  BarChart3, 
  MessageSquare, 
  Settings,
  Menu,
  X,
  Bell,
  LogOut,
  User,
  Search,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { authApi } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Content", href: "/dashboard/content", icon: Calendar },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Comments", href: "/dashboard/comments", icon: MessageSquare },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("ai_social_token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await authApi.getMe();
        if (response.success) {
          setUser(response.data);
        }
      } catch (err) {
        localStorage.removeItem("ai_social_token");
        router.push("/login");
      }
    };

    fetchUser();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("ai_social_token");
    router.push("/login");
  };

  return (
    <div className="h-screen flex bg-[#020202] text-white selection:bg-primary/30 overflow-hidden font-sans">
      {/* Premium Sidebar */}
      <aside 
        className={cn(
          "h-full transition-all duration-500 ease-out z-50 flex flex-col border-r border-white/5 bg-black/40 backdrop-blur-3xl",
          isSidebarOpen ? "w-72" : "w-20"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-primary/20">
              AS
            </div>
            {isSidebarOpen && (
              <motion.span 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-lg font-black tracking-tighter"
              >
                AI SOCIAL <span className="text-primary text-[10px] ml-1">PK</span>
              </motion.span>
            )}
          </Link>
          {!isSidebarOpen && (
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)} className="rounded-full hover:bg-white/5">
              <Menu className="h-5 w-5" />
            </Button>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-1.5 mt-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 p-3.5 rounded-2xl transition-all duration-200 group relative",
                pathname === item.href 
                  ? "bg-primary/10 text-primary shadow-[inset_0_0_10px_rgba(37,99,235,0.1)] border border-primary/20" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              {pathname === item.href && (
                <motion.div 
                  layoutId="active-nav"
                  className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                />
              )}
              <item.icon className={cn("h-5 w-5 flex-shrink-0 transition-transform group-hover:scale-110", pathname === item.href ? "text-primary" : "")} />
              {isSidebarOpen && <span className="font-bold text-sm tracking-wide">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-4">
          {isSidebarOpen && (
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group cursor-pointer hover:bg-white/10 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center font-bold text-sm">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">{user?.name || "Loading..."}</p>
                  <div className="flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-yellow-500" />
                    <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">{user?.plan || "STARTER"} PLAN</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <Button 
            variant="ghost" 
            className={cn(
              "w-full justify-start gap-4 rounded-2xl text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-colors",
              !isSidebarOpen && "px-0 justify-center"
            )}
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            {isSidebarOpen && <span className="font-bold text-sm">Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main Viewport Container */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Sleek Top Header */}
        <header className="h-20 flex items-center justify-between px-8 bg-black/20 backdrop-blur-3xl border-b border-white/5 z-40">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="rounded-full hover:bg-white/5">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="hidden md:flex relative w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
              <Input 
                placeholder="Search anything..." 
                className="pl-11 h-11 bg-white/5 border-white/10 rounded-full focus:ring-primary/20 transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-white/5">
              <Bell className="h-5 w-5 text-white/60" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full ring-4 ring-black" />
            </Button>
            <div className="w-[1px] h-6 bg-white/10 mx-2" />
            <div className="flex items-center gap-3 pl-2">
              <div className="hidden lg:block text-right">
                <p className="text-xs font-bold">{user?.name}</p>
                <p className="text-[10px] text-white/30 font-medium">Karachi, PK</p>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center overflow-hidden">
                <User className="h-6 w-6 text-white/20" />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Container - This is the "Screen Fitted" part */}
        <div className="flex-1 overflow-y-auto scroll-area bg-mesh relative">
          {/* Content Overlay */}
          <div className="relative z-10 p-8 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Calendar, 
  MessageSquare, 
  BarChart3, 
  Smartphone, 
  Hash,
  CheckCircle2,
  ArrowRight,
  Play,
  Zap,
  ShieldCheck,
  Globe
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white selection:bg-primary/30">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 overflow-hidden">
          {/* Animated Background Mesh */}
          <div className="absolute inset-0 z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] animate-pulse" />
          </div>

          <div className="container mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <Badge className="mb-6 py-1.5 px-4 bg-white/5 border-white/10 text-white/80 hover:bg-white/10 transition-all cursor-default">
                <Sparkles className="mr-2 h-3.5 w-3.5 text-primary" />
                Next-Gen AI for Pakistani Businesses
              </Badge>
              
              <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1] text-gradient">
                Grow Your Business <br /> 
                <span className="text-primary italic">Faster</span> with AI
              </h1>
              
              <p className="text-lg md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto font-medium leading-relaxed">
                Social media management ab mushkil nahi. 
                Hamara AI aapke liye professional captions, posts aur replies khud banata hai.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button size="lg" className="h-16 px-10 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all group" asChild>
                  <Link href="/register">
                    Get Started Free 
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="ghost" className="h-16 px-10 text-lg rounded-full border border-white/10 hover:bg-white/5 group">
                  <Play className="mr-2 h-5 w-5 fill-white" /> Watch Demo
                </Button>
              </div>
            </motion.div>

            {/* Dashboard Mockup with Glassmorphism */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-24 relative mx-auto max-w-6xl group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
              <div className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="mx-auto text-[10px] font-medium text-white/30 uppercase tracking-widest">ai-social-manager.dashboard</div>
                </div>
                <Image 
                  src="/dashboard_mockup_1778679091763.png" 
                  alt="AI Social Dashboard" 
                  width={1400} 
                  height={900}
                  className="w-full grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Logos / Trust Section */}
        <section className="py-20 border-y border-white/5 bg-white/[0.02]">
          <div className="container mx-auto px-4">
            <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-white/30 mb-10">Trusted by modern brands across Pakistan</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="text-2xl font-black italic">RESTAURANTS</div>
              <div className="text-2xl font-black italic">BOUTIQUES</div>
              <div className="text-2xl font-black italic">SALONS</div>
              <div className="text-2xl font-black italic">REAL ESTATE</div>
              <div className="text-2xl font-black italic">TECH</div>
            </div>
          </div>
        </section>

        {/* Features: Bento Grid Style */}
        <section id="features" className="py-32 bg-black">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mb-20">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient">Built for Performance</h2>
              <p className="text-xl text-white/50 leading-relaxed">Social media management ke har step ko humne AI se automate kar diya hai.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Feature 1: Large */}
              <div className="md:col-span-2 md:row-span-2 p-10 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/5 to-transparent flex flex-col justify-between group overflow-hidden relative">
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all" />
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-8 shadow-lg shadow-primary/20">
                    <Sparkles className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Urdu-English AI Captions</h3>
                  <p className="text-lg text-white/50 leading-relaxed">
                    Hamara AI Pakistan ke local trend aur culture ko samajhta hai. Roman Urdu aur English mix captions jo aapke audience ko engage karein.
                  </p>
                </div>
                <div className="mt-12 p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs font-mono text-primary mb-2">// Sample Output</p>
                  <p className="text-sm italic">"Aaj ki deal miss na karein! 🔥 Khan Electronics par mil raha hai 20% flat off..."</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="md:col-span-2 p-10 rounded-[2rem] border border-white/10 bg-white/5 flex items-start gap-8 group">
                <div className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Auto-Schedule</h3>
                  <p className="text-white/50">Ek sath pure hafte ka content approve karein aur relax karein.</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p-8 rounded-[2rem] border border-white/10 bg-white/5 group">
                <BarChart3 className="h-10 w-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2">Smart Analytics</h3>
                <p className="text-sm text-white/50">Reach aur growth ko numbers mein dekhein.</p>
              </div>

              {/* Feature 4 */}
              <div className="p-8 rounded-[2rem] border border-white/10 bg-white/5 group">
                <MessageSquare className="h-10 w-10 text-yellow-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2">AI Replies</h3>
                <p className="text-sm text-white/50">Customers ke sawalon ka foran jawab.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 blur-[100px]" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto p-16 rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-3xl text-center">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 text-gradient">Ready to automate?</h2>
              <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
                Join 500+ businesses growing their social media with AI.
              </p>
              <Button size="lg" className="h-16 px-12 text-xl rounded-full bg-white text-black hover:bg-white/90" asChild>
                <Link href="/register">Start Your Free Trial</Link>
              </Button>
              <p className="mt-8 text-sm text-white/40">No credit card required. Cancel anytime.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 border-t border-white/5 bg-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 font-bold text-2xl mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm">AS</div>
                <span>AI Social PK</span>
              </div>
              <p className="text-white/40 leading-relaxed">
                Empowering Pakistani entrepreneurs with cutting-edge AI technology to dominate social media.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary">Product</h4>
                <ul className="space-y-4 text-white/40">
                  <li><Link href="#features">Features</Link></li>
                  <li><Link href="#pricing">Pricing</Link></li>
                  <li><Link href="#">Tutorials</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary">Legal</h4>
                <ul className="space-y-4 text-white/40">
                  <li><Link href="#">Privacy Policy</Link></li>
                  <li><Link href="#">Terms of Service</Link></li>
                  <li><Link href="#">Cookie Policy</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary">Support</h4>
                <ul className="space-y-4 text-white/40">
                  <li><Link href="#">Help Center</Link></li>
                  <li><Link href="#">Contact Us</Link></li>
                  <li><Link href="#">WhatsApp</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 text-center text-white/20 text-sm">
            © 2024 AI Social Manager. Made with ❤️ for Pakistan.
          </div>
        </div>
      </footer>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", className)}>
      {children}
    </div>
  );
}

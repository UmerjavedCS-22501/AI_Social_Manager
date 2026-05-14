"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { onboardingApi } from "@/lib/api";
import { 
  Building2, 
  Palette, 
  Share2, 
  Check, 
  ArrowRight, 
  ArrowLeft,
  Store,
  Shirt,
  Scissors,
  Home,
  Monitor,
  LayoutGrid,
  Loader2,
  Facebook,
  Instagram,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const CITIES = ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Peshawar", "Quetta", "Multan", "Faisalabad", "Other"];
const BUSINESS_TYPES = [
  { value: "restaurant", label: "Restaurant", icon: Store },
  { value: "boutique", label: "Boutique", icon: Shirt },
  { value: "salon", label: "Salon/Beauty", icon: Scissors },
  { value: "property", label: "Real Estate", icon: Home },
  { value: "electronics", label: "Electronics", icon: Monitor },
  { value: "other", label: "Other", icon: LayoutGrid },
];

const TONES = [
  { value: "professional", label: "Professional", desc: "Formal & Trustworthy" },
  { value: "funny", label: "Funny", desc: "Humorous & Engaging" },
  { value: "inspirational", label: "Inspirational", desc: "Motivational" },
  { value: "casual", label: "Casual", desc: "Friendly & Relaxed" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    type: "other",
    city: "Karachi",
    primary_color: "#2563EB",
    secondary_color: "#10B981",
    tone: "professional",
    language_pref: "mix",
  });

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      const response = await onboardingApi.setup(formData);
      if (response.success) {
        router.push("/dashboard");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
       {/* Background Decor */}
       <div className="absolute top-0 left-0 w-full h-full z-0 opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="max-w-2xl w-full relative z-10">
        {/* Progress Stepper */}
        <div className="mb-12 flex items-center justify-between px-10 relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 z-0" />
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all duration-500 z-10 border",
                step >= i ? "bg-primary border-primary text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]" : "bg-black border-white/10 text-white/40"
              )}
            >
              {step > i ? <Check className="h-6 w-6" /> : i}
            </div>
          ))}
        </div>

        <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 uppercase tracking-widest font-black py-1">Step 01</Badge>
                  <h1 className="text-4xl font-black mb-2">Business Maloomat</h1>
                  <p className="text-white/40">Apne business ki basic details share karein</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-white/60 font-bold ml-1">Business Name</Label>
                    <Input 
                      className="h-14 bg-white/5 border-white/10 rounded-2xl focus:ring-primary/20 text-lg"
                      placeholder="e.g. Khan Electronics" 
                      value={formData.name}
                      onChange={(e) => updateFormData({ name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white/60 font-bold ml-1">Business Category</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {BUSINESS_TYPES.map((type) => (
                        <button
                          key={type.value}
                          onClick={() => updateFormData({ type: type.value as any })}
                          className={cn(
                            "flex flex-col items-center p-5 rounded-2xl border transition-all group",
                            formData.type === type.value 
                              ? "border-primary bg-primary/10 text-primary" 
                              : "border-white/5 bg-white/5 hover:border-white/20"
                          )}
                        >
                          <type.icon className={cn("h-7 w-7 mb-3 transition-transform group-hover:scale-110", formData.type === type.value ? "text-primary" : "text-white/40")} />
                          <span className="text-xs font-bold uppercase tracking-widest">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white/60 font-bold ml-1">City</Label>
                    <select 
                      className="w-full h-14 rounded-2xl border border-white/10 bg-white/5 px-4 font-bold text-lg focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                      value={formData.city}
                      onChange={(e) => updateFormData({ city: e.target.value })}
                    >
                      {CITIES.map(city => <option key={city} value={city} className="bg-[#111]">{city}</option>)}
                    </select>
                  </div>
                </div>

                <Button className="w-full h-16 text-xl font-black rounded-2xl bg-white text-black hover:bg-white/90 shadow-xl" onClick={nextStep} disabled={!formData.name}>
                  Continue <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 uppercase tracking-widest font-black py-1">Step 02</Badge>
                  <h1 className="text-4xl font-black mb-2">Brand Identity</h1>
                  <p className="text-white/40">Aapka brand kaisa dikhna chahiye?</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-white/60 font-bold ml-1">Primary Color</Label>
                    <div className="flex gap-4 items-center p-3 rounded-2xl bg-white/5 border border-white/10">
                      <Input 
                        type="color" 
                        className="w-12 h-12 p-1 rounded-xl cursor-pointer border-none bg-transparent"
                        value={formData.primary_color}
                        onChange={(e) => updateFormData({ primary_color: e.target.value })}
                      />
                      <span className="text-lg font-black font-mono tracking-tighter uppercase">{formData.primary_color}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-white/60 font-bold ml-1">Secondary Color</Label>
                    <div className="flex gap-4 items-center p-3 rounded-2xl bg-white/5 border border-white/10">
                      <Input 
                        type="color" 
                        className="w-12 h-12 p-1 rounded-xl cursor-pointer border-none bg-transparent"
                        value={formData.secondary_color}
                        onChange={(e) => updateFormData({ secondary_color: e.target.value })}
                      />
                      <span className="text-lg font-black font-mono tracking-tighter uppercase">{formData.secondary_color}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-white/60 font-bold ml-1">Brand Tone</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {TONES.map((tone) => (
                      <button
                        key={tone.value}
                        onClick={() => updateFormData({ tone: tone.value as any })}
                        className={cn(
                          "text-left p-5 rounded-2xl border transition-all group",
                          formData.tone === tone.value 
                            ? "border-primary bg-primary/10" 
                            : "border-white/5 bg-white/5 hover:border-white/20"
                        )}
                      >
                        <p className={cn("font-black text-sm uppercase tracking-widest mb-1", formData.tone === tone.value ? "text-primary" : "text-white")}>{tone.label}</p>
                        <p className="text-xs text-white/40 font-medium">{tone.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-white/60 font-bold ml-1">Language Style</Label>
                  <div className="flex gap-4">
                    {["urdu", "english", "mix"].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => updateFormData({ language_pref: lang as any })}
                        className={cn(
                          "flex-1 py-4 rounded-2xl border font-black uppercase text-xs tracking-[0.2em] transition-all",
                          formData.language_pref === lang 
                            ? "border-primary bg-primary text-white shadow-lg shadow-primary/20" 
                            : "border-white/10 bg-white/5 text-white/40 hover:border-white/30"
                        )}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button variant="ghost" className="flex-1 h-16 rounded-2xl border border-white/10 hover:bg-white/5 font-bold" onClick={prevStep}>
                    <ArrowLeft className="mr-2 h-6 w-6" /> Back
                  </Button>
                  <Button className="flex-1 h-16 rounded-2xl bg-white text-black hover:bg-white/90 font-black shadow-xl" onClick={nextStep}>
                    Continue <ArrowRight className="ml-2 h-6 w-6" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 uppercase tracking-widest font-black py-1">Step 03</Badge>
                  <h1 className="text-4xl font-black mb-2">Connect Channels</h1>
                  <p className="text-white/40">Launch your AI manager across platforms</p>
                </div>

                <div className="space-y-4">
                  <Button variant="outline" className="w-full h-20 justify-start gap-6 border-white/10 bg-white/5 rounded-[1.5rem] hover:bg-blue-600/10 hover:border-blue-600 transition-all group px-8">
                    <Facebook className="h-8 w-8 text-blue-600 transition-transform group-hover:scale-110" />
                    <div className="text-left">
                      <p className="font-black text-lg">Connect Facebook</p>
                      <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Page & Insights</p>
                    </div>
                  </Button>

                  <Button variant="outline" className="w-full h-20 justify-start gap-6 border-white/10 bg-white/5 rounded-[1.5rem] hover:bg-pink-600/10 hover:border-pink-600 transition-all group px-8">
                    <Instagram className="h-8 w-8 text-pink-600 transition-transform group-hover:scale-110" />
                    <div className="text-left">
                      <p className="font-black text-lg">Connect Instagram</p>
                      <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Business Account</p>
                    </div>
                  </Button>
                </div>

                <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex gap-4 items-start">
                  <Sparkles className="h-6 w-6 text-primary flex-shrink-0" />
                  <p className="text-xs text-white/60 leading-relaxed font-medium">
                    <span className="text-white font-bold">Pro Tip:</span> Aap content pahle generate kar sakte hain aur accounts baad mein connect kar sakte hain. AI content strategy abhi se tayyar karna shuru kar dega.
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button variant="ghost" className="flex-1 h-16 rounded-2xl border border-white/10 hover:bg-white/5 font-bold" onClick={prevStep}>
                    <ArrowLeft className="mr-2 h-6 w-6" /> Back
                  </Button>
                  <Button className="flex-1 h-16 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black shadow-xl shadow-primary/20" onClick={handleComplete} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : "Launch Dashboard"}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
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

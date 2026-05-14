"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi, onboardingApi } from "@/lib/api";
import { useState } from "react";
import { 
  User, 
  Building2, 
  Palette, 
  CreditCard, 
  Link as LinkIcon, 
  Save, 
  Loader2,
  Facebook,
  Instagram,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("profile");

  const { data: userRes } = useQuery({
    queryKey: ["user", "me"],
    queryFn: authApi.getMe,
  });

  const user = userRes?.data;

  const TABS = [
    { id: "profile", label: "Profile", icon: User },
    { id: "business", label: "Business", icon: Building2 },
    { id: "brand", label: "Brand", icon: Palette },
    { id: "accounts", label: "Accounts", icon: LinkIcon },
    { id: "billing", label: "Billing", icon: CreditCard },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your account and brand preferences</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <aside className="w-full md:w-64 space-y-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all",
                activeTab === tab.id ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-accent"
              )}
            >
              <tab.icon className="h-5 w-5" />
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <div className="flex-1 bg-background rounded-3xl border p-8">
          {activeTab === "profile" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-b pb-4">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue={user?.name} />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input defaultValue={user?.email} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input defaultValue={user?.phone} />
                </div>
              </div>
              <Button className="mt-4">Save Changes</Button>

              <div className="pt-8 space-y-4">
                <h3 className="font-bold text-destructive">Danger Zone</h3>
                <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">Delete Account</Button>
              </div>
            </div>
          )}

          {activeTab === "accounts" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-b pb-4">Connected Platforms</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-2xl border bg-accent/5">
                  <div className="flex items-center gap-4">
                    <Facebook className="h-8 w-8 text-blue-600" />
                    <div>
                      <p className="font-bold">Facebook Page</p>
                      <p className="text-sm text-green-600 flex items-center gap-1 font-medium">
                        <CheckCircle2 className="h-3 w-3" /> Connected as "Khan Electronics"
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Disconnect</Button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl border bg-accent/5">
                  <div className="flex items-center gap-4">
                    <Instagram className="h-8 w-8 text-pink-600" />
                    <div>
                      <p className="font-bold">Instagram Business</p>
                      <p className="text-sm text-muted-foreground">Not connected</p>
                    </div>
                  </div>
                  <Button size="sm">Connect <ExternalLink className="ml-2 h-3 w-3" /></Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-b pb-4">Current Subscription</h2>
              <div className="p-8 rounded-3xl bg-primary text-primary-foreground relative overflow-hidden">
                <CreditCard className="absolute -bottom-4 -right-4 h-24 w-24 opacity-20" />
                <Badge variant="secondary" className="mb-4 uppercase tracking-widest font-bold">{user?.plan} PLAN</Badge>
                <div className="text-4xl font-black mb-2">Rs. 5,999<span className="text-sm font-normal opacity-70">/month</span></div>
                <p className="text-sm opacity-90 mb-6">Next renewal: June 15, 2024</p>
                <Button variant="secondary" className="font-bold">Upgrade Plan</Button>
              </div>

              <div className="space-y-4 pt-4">
                <h3 className="font-bold">Payment Instructions</h3>
                <div className="p-6 rounded-2xl bg-accent/10 border text-sm space-y-3">
                  <p>Aapka subscription manually renew hota hai.</p>
                  <p><strong>EasyPaisa / JazzCash:</strong> 0300-1234567</p>
                  <p>Payment karne ke baad screenshot WhatsApp karein: <strong>0300-1234567</strong></p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

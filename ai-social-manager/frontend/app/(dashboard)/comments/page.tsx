"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { commentsApi } from "@/lib/api";
import { useState } from "react";
import { 
  MessageSquare, 
  Search, 
  Flag, 
  CheckCircle2, 
  Sparkles,
  Facebook,
  Instagram,
  Clock,
  Loader2,
  AlertCircle,
  Filter,
  Send,
  User,
  ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function CommentsPage() {
  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [replyText, setReplyText] = useState("");

  const { data: commentsRes, isLoading } = useQuery({
    queryKey: ["comments", filter],
    queryFn: () => commentsApi.getAll({ category: filter === "all" ? undefined : filter }),
  });

  const comments = commentsRes?.data || [];
  const selectedComment = comments.find(c => c.id === selectedId);

  const replyMutation = useMutation({
    mutationFn: (data: { id: string; text: string }) => commentsApi.reply(data.id, data.text),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
      setReplyText("");
    },
  });

  const flagMutation = useMutation({
    mutationFn: (id: string) => commentsApi.flag(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["comments"] }),
  });

  const categoryColors = {
    price_query: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    order_query: "bg-green-500/10 text-green-400 border-green-500/20",
    complaint: "bg-red-500/10 text-red-400 border-red-500/20",
    compliment: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    spam: "bg-white/5 text-white/30 border-white/10",
    other: "bg-white/5 text-white/60 border-white/10",
  };

  return (
    <div className="h-[calc(100vh-160px)] flex gap-8 overflow-hidden">
      {/* Feed Panel */}
      <div className="w-[400px] flex flex-col bg-white/[0.02] backdrop-blur-3xl rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/5 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black flex items-center gap-3">
              <MessageSquare className="h-6 w-6 text-primary" />
              Feed
            </h2>
            <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest">
              {comments.length} Inbox
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
            <Input placeholder="Search interactions..." className="pl-11 h-12 bg-white/5 border-white/10 rounded-2xl focus:ring-primary/20 transition-all font-medium" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {["all", "price_query", "complaint", "order_query"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border",
                  filter === f 
                    ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                    : "bg-white/5 border-white/5 text-white/40 hover:text-white"
                )}
              >
                {f.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {isLoading ? (
             [1,2,3,4,5].map(i => <div key={i} className="h-28 bg-white/5 animate-pulse rounded-3xl" />)
          ) : comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full opacity-20 text-center p-10">
              <Sparkles className="h-12 w-12 mb-4" />
              <p className="font-bold">No new interactions.</p>
            </div>
          ) : (
            comments.map((comment) => (
              <button
                key={comment.id}
                onClick={() => {
                  setSelectedId(comment.id);
                  setReplyText(comment.reply_text || "");
                }}
                className={cn(
                  "w-full text-left p-6 rounded-[2rem] transition-all relative border group",
                  selectedId === comment.id 
                    ? "bg-primary/10 border-primary/30" 
                    : "bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10"
                )}
              >
                {!comment.is_read && (
                  <div className="absolute top-6 right-6 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-[10px]">
                    {comment.commenter_name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black truncate">{comment.commenter_name}</p>
                    <div className="flex items-center gap-2">
                       <Instagram className="h-3 w-3 text-pink-500" />
                       <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest">
                         {formatDistanceToNow(new Date(comment.created_at))} ago
                       </span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-white/60 line-clamp-2 mb-4 font-medium leading-relaxed">
                  {comment.comment_text}
                </p>
                <div className={cn("inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border", categoryColors[comment.category])}>
                  {comment.category.replace("_", " ")}
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Reply Area - Pro Command Center Style */}
      <div className="flex-1 flex flex-col bg-white/[0.02] backdrop-blur-3xl rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl relative">
         {/* Decorative Overlay */}
         <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none">
           <MessageSquare className="h-96 w-96" />
         </div>

        {selectedComment ? (
          <>
            <header className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02] z-10">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-primary/20">
                  {selectedComment.commenter_name[0]}
                </div>
                <div>
                  <h3 className="text-xl font-black">{selectedComment.commenter_name}</h3>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/30">
                    <Clock className="h-3.5 w-3.5" />
                    Captured on {new Date(selectedComment.created_at).toLocaleDateString()} at {new Date(selectedComment.created_at).toLocaleTimeString()}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className={cn(
                    "rounded-2xl border-white/10 font-bold h-12 px-6",
                    selectedComment.is_flagged && "text-red-400 border-red-400/20 bg-red-400/10"
                  )}
                  onClick={() => flagMutation.mutate(selectedComment.id)}
                >
                  <Flag className="h-4 w-4 mr-2" /> {selectedComment.is_flagged ? "Flagged" : "Flag"}
                </Button>
                <Button variant="outline" size="lg" className="rounded-2xl border-white/10 font-bold h-12 px-6 bg-white text-black hover:bg-white/90">
                  <CheckCircle2 className="h-4 w-4 mr-2" /> Mark Resolve
                </Button>
              </div>
            </header>

            <div className="flex-1 p-10 space-y-12 overflow-y-auto z-10 custom-scrollbar">
              <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 relative shadow-inner">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-medium leading-relaxed tracking-tight">{selectedComment.comment_text}</p>
              </div>

              {selectedComment.is_flagged && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-500/10 border border-red-500/20 rounded-[2rem] p-6 flex gap-5 text-red-400 items-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-red-500/20 flex items-center justify-center">
                    <ShieldAlert className="h-6 w-6" />
                  </div>
                  <div className="text-sm">
                    <p className="font-black uppercase tracking-widest mb-1">Warning: Flagged Content</p>
                    <p className="font-medium opacity-80">This comment requires manual review before a reply is dispatched.</p>
                  </div>
                </motion.div>
              )}

              <div className="space-y-6">
                <div className="flex items-center justify-between ml-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <h4 className="font-black uppercase tracking-widest text-xs text-primary">AI Suggested Response</h4>
                  </div>
                  <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white">Regenerate</Button>
                </div>
                
                <div className="relative group">
                   <textarea 
                    className="w-full h-56 p-8 rounded-[2.5rem] bg-primary/5 border border-primary/20 focus:outline-none focus:ring-4 focus:ring-primary/10 text-xl leading-relaxed resize-none font-medium transition-all"
                    placeholder="Describe your reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />
                  <div className="absolute bottom-6 right-6">
                    <Button 
                      size="lg" 
                      className="h-14 px-10 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black shadow-2xl shadow-primary/20 group-hover:scale-105 transition-transform"
                      onClick={() => replyMutation.mutate({ id: selectedComment.id, text: replyText })}
                      disabled={replyMutation.isPending || !replyText}
                    >
                      {replyMutation.isPending ? <Loader2 className="animate-spin" /> : <><Send className="h-5 w-5 mr-3" /> Dispatch Reply</>}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-20 text-center space-y-8">
            <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-20">
              <MessageSquare className="h-12 w-12" />
            </div>
            <div>
              <h3 className="text-3xl font-black mb-3">Select an interaction</h3>
              <p className="max-w-xs mx-auto text-white/30 font-medium leading-relaxed">
                Choose a customer comment from the feed to launch AI-driven resolution.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

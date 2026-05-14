"use client";

import { Post } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Trash2, Check, Clock, Eye, MoreHorizontal, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postsApi } from "@/lib/api";
import { motion } from "framer-motion";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const queryClient = useQueryClient();

  const approveMutation = useMutation({
    mutationFn: () => postsApi.approve(post.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: () => postsApi.delete(post.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  const generateImageMutation = useMutation({
    mutationFn: () => postsApi.generateImage(post.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
  const getImageUrl = (url: string) => {
    if (url.startsWith('/static')) {
      // Remove /api/v1 from base URL to get root for static files
      const root = apiBaseUrl.replace('/api/v1', '');
      return `${root}${url}`;
    }
    return url;
  };

  const statusColors = {
    draft: "border-white/10 bg-white/5 text-white/60",
    approved: "border-green-500/20 bg-green-500/10 text-green-400",
    published: "border-primary/20 bg-primary/10 text-primary",
    failed: "border-red-500/20 bg-red-500/10 text-red-400",
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="group rounded-[2.5rem] border border-white/5 bg-white/5 backdrop-blur-2xl overflow-hidden hover:border-white/20 transition-all duration-300 flex flex-col h-full shadow-2xl"
    >
      {/* Media Container */}
      <div className="aspect-[16/10] bg-[#111] relative overflow-hidden">
        {post.image_url ? (
          <img src={getImageUrl(post.image_url)} alt="Post Content" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
              <Eye className="h-6 w-6 text-white/10" />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">AI Visual Pending</p>
              <Button 
                size="sm" 
                variant="outline" 
                className="h-8 rounded-full border-primary/30 text-[10px] font-black uppercase text-primary hover:bg-primary/10"
                onClick={() => generateImageMutation.mutate()}
                disabled={generateImageMutation.isPending}
              >
                {generateImageMutation.isPending ? <Loader2 className="h-3 w-3" /> : "Generate AI Visual"}
              </Button>
            </div>
          </div>
        )}
        
        {/* Platform Floating Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {post.caption_fb && (
            <div className="bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/10 shadow-lg">
              <Facebook className="h-4 w-4 text-blue-500" />
            </div>
          )}
          {post.caption_ig && (
            <div className="bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/10 shadow-lg">
              <Instagram className="h-4 w-4 text-pink-500" />
            </div>
          )}
        </div>

        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <Badge className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest", statusColors[post.status])}>
            {post.status}
          </Badge>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-8 flex-grow space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-widest text-white/30">
            <Clock className="h-3.5 w-3.5" />
            {post.scheduled_at ? format(new Date(post.scheduled_at), "MMM d, h:mm a") : "Plan Pending"}
          </div>
          <button className="text-white/20 hover:text-white transition-colors">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm text-white/70 line-clamp-3 leading-relaxed font-medium">
          {post.caption_fb || post.caption_ig || "No caption generated for this post yet."}
        </p>
      </div>

      {/* Action Footer */}
      <div className="p-4 px-8 border-t border-white/5 flex items-center gap-4 bg-white/[0.02]">
        {post.status === "draft" && (
          <>
            <Button 
              size="sm" 
              className="flex-1 h-11 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-xs"
              onClick={() => approveMutation.mutate()}
              disabled={approveMutation.isPending}
            >
              {approveMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Check className="h-4 w-4 mr-2" /> Approve Plan</>}
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="h-11 w-11 rounded-2xl border border-white/5 hover:bg-red-500/10 hover:text-red-400 group"
              onClick={() => deleteMutation.mutate()} 
              disabled={deleteMutation.isPending}
            >
              <Trash2 className="h-4 w-4 transition-transform group-hover:scale-110" />
            </Button>
          </>
        )}
        
        {post.status === "approved" && (
          <div className="w-full flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-green-400">
            <span className="flex items-center gap-2"><Check className="h-4 w-4" /> Ready to Post</span>
            <Button variant="ghost" size="sm" className="text-[10px] hover:bg-white/5">Edit</Button>
          </div>
        )}

        {post.status === "published" && (
          <div className="flex items-center justify-between w-full">
             <div className="flex gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/30 font-bold uppercase">Reach</span>
                  <span className="text-sm font-black">{post.reach}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/30 font-bold uppercase">Likes</span>
                  <span className="text-sm font-black">{post.likes}</span>
                </div>
             </div>
             <ArrowUpRight className="h-5 w-5 text-primary" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function Loader2({ className }: { className?: string }) {
  return <div className={cn("h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin", className)} />;
}

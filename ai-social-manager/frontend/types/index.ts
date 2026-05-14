export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  plan: 'starter' | 'growth' | 'pro';
  is_active: boolean;
  created_at: string;
};

export type Business = {
  id: number;
  user_id: string;
  name: string;
  type: 'restaurant' | 'boutique' | 'salon' | 'property' | 'electronics' | 'other';
  city: string;
  logo_url?: string;
  primary_color?: string;
  secondary_color?: string;
  tone: 'professional' | 'funny' | 'inspirational' | 'casual';
  language_pref: 'urdu' | 'english' | 'mix';
  created_at: string;
};

export type Post = {
  id: string;
  caption_fb?: string;
  caption_ig?: string;
  image_url?: string;
  image_prompt?: string;
  status: 'draft' | 'approved' | 'published' | 'failed';
  scheduled_at?: string;
  published_at?: string;
  reach: number;
  impressions: number;
  likes: number;
  created_at: string;
};

export type Comment = {
  id: string;
  commenter_name: string;
  comment_text: string;
  category: 'price_query' | 'order_query' | 'complaint' | 'compliment' | 'spam' | 'other';
  reply_text?: string;
  is_flagged: boolean;
  is_read: boolean;
  created_at: string;
};

export type Analytics = {
  date: string;
  platform: string;
  reach: number;
  impressions: number;
  new_followers: number;
  engagement_rate: number;
};

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

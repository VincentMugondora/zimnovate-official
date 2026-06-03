export interface Author {
  id: string;
  full_name: string;
  email?: string;
  avatar?: { data?: { full_url?: string } } | string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  status?: 'draft' | 'published' | 'archived';
  published_at?: string;
  featured_image?: { data?: { full_url?: string } } | string;
  author?: Author;
  tags?: Array<{ id: string; name: string }>;
}

export interface TeamMember {
  id: string;
  full_name: string;
  role_title?: string;
  biography?: string;
  profile_image?: { data?: { full_url?: string } } | string;
  social_links?: Record<string, string> | string;
  email?: string;
  is_active?: boolean;
}

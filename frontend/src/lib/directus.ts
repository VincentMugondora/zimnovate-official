// Directus service wrapper for Astro (TypeScript)
const DIRECTUS_URL = import.meta.env.PUBLIC_DIRECTUS_URL || '';
const DIRECTUS_TOKEN = import.meta.env.PUBLIC_DIRECTUS_TOKEN || '';

function headers(): Record<string, string> {
  return DIRECTUS_TOKEN ? { Authorization: `Bearer ${DIRECTUS_TOKEN}` } : {};
}

export async function fetchPublishedPosts(limit = 20, fields = 'id,title,slug,excerpt,featured_image.data.full_url,published_at') {
  if (!DIRECTUS_URL) return [];
  const url = new URL(`${DIRECTUS_URL.replace(/\/$/, '')}/items/posts`);
  url.searchParams.set('fields', fields);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('filter[status][_eq]', 'published');
  const res = await fetch(url.toString(), { headers: headers() });
  const json = await res.json();
  return json.data || json || [];
}

export async function fetchPostBySlug(slug: string, fields = '*,author.*') {
  if (!DIRECTUS_URL) return null;
  const url = new URL(`${DIRECTUS_URL.replace(/\/$/, '')}/items/posts`);
  url.searchParams.set('filter[slug][_eq]', slug);
  url.searchParams.set('fields', fields);
  const res = await fetch(url.toString(), { headers: headers() });
  const json = await res.json();
  return (json.data && json.data[0]) || null;
}

export async function fetchTeamMembers() {
  if (!DIRECTUS_URL) return [];
  const url = new URL(`${DIRECTUS_URL.replace(/\/$/, '')}/items/team_members`);
  url.searchParams.set('fields', 'id,full_name,role_title,profile_image.data.full_url,biography, social_links, email, is_active');
  const res = await fetch(url.toString(), { headers: headers() });
  const json = await res.json();
  return json.data || [];
}

export default { fetchPublishedPosts, fetchPostBySlug, fetchTeamMembers };

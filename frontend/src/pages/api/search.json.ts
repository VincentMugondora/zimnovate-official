import type { APIRoute } from 'astro';
import { fetchPublishedPosts } from '../../lib/directus';

export const GET: APIRoute = async () => {
  // Static pages to index for search
  const pages = [
    {
      title: 'Home',
      description: 'Grantee Convening 2026 is a modern digital agency offering high-performance web design, brand systems, and marketing solutions.',
      url: '/',
      category: 'Pages',
      keywords: 'home index overview main agency grantee-convening-2026 digital agency'
    },
    {
      title: 'Services & Solutions',
      description: 'Explore our design, custom web development, brand identity systems, and growth marketing services.',
      url: '/services/',
      category: 'Pages',
      keywords: 'services solutions branding design development marketing web app'
    },
    {
      title: 'About Us',
      description: 'Meet the Grantee Convening 2026 team. Learn about our mission, vision, values, and how we deliver digital excellence.',
      url: '/about/',
      category: 'Pages',
      keywords: 'about company team mission values Harare agency'
    },
    {
      title: 'Insights & Blog',
      description: 'Read practical tutorials, design trends, SEO tips, and digital marketing guides for growing businesses.',
      url: '/insights/',
      category: 'Pages',
      keywords: 'insights blog articles resources guides tutorials learning marketing seo'
    },
    {
      title: 'Contact Us',
      description: 'Ready to build something amazing? Reach out to Grantee Convening 2026 for a free consultation or project estimate.',
      url: '/contact/',
      category: 'Pages',
      keywords: 'contact phone email address location quote map consultation hire us'
    },
    {
      title: 'Pricing Plans',
      description: 'Clear, transparent pricing tiers for SEO, branding packages, web design, and custom development.',
      url: '/pricing/',
      category: 'Pages',
      keywords: 'pricing cost plans design packages web development seo price cost structure'
    },
    {
      title: 'Our Work',
      description: 'See case studies and success stories of brands we\'ve transformed with custom designs and software.',
      url: '/work/',
      category: 'Pages',
      keywords: 'work portfolio case studies projects clients showcase'
    },
    {
      title: 'Harare Web Design',
      description: 'Bespoke web development and design services tailored for Harare and Zimbabwe enterprises.',
      url: '/harare-web-design/',
      category: 'Services',
      keywords: 'web design development website agency Harare Zimbabwe local search optimization'
    },
    {
      title: 'Harare UI/UX Design',
      description: 'User-centric interface and user experience design services in Zimbabwe, optimized for mobile.',
      url: '/harare-ui-ux/',
      category: 'Services',
      keywords: 'ui ux design user interface user experience mobile wireframe Harare prototyping'
    },
    {
      title: 'SEO Zimbabwe',
      description: 'Rank number one on Google Zimbabwe. Technical and content SEO strategies to boost organic traffic.',
      url: '/seo-zimbabwe/',
      category: 'Services',
      keywords: 'seo search engine optimization google local rank Harare Zimbabwe marketing ranking optimization'
    }
  ];

  // Try to fetch blog posts from Directus
  let blogPosts: any[] = [];
  try {
    const posts = await fetchPublishedPosts(100);
    if (posts && posts.length > 0) {
      blogPosts = posts.map((post: any) => ({
        title: post.title,
        description: post.excerpt || '',
        url: `/blog/${post.slug}/`,
        category: 'Blog',
        keywords: `blog article post ${post.category || ''} ${post.title.toLowerCase()}`
      }));
    }
  } catch (err) {
    console.warn('Could not fetch posts for search index, using fallback list', err);
  }

  // Fallback posts if dynamic posts fetch fails
  if (blogPosts.length === 0) {
    blogPosts = [
      {
        title: '10 Ways to Speed Up Your Website in 2026',
        description: 'Learn the latest techniques to improve your website performance and deliver faster experiences to your users.',
        url: '/blog/10-ways-to-speed-up-your-website/',
        category: 'Blog',
        keywords: 'blog speed performance loading web optimization lighthouse page speed core web vitals'
      },
      {
        title: 'The Complete Guide to Branding for African Startups',
        description: 'Everything you need to know about building a strong brand identity that resonates with your target audience.',
        url: '/blog/complete-guide-to-branding-for-african-startups/',
        category: 'Blog',
        keywords: 'blog branding startup identity logo design Africa visual system'
      },
      {
        title: 'UI/UX Best Practices for Mobile-First Design',
        description: 'Discover the essential principles of creating intuitive, user-friendly interfaces optimized for mobile devices.',
        url: '/blog/ui-ux-best-practices-for-mobile-first-design/',
        category: 'Blog',
        keywords: 'blog ui ux mobile design user experience responsive layouts touch target'
      },
      {
        title: 'SEO Strategies That Actually Work in 2026',
        description: 'Cut through the noise with proven SEO tactics that drive organic traffic and help your business rank higher.',
        url: '/blog/seo-strategies-that-work-2026/',
        category: 'Blog',
        keywords: 'blog seo traffic search google ranking strategies search engines keywords link building'
      },
      {
        title: 'How to Choose the Right CMS for Your Business',
        description: 'A comprehensive comparison of popular content management systems to help you make the best choice.',
        url: '/blog/how-to-choose-cms-for-business/',
        category: 'Blog',
        keywords: 'blog cms wordpress directus content management comparison website headless'
      },
      {
        title: 'Building a Successful Digital Marketing Strategy',
        description: 'Learn how to create and execute a digital marketing plan that drives real results and grows your business.',
        url: '/blog/building-digital-marketing-strategy/',
        category: 'Blog',
        keywords: 'blog digital marketing strategy social ads leads growth marketing campaign email'
      }
    ];
  }

  const allItems = [...pages, ...blogPosts];

  return new Response(JSON.stringify(allItems), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};

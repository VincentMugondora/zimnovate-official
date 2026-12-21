import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { fetchPublishedPosts } from '../../lib/directus';

export const GET: APIRoute = async () => {
  // Static pages to index for search
  const pages = [
    {
      title: 'Home',
      description: 'Zimnovate is a modern digital agency offering high-performance web design, brand systems, and marketing solutions.',
      url: '/',
      category: 'Pages',
      keywords: 'home index overview main agency zimnovate digital agency'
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
      description: 'Meet the Zimnovate team. Learn about our mission, vision, values, and how we deliver digital excellence.',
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
      description: 'Ready to build something amazing? Reach out to Zimnovate for a free consultation or project estimate.',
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
      title: 'Portfolio & Case Studies',
      description: 'See case studies and live products we have built for startups, institutions, and businesses across Zimbabwe.',
      url: '/portfolio/',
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
    },
    {
      title: 'Graphic Design',
      description: 'Campaign creative, social media graphics, pitch decks, and print-ready layouts for startups and brands.',
      url: '/services/graphic-design/',
      category: 'Services',
      keywords: 'graphic design social media campaigns print brochures pitch decks Harare Zimbabwe'
    },
    {
      title: 'Branding Design',
      description: 'Brand positioning, logos, visual identity systems, and practical brand guidelines.',
      url: '/services/branding/',
      category: 'Services',
      keywords: 'branding logo design visual identity brand guidelines Harare Zimbabwe'
    },
    {
      title: 'Web Development',
      description: 'Fast, responsive websites and custom web applications engineered for Zimbabwean mobile networks.',
      url: '/services/web-development/',
      category: 'Services',
      keywords: 'web development website developers astro react nextjs Harare Zimbabwe'
    },
    {
      title: 'UI/UX Design',
      description: 'Mobile-first interfaces, user flows, Figma prototypes, and reusable design systems.',
      url: '/services/ui-ux-design/',
      category: 'Services',
      keywords: 'ui ux design product design figma prototypes dashboards mobile apps'
    },
    {
      title: 'Digital Marketing & SEO',
      description: 'Technical SEO, local Harare and Zimbabwe search strategy, and conversion optimization.',
      url: '/services/digital-marketing/',
      category: 'Services',
      keywords: 'digital marketing seo local search google business profile leads Zimbabwe'
    }
  ];

  // Index portfolio case studies from the content collection
  const projects = await getCollection('projects');
  const projectItems = projects
    .sort((a, b) => a.data.order - b.data.order)
    .map((project) => {
      const slug =
        ('slug' in project && typeof project.slug === 'string' && project.slug) ||
        project.id.replace(/\.md$/, '');
      return {
        title: project.data.title,
        description: project.data.subtitle,
        url: `/portfolio/${slug}/`,
        category: 'Portfolio',
        keywords: `portfolio case study ${project.data.client} ${project.data.services} ${project.data.category} ${project.data.liveUrl || ''}`.toLowerCase(),
      };
    });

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

  // Fallback posts aligned with blog/[slug].astro
  if (blogPosts.length === 0) {
    blogPosts = [
      {
        title: 'How Much Does a Website Cost in Zimbabwe in 2026?',
        description: 'A plain-English breakdown of website design and web app pricing in Harare and Zimbabwe.',
        url: '/blog/website-design-prices-zimbabwe-2026/',
        category: 'Blog',
        keywords: 'blog website cost prices zimbabwe harare web design quote pricing 2026'
      },
      {
        title: 'Why Zimbabwean Businesses Win With WhatsApp-First Websites',
        description: 'How pairing a fast, search-friendly website with direct WhatsApp booking converts more local customers.',
        url: '/blog/whatsapp-first-websites-zimbabwe/',
        category: 'Blog',
        keywords: 'blog whatsapp website zimbabwe leads conversion harare seo'
      },
      {
        title: 'Shaping the Future: African Insights on Global Tech Adoption',
        description: 'An in-depth look at how emerging markets are leapfrogging legacy infrastructure in software engineering and digital product design.',
        url: '/blog/shaping-future-african-insights/',
        category: 'Blog',
        keywords: 'blog strategy africa leapfrogging tech innovation product design'
      },
      {
        title: 'Scaling Microservices for High-Volume Transactional Platforms',
        description: 'Architectural patterns for resilience and maintainability under high concurrency in fintech environments.',
        url: '/blog/scaling-microservices-high-volume/',
        category: 'Blog',
        keywords: 'blog engineering microservices fintech payments scaling architecture'
      },
      {
        title: 'The Ethical Imperative in Algorithmic UX Design',
        description: 'Designing AI-powered interfaces with transparency, user control, and clear human override paths.',
        url: '/blog/ethical-imperative-algorithmic-ux/',
        category: 'Blog',
        keywords: 'blog design ux ai ethics interfaces transparency'
      },
      {
        title: 'Navigating Digital Transformation in Legacy Institutions',
        description: 'A practical framework for migrating operations to modern web platforms without disrupting daily work.',
        url: '/blog/digital-transformation-legacy-institutions/',
        category: 'Blog',
        keywords: 'blog strategy digital transformation migration enterprise legacy systems'
      }
    ];
  }

  const allItems = [...pages, ...projectItems, ...blogPosts];

  return new Response(JSON.stringify(allItems), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};

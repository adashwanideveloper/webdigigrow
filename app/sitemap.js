import { blogPosts } from "@/data/blogPosts";
import { solutions } from "@/data/solutions";
import { INDIA_PATH, indiaCities, indiaCityPath } from "@/data/indiaCities";
import { cities, cityPath } from "@/data/cities";
import { HUB_PATH, regionPath, regions } from "@/data/regions";

const siteUrl = "https://webdigigrow.com";

// When the site's pages last changed in a meaningful way. Update this when
// page content is revised, so Google can trust the dates it sees here.
const SITE_UPDATED = new Date("2026-12-17");

const routes = [
  { path: "/",                           priority: 1,   changeFrequency: "weekly"  },
  { path: "/about",                      priority: 0.8, changeFrequency: "monthly" },
  { path: "/services",                   priority: 0.9, changeFrequency: "weekly"  },
  { path: "/faq",                        priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog",                       priority: 0.7, changeFrequency: "weekly"  },
  { path: "/contact",                    priority: 0.8, changeFrequency: "monthly" },
  { path: "/get-a-quote",                priority: 0.7, changeFrequency: "monthly" },
  // Service pages — SEO-friendly slugs
  { path: "/website-development",        priority: 0.9, changeFrequency: "monthly" },
  { path: "/app-development",            priority: 0.9, changeFrequency: "monthly" },
  { path: "/crm-development",            priority: 0.9, changeFrequency: "monthly" },
  { path: "/custom-software-development",priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-ml-automation",           priority: 0.9, changeFrequency: "monthly" },
  { path: "/branding-design",            priority: 0.8, changeFrequency: "monthly" },
  { path: "/digital-marketing-seo",      priority: 0.9, changeFrequency: "monthly" },
  { path: "/company-overview",           priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy-policy",             priority: 0.3, changeFrequency: "yearly"  },
  { path: "/terms-and-conditions",       priority: 0.3, changeFrequency: "yearly"  },
];

export default function sitemap() {
  const lastModified = SITE_UPDATED;
  const pages = routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
  // Focused solution pages (dashboards, MVPs, clinic software and so on).
  const solutionPages = solutions.map((s) => ({
    url: `${siteUrl}${s.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8
  }));
  // Delhi NCR city pages.
  const places = cities.map((c) => ({
    url: `${siteUrl}${cityPath(c.slug)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8
  }));
  // India hub and the cities we serve remotely.
  const india = [INDIA_PATH, ...indiaCities.map((c) => indiaCityPath(c.slug))].map((p, i) => ({
    url: `${siteUrl}${p}`,
    lastModified,
    changeFrequency: "monthly",
    priority: i === 0 ? 0.9 : 0.8
  }));
  // International hub and country pages.
  const abroad = [HUB_PATH, ...regions.map((r) => regionPath(r.slug))].map((p, i) => ({
    url: `${siteUrl}${p}`,
    lastModified,
    changeFrequency: "monthly",
    priority: i === 0 ? 0.9 : 0.8
  }));
  // Every blog post is listed automatically, dated by its last update.
  const posts = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated || post.date),
    changeFrequency: "monthly",
    priority: 0.7
  }));
  return [...pages, ...solutionPages, ...abroad, ...places, ...india, ...posts];
}

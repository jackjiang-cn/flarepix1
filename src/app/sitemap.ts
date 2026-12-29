import type { MetadataRoute } from "next";
import { blogPosts } from "@/config/blog-posts";
import {
  photoCategories,
  videoProductionCategories,
} from "@/config/categories";
import { workCasePath, workCaseStudies, workSiteUrl } from "@/config/work-case-studies";

type Entry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastModified?: string;
};

const staticPages: Entry[] = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "services", priority: 0.9, changeFrequency: "monthly" },
  { path: "product-categories", lastModified: "2026-12-15", priority: 0.7, changeFrequency: "monthly" },
  { path: "agency-partners", priority: 0.7, changeFrequency: "monthly" },
  { path: "how-we-work", priority: 0.7, changeFrequency: "monthly" },
  { path: "services/ai-imagery", priority: 0.8, changeFrequency: "monthly" },
  { path: "services/ai-video", priority: 0.8, changeFrequency: "monthly" },
  { path: "services/brand-film", lastModified: "2026-12-15", priority: 0.8, changeFrequency: "monthly" },
  { path: "services/product-video-production", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-15" },
  { path: "work", priority: 0.9, changeFrequency: "weekly" },
  { path: "about", priority: 0.7, changeFrequency: "monthly" },
  { path: "pricing", priority: 0.8, changeFrequency: "monthly" },
  { path: "contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "blog", lastModified: "2026-12-15", priority: 0.7, changeFrequency: "weekly" },
  { path: "ai-tools", priority: 0.8, changeFrequency: "monthly" },
  { path: "privacy-policy", priority: 0.5, changeFrequency: "yearly" },
  { path: "terms", priority: 0.5, changeFrequency: "yearly" },
];

const photoServicePages: Entry[] = photoCategories.map((c) => ({
  path: `services/${c.slug}`,
  priority: 0.8,
  changeFrequency: "monthly",
}));

const videoServicePages: Entry[] = videoProductionCategories.map((c) => ({
  ...(c.slug === "home-kitchen" ? { lastModified: "2026-12-15" } : {}),
  path: `services/${c.slug}`,
  priority: 0.8,
  changeFrequency: "monthly",
}));

const blogPages: Entry[] = blogPosts.map((p) => ({
  path: `blog/${p.slug}`,
  priority: 0.6,
  changeFrequency: "monthly",
  lastModified: p.dateUpdated || p.date,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  const all = [
    ...staticPages,
    ...photoServicePages,
    ...videoServicePages,
    ...blogPages,
  ];
  return [
    ...all.map((e) => ({
      url: `${workSiteUrl}/${e.path}`,
      ...(e.lastModified ? { lastModified: e.lastModified } : {}),
      changeFrequency: e.changeFrequency,
      priority: e.priority,
    })),
    ...workCaseStudies.map(({ slug, title, summary, video }) => ({
      url: `${workSiteUrl}${workCasePath(slug)}`,
      videos: [{
        title,
        description: summary,
        thumbnail_loc: new URL(video.poster, workSiteUrl).href,
        content_loc: video.src,
        duration: video.durationSeconds,
        publication_date: video.publishedAt,
      }],
    })),
  ];
}

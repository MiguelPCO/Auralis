// app/sitemap.ts
import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://auralis.studio";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const CITIES = ["madrid", "barcelona", "valencia", "sevilla", "bilbao", "malaga"];

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, priority: 1, changeFrequency: "weekly" },
    { url: `${BASE_URL}/shop`, priority: 0.9, changeFrequency: "daily" },
    { url: `${BASE_URL}/colecciones`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE_URL}/personaliza-tu-cielo`, priority: 0.95, changeFrequency: "monthly" },
    { url: `${BASE_URL}/como-funciona`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${BASE_URL}/materiales`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${BASE_URL}/regalos`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE_URL}/para-interioristas`, priority: 0.75, changeFrequency: "monthly" },
    { url: `${BASE_URL}/inspiracion`, priority: 0.65, changeFrequency: "monthly" },
    { url: `${BASE_URL}/sobre-auralis`, priority: 0.5, changeFrequency: "yearly" },
    { url: `${BASE_URL}/preguntas-frecuentes`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${BASE_URL}/contacto`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${BASE_URL}/blog`, priority: 0.7, changeFrequency: "weekly" },
  ];

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
    lastModified: new Date(post.date),
  }));

  const cityRoutes: MetadataRoute.Sitemap = CITIES.map((city) => ({
    url: `${BASE_URL}/arte-mural-luminoso-${city}`,
    priority: 0.65,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...blogRoutes, ...cityRoutes];
}

import { MetadataRoute } from "next";
import toolsData from "@/data/tools.json";
import { Tool } from "@/types";
import { collections } from "@/data/collections";
import { comparisons, pairSlug } from "@/data/comparisons";
import { SITE_URL } from "@/data/site";

const baseUrl = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = toolsData as Tool[];
  const pages = ["", "/tools", "/pricing", "/compare", "/guide", "/methodology", "/about", "/contact", "/privacy", "/terms", "/disclaimer", "/cookies"].map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date(),
  }));
  const toolPages = tools.map((t) => ({
    url: `${baseUrl}/tools/${t.slug}`,
    lastModified: new Date(),
  }));
  const categoryPages = Array.from(new Set(tools.map((t) => t.category))).map((c) => ({
    url: `${baseUrl}/category/${c.toLowerCase().replace(/\s+/g, "-")}`,
    lastModified: new Date(),
  }));
  const bestPages = collections.map((c) => ({
    url: `${baseUrl}/best/${c.slug}`,
    lastModified: new Date(),
  }));
  const comparePages = comparisons.map((c) => ({
    url: `${baseUrl}/compare/${pairSlug(c)}`,
    lastModified: new Date(),
  }));
  return [...pages, ...categoryPages, ...bestPages, ...comparePages, ...toolPages];
}
